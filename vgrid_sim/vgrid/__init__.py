from __future__ import annotations

from .api_adapter import get_simulation_snapshot, send_snapshot_to_backend
from .factory_map import create_factory_map
from .models import Hotspot, MissionState, Robot
from .simulation_engine import SimulationEngine


def build_mock_mission_state() -> MissionState:
    factory = create_factory_map()

    robots = [
        Robot(id="R01", x=0, y=0),
        Robot(id="R02", x=2, y=7),
    ]

    hotspots = [
        Hotspot(id="H01", name="Industrial Oven", x=8, y=2, temperature=85.0, heat_value=120.0),
        Hotspot(id="H02", name="Steam Pipe Junction", x=5, y=5, temperature=78.0, heat_value=90.0),
        Hotspot(id="H03", name="Cooling Compressor", x=9, y=7, temperature=64.0, heat_value=70.0),
    ]

    return MissionState(factory_map=factory, robots=robots, hotspots=hotspots)


def create_engine() -> SimulationEngine:
    return SimulationEngine(
        mission_state=build_mock_mission_state(),
        temperature_threshold=60.0,
        soak_rate=10.0,
        soak_ticks=2,
        discharge_ticks=2,
        movement_energy_per_step=0.8,
    )


__all__ = [
    "SimulationEngine",
    "build_mock_mission_state",
    "create_engine",
    "get_simulation_snapshot",
    "send_snapshot_to_backend",
]
