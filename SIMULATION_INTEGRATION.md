# V-GRID Simulation Dashboard Integration

This document explains how to run the V-GRID AI simulation integrated with the dashboard.

## Overview

The integration connects the AI simulation (Python-based) with the dashboard (Next.js) through a Flask API server. The simulation has been configured with 4 robots for a clean demo visualization.

## Setup Instructions

### Step 1: Install Python Dependencies for Simulation

In the `vgrid_sim` directory, install the Flask dependencies:

```bash
cd vgrid_sim
pip install -r requirements.txt
```

If you don't have Python dependencies set up yet:

```bash
pip install Flask==3.0.0 flask-cors==4.0.0
```

### Step 2: Start the Simulation API Server

Run the Flask API server in the `vgrid_sim` directory:

```bash
python api_server.py
```

You should see output like:

```
Starting V-GRID Simulation API Server...
Available endpoints:
  POST /api/simulation/start
  POST /api/simulation/stop
  GET  /api/simulation/status
  GET  /api/simulation/snapshot
  GET  /api/simulation/health
  * Running on http://127.0.0.1:5000
```

The API server will run on `http://127.0.0.1:5000` and serve simulation data.

### Step 3: Start the Next.js Dashboard

In a separate terminal from the project root directory:

```bash
npm run dev
```

The dashboard will be available at `http://localhost:3000`

### Step 4: Start the Simulation from the Dashboard

1. Open the dashboard at `http://localhost:3000`
2. Look for the **Simulation Controls** panel below the header
3. Click the **"Start Simulation"** button
4. The dashboard will connect to the simulation API and begin displaying:
   - 4 robots moving across the factory floor
   - Heat collection from hotspots (thermal energy sources)
   - Real-time updates every 1.5 seconds
   - Impact metrics based on simulation data

## Architecture

### Simulation (Python)

- **Location**: `vgrid_sim/`
- **Main Files**:
  - `api_server.py` - Flask server that manages the simulation
  - `vgrid/__init__.py` - Defines 4 robots and 3 hotspots
  - `vgrid/simulation_engine.py` - Core AI simulation engine
  - `vgrid/scheduler.py` - Greedy algorithm for robot assignment

- **Robot Configuration**: 4 robots (R01, R02, R03, R04) - reduced from 20 for clean visualization
- **Key Parameters**:
  - Soak rate: 10.0 units/tick
  - Temperature threshold: 60°C
  - Grid size: 10×8

### Dashboard (Next.js)

- **Location**: `src/`
- **Data Flow**:
  1. `SimulationDataContext.tsx` - Fetches data from Flask API
  2. `simulationService.ts` - Converts simulation data to dashboard format
  3. Components use data to display robots, hotspots, and metrics

- **Key Components**:
  - `MapVisualization.tsx` - Displays robots and hotspots
  - `ImpactGauges.tsx` - Shows energy and carbon metrics
  - `SimulationControls.tsx` - Start/stop simulation
  - `RobotDetailPanel.tsx` - Shows selected robot details
  - `MachineDetailPanel.tsx` - Shows selected hotspot details

## Data Mapping

The simulation service converts:

- **Simulation coordinates** (0-10 grid) → **Dashboard percentages** (0-100%)
- **Robot states** (MOVING_TO_HOTSPOT, SOAKING, RETURNING_TO_HUB, etc.) → **Dashboard states** (ACTIVE, RETURNING, CHARGING)
- **Heat values** → **Thermal load** (0-1 range)
- **Battery levels** → **Battery percentage** (0-1 range)

## API Endpoints

The Flask API provides:

- **POST /api/simulation/start** - Start the simulation
- **POST /api/simulation/stop** - Stop the simulation
- **GET /api/simulation/status** - Get current tick and running status
- **GET /api/simulation/snapshot** - Get latest simulation snapshot with robot/hotspot data
- **GET /api/simulation/health** - Health check endpoint

## Troubleshooting

### Simulation API Connection Fails

- Ensure Flask server is running on `http://127.0.0.1:5000`
- Check that port 5000 is not blocked
- Look for "Simulation Offline" indicator in dashboard controls

### No Robot Movement

- Verify simulation is actually running (click "Start Simulation")
- Check Flask server console for errors
- Ensure dashboard is polling the API (check browser console)

### Dashboard Shows Only Mock Data

- Simulation context will automatically use mock data if API fails
- To force simulation, ensure Flask server is running before starting dashboard
- Monitor the "Simulation Connected" indicator

## Performance Notes

- Simulation runs at ~1 tick/second
- Dashboard polls API every 1.5 seconds to avoid flooding
- With 4 robots and 3 hotspots, simulation is lightweight and responsive
- UI updates smoothly without blocking other operations

## Demo Scenario

The demo includes:

- **4 autonomous robots** learning to collect thermal energy
- **3 hotspots** (Industrial Oven at 85°C, Steam Pipe at 78°C, Compressor at 64°C)
- **Factory floor** with obstacles (10×8 grid)
- **Real-time metrics** showing energy harvested, carbon offset, and cost savings

The robots use a greedy scoring algorithm to decide which hotspots to visit, balancing:

- Heat value potential
- Travel distance
- Robot battery levels
