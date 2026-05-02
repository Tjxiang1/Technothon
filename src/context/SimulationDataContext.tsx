"use client";

import React, { ReactNode, useCallback, useEffect, useState } from "react";
import {
  checkSimulationHealth,
  fetchSimulationData,
  startSimulation,
  stopSimulation,
  type Robot,
  type Machine,
} from "@/lib/simulationService";

interface SimulationContextType {
  robots: Robot[];
  machines: Machine[];
  loading: boolean;
  error: string | null;
  connected: boolean;
  isRunning: boolean;
  startSim: () => Promise<void>;
  stopSim: () => Promise<void>;
  metrics?: {
    total_energy_collected: number;
    movement_energy_used: number;
    net_energy_saved: number;
    estimated_cost_saved_rm: number;
    estimated_co2_reduced_kg: number;
  };
}

const SimulationContext = React.createContext<SimulationContextType | undefined>(
  undefined
);

export function SimulationProvider({ children }: { children: ReactNode }) {
  const [robots, setRobots] = useState<Robot[]>([]);
  const [machines, setMachines] = useState<Machine[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [connected, setConnected] = useState(false);
  const [isRunning, setIsRunning] = useState(false);
  const [metrics, setMetrics] = useState<any>(null);

  // Check connection on mount
  useEffect(() => {
    const checkHealth = async () => {
      const healthy = await checkSimulationHealth();
      setConnected(healthy);
      if (!healthy) {
        setError("Could not connect to simulation API at http://127.0.0.1:5000");
      }
    };
    checkHealth();
  }, []);

  // Fetch simulation data periodically
  useEffect(() => {
    if (!isRunning) return;

    const fetchData = async () => {
      try {
        const data = await fetchSimulationData();
        setRobots(data.robots);
        setMachines(data.machines);
        setMetrics(data.metrics);
        setError(null);
        setLoading(false);
      } catch (err) {
        const msg = err instanceof Error ? err.message : "Unknown error";
        setError(msg);
        console.error("Simulation data fetch error:", msg);
        setLoading(false);
      }
    };

    // Initial fetch
    fetchData();

    // Set up interval for updates (faster polling - every 1000ms to match simulation tick rate)
    const interval = setInterval(fetchData, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const startSim = useCallback(async () => {
    try {
      setError(null);
      await startSimulation();
      setIsRunning(true);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to start simulation";
      setError(msg);
      throw err;
    }
  }, []);

  const stopSim = useCallback(async () => {
    try {
      setError(null);
      await stopSimulation();
      setIsRunning(false);
    } catch (err) {
      const msg = err instanceof Error ? err.message : "Failed to stop simulation";
      setError(msg);
      throw err;
    }
  }, []);

  return (
    <SimulationContext.Provider
      value={{
        robots,
        machines,
        loading,
        error,
        connected,
        isRunning,
        startSim,
        stopSim,
        metrics,
      }}
    >
      {children}
    </SimulationContext.Provider>
  );
}

export function useSimulation() {
  const context = React.useContext(SimulationContext);
  if (context === undefined) {
    throw new Error("useSimulation must be used within a SimulationProvider");
  }
  return context;
}
