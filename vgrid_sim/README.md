# V-GRID: Virtual-Grid Swarm (Standalone Python Simulation)

A lightweight AI simulation engine for autonomous thermal sponge robots in a factory grid.

## Folder Structure

```text
vgrid_sim/
  main.py
  README.md
  vgrid/
    __init__.py
    api_adapter.py
    factory_map.py
    models.py
    pathfinding.py
    scheduler.py
    simulation_engine.py
```

## Requirements

- Python 3.11+
- No heavy external dependencies

## How to Run

From project root (`Technothon`):

```bash
cd vgrid_sim
python main.py
```

The simulation prints a JSON snapshot every second.

## AI Decision Logic

Robot-to-hotspot assignment is done in `scheduler.py` using:

`score = heat_value - travel_cost`

Rules:
- only hotspots with `temperature >= 60.0C` are considered
- each hotspot can be assigned to only one robot at a time
- each idle robot can be assigned to only one hotspot
- travel cost uses A* path length across obstacle-aware grid

## Pathfinding

`pathfinding.py` contains an A* implementation:
- 4-direction movement (up/down/left/right)
- avoids obstacles (`1` in grid)
- returns coordinate path list from start to target

## Simulation States

Robots move through state machine in `simulation_engine.py`:
- `idle`
- `moving_to_hotspot`
- `soaking`
- `returning_to_hub`
- `discharging`

Each tick:
- assign idle robots
- move one step on path
- soak heat from hotspot
- return to hub
- discharge and become idle again

## Metrics

Snapshot metrics include:
- `total_energy_collected`
- `movement_energy_used`
- `net_energy_saved`
- `estimated_cost_saved_rm`
- `estimated_co2_reduced_kg`

Current simple conversion factors (can be tuned later):
- cost RM = `net_energy_saved * 0.046`
- CO2 kg = `net_energy_saved * 0.021`

## Backend Integration Preparation

Use `api_adapter.py`:
- `get_simulation_snapshot(mission_state)` returns JSON-compatible dict
- `send_snapshot_to_backend(snapshot, endpoint_url)` is placeholder

Future real POST (commented in code):

```python
import requests
response = requests.post(endpoint_url, json=snapshot, timeout=3)
response.raise_for_status()
```

## Built-in Test Scenario

`main.py` currently runs:
- 2 robots (`R01`, `R02`)
- 3 hotspots (`H01`, `H02`, `H03`)
- 1 conversion hub (`(0,0)`)
- obstacle-rich factory map

Expected observed behavior from snapshots:
- robots pick different hotspots when possible
- path lists avoid obstacle cells
- status transitions over time
- net energy saved is continuously calculated