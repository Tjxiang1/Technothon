"use client";

import React, { useState } from "react";
import { Play, Pause, AlertCircle } from "lucide-react";
import { useSimulation } from "@/context/SimulationDataContext";

export default function SimulationControls() {
  const { isRunning, connected, error, startSim, stopSim, loading } =
    useSimulation();
  const [isLoading, setIsLoading] = useState(false);

  const handleStart = async () => {
    try {
      setIsLoading(true);
      await startSim();
    } catch (err) {
      console.error("Failed to start simulation:", err);
    } finally {
      setIsLoading(false);
    }
  };

  const handleStop = async () => {
    try {
      setIsLoading(true);
      await stopSim();
    } catch (err) {
      console.error("Failed to stop simulation:", err);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-vgrid-dark/50 border-b border-vgrid-blue/20 backdrop-blur-sm px-6 py-3">
      <div className="flex items-center justify-between">
        {/* Left side - Status */}
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div
              className={`w-3 h-3 rounded-full ${
                connected ? "bg-vgrid-green animate-pulse" : "bg-red-500"
              }`}
            />
            <span className="text-sm text-gray-300">
              {connected ? "Simulation Connected" : "Simulation Offline"}
            </span>
          </div>

          {/* Error message if present */}
          {error && (
            <div className="flex items-center gap-2 text-vgrid-orange">
              <AlertCircle className="w-4 h-4" />
              <span className="text-xs">{error}</span>
            </div>
          )}
        </div>

        {/* Right side - Controls */}
        <div className="flex items-center gap-3">
          {/* Status badge */}
          <span className="text-xs font-semibold text-vgrid-blue px-3 py-1 border border-vgrid-blue/30 rounded-full">
            {isRunning ? "RUNNING" : "STOPPED"}
          </span>

          {/* Control buttons */}
          {!isRunning ? (
            <button
              onClick={handleStart}
              disabled={!connected || isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-vgrid-green/20 hover:bg-vgrid-green/30 border border-vgrid-green/50 rounded-lg text-vgrid-green font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Play className="w-4 h-4" />
              {isLoading ? "Starting..." : "Start Simulation"}
            </button>
          ) : (
            <button
              onClick={handleStop}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2 bg-vgrid-orange/20 hover:bg-vgrid-orange/30 border border-vgrid-orange/50 rounded-lg text-vgrid-orange font-semibold transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <Pause className="w-4 h-4" />
              {isLoading ? "Stopping..." : "Stop Simulation"}
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
