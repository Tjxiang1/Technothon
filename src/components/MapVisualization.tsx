'use client';

import React, { useState, useEffect } from 'react';
import { useMockData } from '@/context/MockDataContext';

interface Position {
  x: number;
  y: number;
}

interface Machine {
  id: string;
  name: string;
  type?: string;
  position: Position;
  heatOutput: number;
  status?: string;
  efficiency?: number;
}

interface Robot {
  id: string;
  name?: string;
  position: Position;
  target?: Position | null;
  status?: string;
  thermalLoad?: number;
}

interface MapVisualizationProps {
  onMachineClick: (id: string) => void;
  onRobotClick: (id: string) => void;
  selectedMachine: string | null;
  selectedRobot: string | null;
  robots?: Robot[];
  machines?: Machine[];
}

export default function MapVisualization({
  onMachineClick,
  onRobotClick,
  selectedMachine,
  selectedRobot,
  robots: propsRobots,
  machines: propsMachines,
}: MapVisualizationProps) {
  const mockData = useMockData();
  
  // Use provided props if available, otherwise fall back to mock data
  const robots = propsRobots ?? mockData.robots;
  const machines = propsMachines ?? mockData.machines;
  const [hoveredId, setHoveredId] = useState<string | null>(null);

  return (
    <div className="w-full h-full bg-gradient-to-br from-vgrid-dark to-vgrid-dark/80 relative overflow-hidden p-4">
      {/* Grid Background */}
      <svg
        className="absolute inset-0 w-full h-full opacity-10"
        width="100%"
        height="100%"
      >
        <defs>
          <pattern
            id="grid"
            width="40"
            height="40"
            patternUnits="userSpaceOnUse"
          >
            <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#00d4ff" strokeWidth="0.5" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#grid)" />
      </svg>

      {/* Title */}
      <div className="absolute top-4 left-4 z-10">
        <h2 className="text-xl font-bold neon-glow">Factory Floor Map</h2>
        <p className="text-xs text-gray-400 mt-1">Click on machines and robots for details</p>
      </div>

      {/* Interactive Canvas Area */}
      <div className="relative w-full h-full">
        {/* Machines */}
        <div className="absolute inset-0">
          {machines.map((machine) => (
            <div key={machine.id}>
              {/* Machine Node */}
              <div
                onClick={() => onMachineClick(machine.id)}
                onMouseEnter={() => setHoveredId(`machine-${machine.id}`)}
                onMouseLeave={() => setHoveredId(null)}
                className={`absolute transform transition-all duration-200 cursor-pointer group`}
                style={{
                  left: `${machine.position.x}%`,
                  top: `${machine.position.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {/* Heat Emission Aura */}
                <div
                  className={`absolute rounded-full blur-xl transition-all ${
                    machine.type === "Hub"
                      ? 'w-24 h-24 bg-vgrid-blue/50 animate-pulse'
                      : machine.heatOutput > 80
                      ? 'w-20 h-20 bg-vgrid-orange/50'
                      : machine.heatOutput > 60
                      ? 'w-20 h-20 bg-vgrid-purple/40'
                      : 'w-16 h-16 bg-vgrid-blue/30'
                  } ${selectedMachine === machine.id ? 'scale-150' : 'scale-100'}`}
                  style={{
                    transform: selectedMachine === machine.id 
                      ? 'translate(-50%, -50%) scale(1.5)' 
                      : 'translate(-50%, -50%) scale(1)',
                  }}
                />

                {/* Machine Icon */}
                <div
                  className={`relative w-12 h-12 rounded-lg border-2 flex items-center justify-center font-bold text-lg transition-all ${
                    machine.type === "Hub"
                      ? selectedMachine === machine.id
                        ? 'border-vgrid-blue bg-vgrid-blue/40 scale-125'
                        : 'border-vgrid-blue/70 bg-vgrid-blue/20'
                      : selectedMachine === machine.id
                      ? 'border-vgrid-orange bg-vgrid-orange/30 scale-110'
                      : 'border-vgrid-orange/50 bg-vgrid-orange/10'
                  } ${hoveredId === `machine-${machine.id}` ? 'shadow-lg shadow-vgrid-blue/50' : ''}`}
                >
                  {machine.type === "Hub" ? "🔌" : "🔥"}
                </div>

                {/* Tooltip */}
                {hoveredId === `machine-${machine.id}` && (
                  <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-vgrid-dark/95 border border-vgrid-orange/50 rounded-lg px-3 py-2 whitespace-nowrap text-xs z-20 backdrop-blur">
                    <p className="font-semibold text-vgrid-orange">{machine.name}</p>
                    {machine.type !== "Hub" && <p className="text-gray-300">{machine.heatOutput.toFixed(1)}°C</p>}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Robots */}
        <div className="absolute inset-0">
          {robots.map((robot) => (
            <div key={robot.id}>
              {/* Robot Movement Trail (simplified) */}
              {robot.target && (
                <svg
                  className="absolute inset-0 w-full h-full pointer-events-none"
                  style={{
                    top: 0,
                    left: 0,
                  }}
                >
                  <line
                    x1={`${robot.position.x}%`}
                    y1={`${robot.position.y}%`}
                    x2={`${robot.target.x}%`}
                    y2={`${robot.target.y}%`}
                    stroke="rgba(0, 212, 255, 0.3)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                  />
                </svg>
              )}

              {/* Robot Node */}
              <div
                onClick={() => onRobotClick(robot.id)}
                onMouseEnter={() => setHoveredId(`robot-${robot.id}`)}
                onMouseLeave={() => setHoveredId(null)}
                className="absolute transform transition-all duration-200 cursor-pointer group"
                style={{
                  left: `${robot.position.x}%`,
                  top: `${robot.position.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
              >
                {/* Energy Field Aura */}
                <div
                  className={`absolute w-16 h-16 rounded-full blur-lg transition-all ${
                    selectedRobot === robot.id
                      ? 'bg-vgrid-green/50 animate-pulse'
                      : 'bg-vgrid-green/20'
                  }`}
                  style={{
                    transform: selectedRobot === robot.id 
                      ? 'translate(-50%, -50%) scale(1.5)' 
                      : 'translate(-50%, -50%) scale(1)',
                  }}
                />

                {/* Robot Icon */}
                <div
                  className={`relative w-10 h-10 rounded-full border-2 flex items-center justify-center font-bold text-xs transition-all ${
                    selectedRobot === robot.id
                      ? 'border-vgrid-green bg-vgrid-green/30 scale-110'
                      : 'border-vgrid-green/60 bg-vgrid-green/10'
                  } ${hoveredId === `robot-${robot.id}` ? 'shadow-lg shadow-vgrid-green/50' : ''}`}
                >
                  🤖
                </div>

                {/* Tooltip */}
                {hoveredId === `robot-${robot.id}` && (
                  <div className="absolute top-12 left-1/2 transform -translate-x-1/2 bg-vgrid-dark/95 border border-vgrid-green/50 rounded-lg px-3 py-2 whitespace-nowrap text-xs z-20 backdrop-blur">
                    <p className="font-semibold text-vgrid-green">{robot.name || robot.id}</p>
                    {robot.status && <p className="text-gray-300">{robot.status}</p>}
                    {robot.thermalLoad !== undefined && <p className="text-gray-400">{(robot.thermalLoad * 100).toFixed(0)}% Loaded</p>}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Legend */}
      <div className="absolute bottom-4 right-4 bg-vgrid-dark/80 border border-vgrid-blue/30 rounded-lg p-3 text-xs space-y-2 backdrop-blur">
        <div className="flex items-center gap-2">
          <span className="text-lg">🤖</span>
          <span className="text-gray-300">Robot (Thermal Harvester)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">🔥</span>
          <span className="text-gray-300">Hotspot (Heat Source)</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="text-lg">🔌</span>
          <span className="text-gray-300">Discharge Hub</span>
        </div>
        <div className="border-t border-vgrid-blue/20 pt-2 mt-2">
          <p className="text-gray-400 text-xs">Temperature Guide:</p>
          <p className="text-vgrid-orange text-xs">🔴 High (&gt;80°C)</p>
          <p className="text-vgrid-purple text-xs">🟣 Medium (60-80°C)</p>
          <p className="text-vgrid-blue text-xs">🔵 Low (&lt;60°C)</p>
        </div>
      </div>
    </div>
  );
}
