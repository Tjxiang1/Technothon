"use client";

import { useMemo } from "react";
import { useSimulation } from "./SimulationDataContext";
import { useMockData } from "./MockDataContext";

export interface Position {
  x: number;
  y: number;
}

export interface Robot {
  id: string;
  name: string;
  position: Position;
  target: Position | null;
  status: "ACTIVE" | "CHARGING" | "RETURNING" | "IDLE";
  thermalLoad: number;
  battery: number;
  lastDock?: number;
  energyDeposited?: number;
  dockEfficiency?: number;
  tripsToday?: number;
  energyDelivered?: number;
  distanceTraveled?: number;
}

export interface Machine {
  id: string;
  name: string;
  type: string;
  position: Position;
  heatOutput: number;
  status: "ACTIVE" | "IDLE" | "MAINTENANCE";
  efficiency: number;
  alerts?: string[];
}

/**
 * Hook that provides data from either simulation or mock data context
 * Automatically falls back to mock data if simulation is not available
 */
export function useData() {
  let simData, simLoading, simError, simConnected;
  let mockData;
  const useSimulation_local = true; // Try to use simulation

  try {
    const sim = useSimulation();
    simData = { robots: sim.robots, machines: sim.machines };
    simLoading = sim.loading;
    simError = sim.error;
    simConnected = sim.connected;
  } catch {
    // Simulation context not available, use mock data
  }

  try {
    mockData = useMockData();
  } catch {
    // Mock data context not available
  }

  // Use simulation data if connected, otherwise use mock data
  const data = useMemo(() => {
    if (simConnected && simData && simData.robots.length > 0) {
      return {
        robots: simData.robots,
        machines: simData.machines,
        source: "simulation",
      };
    }
    return {
      robots: mockData?.robots || [],
      machines: mockData?.machines || [],
      source: "mock",
    };
  }, [simConnected, simData, mockData]);

  return {
    robots: data.robots,
    machines: data.machines,
    source: data.source,
    loading: simLoading || false,
    error: simError,
    connected: simConnected || false,
  };
}
