from __future__ import annotations

from .models import HotspotStatus, MissionState, RobotStatus
from .pathfinding import astar_path
from .scheduler import assign_robots_to_hotspots


class SimulationEngine:
    def __init__(
        self,
        mission_state: MissionState,
        temperature_threshold: float = 60.0,
        soak_rate: float = 8.0,
        soak_ticks: int = 2,
        discharge_ticks: int = 2,
        movement_energy_per_step: float = 0.7,
    ) -> None:
        self.state = mission_state
        self.temperature_threshold = temperature_threshold
        self.soak_rate = soak_rate
        self.soak_ticks = soak_ticks
        self.discharge_ticks = discharge_ticks
        self.movement_energy_per_step = movement_energy_per_step

    def _find_hotspot_by_id(self, hotspot_id: str):
        for hotspot in self.state.hotspots:
            if hotspot.id == hotspot_id:
                return hotspot
        return None

    def _assign_idle_robots(self) -> None:
        assignments = assign_robots_to_hotspots(self.state, self.temperature_threshold)
        robot_by_id = {robot.id: robot for robot in self.state.robots}

        for assignment in assignments:
            robot = robot_by_id[assignment.robot_id]
            robot.target_hotspot_id = assignment.hotspot_id
            robot.path = assignment.path[1:]
            robot.status = RobotStatus.MOVING_TO_HOTSPOT

    def _move_one_step(self) -> None:
        for robot in self.state.robots:
            if robot.status not in (RobotStatus.MOVING_TO_HOTSPOT, RobotStatus.RETURNING_TO_HUB):
                continue
            if not robot.path:
                continue

            next_step = robot.path.pop(0)
            robot.set_position(next_step)
            robot.battery = max(0.0, robot.battery - self.movement_energy_per_step)
            robot.movement_energy_used += self.movement_energy_per_step
            self.state.metrics.movement_energy_used += self.movement_energy_per_step

    def _handle_arrivals(self) -> None:
        hub = self.state.factory_map.hub_location

        for robot in self.state.robots:
            if robot.status == RobotStatus.MOVING_TO_HOTSPOT and not robot.path:
                robot.status = RobotStatus.SOAKING
                robot.soaking_ticks_remaining = self.soak_ticks
            elif robot.status == RobotStatus.RETURNING_TO_HUB and not robot.path and robot.position == hub:
                robot.status = RobotStatus.DISCHARGING
                robot.discharging_ticks_remaining = self.discharge_ticks

    def _soak_heat(self) -> None:
        for robot in self.state.robots:
            if robot.status != RobotStatus.SOAKING or not robot.target_hotspot_id:
                continue

            hotspot = self._find_hotspot_by_id(robot.target_hotspot_id)
            if hotspot is None:
                robot.status = RobotStatus.IDLE
                robot.target_hotspot_id = None
                continue

            if hotspot.heat_value <= 0 or hotspot.temperature < self.temperature_threshold:
                hotspot.status = HotspotStatus.COOLED
                robot.status = RobotStatus.RETURNING_TO_HUB
                continue

            collected = min(self.soak_rate, hotspot.heat_value)
            hotspot.heat_value -= collected
            hotspot.temperature = max(25.0, hotspot.temperature - (collected * 0.25))
            robot.stored_heat += collected
            robot.total_energy_collected += collected
            self.state.metrics.total_energy_collected += collected

            robot.soaking_ticks_remaining -= 1
            if robot.soaking_ticks_remaining <= 0 or hotspot.heat_value <= 0 or hotspot.temperature < self.temperature_threshold:
                hotspot.status = HotspotStatus.COOLED if (hotspot.heat_value <= 0 or hotspot.temperature < self.temperature_threshold) else HotspotStatus.AVAILABLE
                hub_path = astar_path(robot.position, self.state.factory_map.hub_location, self.state.factory_map)
                robot.path = hub_path[1:] if hub_path else []
                robot.status = RobotStatus.RETURNING_TO_HUB

    def _discharge(self) -> None:
        for robot in self.state.robots:
            if robot.status != RobotStatus.DISCHARGING:
                continue

            robot.discharging_ticks_remaining -= 1
            if robot.discharging_ticks_remaining <= 0:
                robot.stored_heat = 0.0
                robot.target_hotspot_id = None
                robot.path = []
                robot.status = RobotStatus.IDLE

    def step(self) -> MissionState:
        self.state.tick += 1
        self._assign_idle_robots()
        self._move_one_step()
        self._handle_arrivals()
        self._soak_heat()
        self._discharge()
        return self.state
