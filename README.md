# V-GRID Command Center

A real-time dashboard for monitoring autonomous thermal energy harvesting robots. Watch 4 robots autonomously collect waste heat from industrial hotspots and convert it to usable energy.

## Quick Start

### Prerequisites

- Node.js 18+ and npm
- Python 3.8+

### Install Dependencies

```bash
# Install frontend dependencies
npm install

# Install Python dependencies
cd vgrid_sim
pip install -r requirements.txt
cd ..
```

### Launch

**Terminal 1 - Start the Flask API server:**

```bash
cd vgrid_sim
python api_server.py
```

**Terminal 2 - Start the dashboard:**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the dashboard.

## Features

- Real-time robot movement visualization on interactive factory floor map
- Live thermal energy harvesting metrics
- 4 autonomous robots collecting heat from 2 hotspots
- Monthly savings and carbon offset impact tracking
- Click robots to view detailed status
