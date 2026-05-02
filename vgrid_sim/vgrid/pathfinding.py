from __future__ import annotations

import heapq
from typing import Optional

from .models import Coordinate, FactoryMap


def _heuristic(a: Coordinate, b: Coordinate) -> int:
    return abs(a[0] - b[0]) + abs(a[1] - b[1])


def _neighbors(coord: Coordinate) -> list[Coordinate]:
    x, y = coord
    return [(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)]


def astar_path(start: Coordinate, target: Coordinate, factory_map: FactoryMap) -> Optional[list[Coordinate]]:
    """Returns a path including start and target, or None when no path exists."""

    if not factory_map.is_walkable(start) or not factory_map.is_walkable(target):
        return None

    open_heap: list[tuple[int, Coordinate]] = []
    heapq.heappush(open_heap, (0, start))

    came_from: dict[Coordinate, Coordinate] = {}
    g_score: dict[Coordinate, int] = {start: 0}

    while open_heap:
        _, current = heapq.heappop(open_heap)

        if current == target:
            path = [current]
            while current in came_from:
                current = came_from[current]
                path.append(current)
            path.reverse()
            return path

        current_g = g_score[current]
        for neighbor in _neighbors(current):
            if not factory_map.is_walkable(neighbor):
                continue

            tentative_g = current_g + 1
            if tentative_g < g_score.get(neighbor, 1_000_000_000):
                came_from[neighbor] = current
                g_score[neighbor] = tentative_g
                f_score = tentative_g + _heuristic(neighbor, target)
                heapq.heappush(open_heap, (f_score, neighbor))

    return None
