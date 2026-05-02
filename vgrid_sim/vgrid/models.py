from __future__ import annotations

from dataclasses import dataclass, field
from datetime import datetime, timezone
from enum import Enum
from typing import Any, Optional

Coordinate = tuple[int, int]


class RobotStatus(str, Enum):
    IDLE = "idle"
    MOVING_TO_HOTSPOT = "moving_to_hotspot"
    SOAKING = "soaking"
    RETURNING_TO_HUB = "returning_to_hub"
    DISCHARGING = "discharging"


class HotspotStatus(str, Enum):
    AVAILABLE = "available"
    ASSIGNED = "assigned"
    COOLED = "cooled"


@dataclass
class Robot:
    id: str
    x: int
    y: int
    battery: float = 100.0
    stored_heat: float = 0.0
    status: RobotStatus = RobotStatus.IDLE
    target_hotspot_id: Optional[str] = None
    path: list[Coordinate] = field(default_factory=list)
    soaking_ticks_remaining: int = 0
    discharging_ticks_remaining: int = 0
    total_energy_collected: float = 0.0
    movement_energy_used: float = 0.0

    @property
    def position(self) -> Coordinate:
        return (self.x, self.y)

    def set_position(self, coordinate: Coordinate) -> None:
        self.x, self.y = coordinate


@dataclass
class Hotspot:
    id: str
    name: str
    x: int
    y: int
    temperature: float
    heat_value: float
    status: HotspotStatus = HotspotStatus.AVAILABLE

    @property
    def position(self) -> Coordinate:
        return (self.x, self.y)


@dataclass
class FactoryMap:
    grid: list[list[int]]
    hub_location: Coordinate

    def in_bounds(self, coordinate: Coordinate) -> bool:
        x, y = coordinate
        return 0 <= y < len(self.grid) and 0 <= x < len(self.grid[0])

    def is_walkable(self, coordinate: Coordinate) -> bool:
        if not self.in_bounds(coordinate):
            return False
        x, y = coordinate
        return self.grid[y][x] == 0


@dataclass
class MissionMetrics:
    total_energy_collected: float = 0.0
    movement_energy_used: float = 0.0

    @property
    def net_energy_saved(self) -> float:
        return self.total_energy_collected - self.movement_energy_used

    @property
    def estimated_cost_saved_rm(self) -> float:
        return max(0.0, self.net_energy_saved) * 0.046

    @property
    def estimated_co2_reduced_kg(self) -> float:
        return max(0.0, self.net_energy_saved) * 0.021


@dataclass
class MissionState:
    factory_map: FactoryMap
    robots: list[Robot]
    hotspots: list[Hotspot]
    tick: int = 0
    metrics: MissionMetrics = field(default_factory=MissionMetrics)

    def now_iso(self) -> str:
        return datetime.now(timezone.utc).isoformat()

    def to_json_dict(self) -> dict[str, Any]:
        return {
            "timestamp": self.now_iso(),
            "robots": [
                {
                    "id": robot.id,
                    "x": robot.x,
                    "y": robot.y,
                    "status": robot.status.value,
                    "target_hotspot_id": robot.target_hotspot_id,
                    "stored_heat": round(robot.stored_heat, 2),
                    "battery": round(robot.battery, 2),
                    "path": [[x, y] for x, y in robot.path],
                }
                for robot in self.robots
            ],
            "hotspots": [
                {
                    "id": hotspot.id,
                    "name": hotspot.name,
                    "x": hotspot.x,
                    "y": hotspot.y,
                    "temperature": round(hotspot.temperature, 2),
                    "heat_value": round(hotspot.heat_value, 2),
                    "status": hotspot.status.value,
                }
                for hotspot in self.hotspots
            ],
            "metrics": {
                "total_energy_collected": round(self.metrics.total_energy_collected, 2),
                "movement_energy_used": round(self.metrics.movement_energy_used, 2),
                "net_energy_saved": round(self.metrics.net_energy_saved, 2),
                "estimated_cost_saved_rm": round(self.metrics.estimated_cost_saved_rm, 2),
                "estimated_co2_reduced_kg": round(self.metrics.estimated_co2_reduced_kg, 2),
            },
        }
