"""Flask API server for V-GRID simulation"""

from __future__ import annotations

import json
import threading
import time
from typing import Any

from flask import Flask, jsonify
from flask_cors import CORS

from vgrid import create_engine, get_simulation_snapshot


app = Flask(__name__)
CORS(app)

# Global simulation state
simulation_state = {
    "engine": None,
    "running": False,
    "current_snapshot": None,
    "tick": 0,
    "max_ticks": 1000,
}


def run_simulation_loop() -> None:
    """Background thread that runs the simulation"""
    try:
        engine = create_engine()
        simulation_state["engine"] = engine
        
        while simulation_state["running"] and simulation_state["tick"] < simulation_state["max_ticks"]:
            try:
                mission_state = engine.step()
                snapshot = get_simulation_snapshot(mission_state)
                
                simulation_state["current_snapshot"] = snapshot
                simulation_state["tick"] += 1
                
                # Sleep to match real-time (1 second per tick)
                time.sleep(1)
            except Exception as e:
                print(f"Error in simulation step: {e}")
                break
    except Exception as e:
        print(f"Error in simulation loop: {e}")
    finally:
        # Always reset running flag when thread ends
        simulation_state["running"] = False


@app.route("/api/simulation/start", methods=["POST"])
def start_simulation() -> tuple[dict[str, Any], int]:
    """Start the simulation"""
    if simulation_state["running"]:
        return {"error": "Simulation already running"}, 400
    
    try:
        simulation_state["running"] = True
        simulation_state["tick"] = 0
        simulation_state["current_snapshot"] = None
        
        # Start simulation in background thread
        thread = threading.Thread(target=run_simulation_loop, daemon=True)
        thread.start()
        
        print("Simulation started successfully")
        return {"message": "Simulation started"}, 200
    except Exception as e:
        simulation_state["running"] = False
        print(f"Error starting simulation: {e}")
        return {"error": f"Failed to start simulation: {str(e)}"}, 500


@app.route("/api/simulation/stop", methods=["POST"])
def stop_simulation() -> tuple[dict[str, Any], int]:
    """Stop the simulation"""
    simulation_state["running"] = False
    return {"message": "Simulation stopped"}, 200


@app.route("/api/simulation/status", methods=["GET"])
def get_status() -> tuple[dict[str, Any], int]:
    """Get current simulation status"""
    return jsonify({
        "running": simulation_state["running"],
        "tick": simulation_state["tick"],
        "max_ticks": simulation_state["max_ticks"],
    }), 200


@app.route("/api/simulation/snapshot", methods=["GET"])
def get_snapshot() -> tuple[dict[str, Any], int]:
    """Get current simulation snapshot"""
    if simulation_state["current_snapshot"] is None:
        # Return empty but valid snapshot structure instead of error
        return jsonify({
            "robots": [],
            "hotspots": [],
            "metrics": {
                "total_energy_collected": 0,
                "movement_energy_used": 0,
                "net_energy_saved": 0,
                "estimated_cost_saved_rm": 0,
                "estimated_co2_reduced_kg": 0,
            }
        }), 200
    
    return jsonify(simulation_state["current_snapshot"]), 200


@app.route("/api/simulation/health", methods=["GET"])
def health_check() -> tuple[dict[str, Any], int]:
    """Health check endpoint"""
    return jsonify({"status": "ok"}), 200


if __name__ == "__main__":
    print("Starting V-GRID Simulation API Server...")
    print("Available endpoints:")
    print("  POST /api/simulation/start")
    print("  POST /api/simulation/stop")
    print("  GET  /api/simulation/status")
    print("  GET  /api/simulation/snapshot")
    print("  GET  /api/simulation/health")
    
    app.run(debug=False, host="127.0.0.1", port=5000)
