'use client';

import React, { useState, useEffect } from 'react';
import { useMockData } from '@/context/MockDataContext';

interface MapVisualizationProps {
  onMachineClick: (id: string) => void;
  onRobotClick: (id: string) => void;
  selectedMachine: string | null;
  selectedRobot: string | null;
}

export default function MapVisualization({
  onMachineClick,
  onRobotClick,
  selectedMachine,
  selectedRobot,
}: MapVisualizationProps) {
  const { machines, robots } = useMockData();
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
                  className={`absolute w-20 h-20 rounded-full blur-xl transition-all ${
                    machine.heatOutput > 500
                      ? 'bg-vgrid-orange/40'
                      : machine.heatOutput > 300
                      ? 'bg-vgrid-purple/30'
                      : 'bg-vgrid-blue/20'
                  } ${selectedMachine === machine.id ? 'scale-150' : 'scale-100'}`}
                  style={{
                    transform: selectedMachine === machine.id 
                      ? 'translate(-50%, -50%) scale(1.5)' 
                      : 'translate(-50%, -50%) scale(1)',
                  }}
                />

                {/* Machine Icon */}
                <div
                  className={`relative w-12 h-12 rounded-lg border-2 flex items-center justify-center font-bold text-xs transition-all ${
                    selectedMachine === machine.id
                      ? 'border-vgrid-blue bg-vgrid-blue/30 scale-110'
                      : 'border-vgrid-blue/50 bg-vgrid-blue/10'
                  } ${hoveredId === `machine-${machine.id}` ? 'shadow-lg shadow-vgrid-blue/50' : ''}`}
                >
                  ⚙️
                </div>

                {/* Tooltip */}
                {hoveredId === `machine-${machine.id}` && (
                  <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-vgrid-dark/95 border border-vgrid-blue/50 rounded-lg px-3 py-2 whitespace-nowrap text-xs z-20 backdrop-blur">
                    <p className="font-semibold text-vgrid-blue">{machine.name}</p>
                    <p className="text-gray-300">{machine.heatOutput} kW</p>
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
                  <div className="absolute -top-16 left-1/2 transform -translate-x-1/2 bg-vgrid-dark/95 border border-vgrid-green/50 rounded-lg px-3 py-2 whitespace-nowrap text-xs z-20 backdrop-blur">
                    <p className="font-semibold text-vgrid-green">{robot.name}</p>
                    <p className="text-gray-300">{robot.status}</p>
                    <p className="text-gray-400">{(robot.thermalLoad * 100).toFixed(0)}% Loaded</p>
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
          <div className="w-3 h-3 bg-vgrid-blue rounded-sm"/>
          <span className="text-gray-300">Machine</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-vgrid-green rounded-full"/>
          <span className="text-gray-300">Robot</span>
        </div>
        <div className="border-t border-vgrid-blue/20 pt-2 mt-2">
          <p className="text-gray-400">🔴 High Heat ({'>'}500kW)</p>
          <p className="text-gray-400">🟠 Medium Heat (300-500kW)</p>
          <p className="text-gray-400">🔵 Low Heat ({'<'}300kW)</p>
        </div>
      </div>
    </div>
  );
}
