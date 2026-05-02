"use client";

import React from "react";
import MapVisualization from "./MapVisualization";
import { useSimulation } from "@/context/SimulationDataContext";
import { useMockData } from "@/context/MockDataContext";

interface MapContainerProps {
  onMachineClick: (id: string | null) => void;
  onRobotClick: (id: string | null) => void;
  selectedMachine: string | null;
  selectedRobot: string | null;
}

export default function MapContainer({
  onMachineClick,
  onRobotClick,
  selectedMachine,
  selectedRobot,
}: MapContainerProps) {
  const sim = useSimulation();
  const mockData = useMockData();

  // Use simulation data if connected and has robots
  const isUsingSimulation = sim.connected && sim.robots.length > 0;

  // When using simulation:
  // - Show simulation robots
  // - Show simulation hotspots (machines)
  // - Add the hub/discharge station marker
  let robots = [];
  let machines = [];

  if (isUsingSimulation) {
    robots = sim.robots;
    machines = sim.machines || [];
    
    // Add hub/discharge station as a special machine
    // Hub is at grid position (0, 0) = (0%, 0%) in dashboard
    const hub = {
      id: "hub",
      name: "Discharge Station",
      type: "Hub",
      position: { x: 0, y: 0 },
      heatOutput: 0,
      status: "ACTIVE" as const,
      efficiency: 100,
    };
    machines = [hub, ...machines];
  } else {
    // No simulation, use empty data
    robots = [];
    machines = mockData.machines;
  }

  const handleMachineClick = (id: string) => onMachineClick(id);
  const handleRobotClick = (id: string) => onRobotClick(id);

  return (
    <MapVisualization
      robots={robots}
      machines={machines}
      onMachineClick={handleMachineClick}
      onRobotClick={handleRobotClick}
      selectedMachine={selectedMachine}
      selectedRobot={selectedRobot}
    />
  );
}
