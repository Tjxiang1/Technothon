from __future__ import annotations

from dataclasses import dataclass

from .models import Hotspot, HotspotStatus, MissionState, Robot, RobotStatus
from .pathfinding import astar_path


@dataclass
class Assignment:
    robot_id: str
    hotspot_id: str
    path: list[tuple[int, int]]
    score: float


def assign_robots_to_hotspots(
    mission_state: MissionState,
    temperature_threshold: float = 60.0,
) -> list[Assignment]:
    """Greedy score-based assignment without hotspot overlap."""

    available_hotspots = [
        h
        for h in mission_state.hotspots
        if h.temperature >= temperature_threshold and h.status == HotspotStatus.AVAILABLE and h.heat_value > 0
    ]
    idle_robots = [r for r in mission_state.robots if r.status == RobotStatus.IDLE]

    candidate_scores: list[tuple[float, Robot, Hotspot, list[tuple[int, int]]]] = []

    for robot in idle_robots:
        for hotspot in available_hotspots:
            path = astar_path(robot.position, hotspot.position, mission_state.factory_map)
            if not path:
                continue
            travel_cost = max(0, len(path) - 1)
            score = hotspot.heat_value - travel_cost
            candidate_scores.append((score, robot, hotspot, path))

    candidate_scores.sort(key=lambda item: item[0], reverse=True)

    used_robot_ids: set[str] = set()
    used_hotspot_ids: set[str] = set()
    assignments: list[Assignment] = []

    for score, robot, hotspot, path in candidate_scores:
        if robot.id in used_robot_ids or hotspot.id in used_hotspot_ids:
            continue

        used_robot_ids.add(robot.id)
        used_hotspot_ids.add(hotspot.id)
        hotspot.status = HotspotStatus.ASSIGNED
        assignments.append(
            Assignment(
                robot_id=robot.id,
                hotspot_id=hotspot.id,
                path=path,
                score=score,
            )
        )

    return assignments
