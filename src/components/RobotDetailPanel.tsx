'use client';

import React from 'react';
import { useMockData } from '@/context/MockDataContext';
import { Battery, Navigation, Zap, CheckCircle } from 'lucide-react';

interface RobotDetailPanelProps {
  robotId: string | null;
}

export default function RobotDetailPanel({ robotId }: RobotDetailPanelProps) {
  const { robots } = useMockData();
  const robot = robots.find((r) => r.id === robotId);

  if (!robot) {
    return (
      <div className="p-4 h-full flex flex-col items-center justify-center text-gray-400">
        <p className="text-center text-sm">Click on a robot to view details</p>
      </div>
    );
  }

  return (
    <div className="p-4 h-full overflow-y-auto space-y-4">
      {/* Header */}
      <div className="border-b border-vgrid-orange/30 pb-3">
        <h2 className="text-lg font-bold text-vgrid-orange neon-glow">{robot.name}</h2>
        <p className="text-xs text-gray-400 mt-1">Thermal Battery Unit</p>
      </div>

      {/* Status Badge */}
      <div className="flex items-center gap-2 px-3 py-2 bg-vgrid-green/10 rounded-lg border border-vgrid-green/30 w-fit">
        <div className="w-2 h-2 bg-vgrid-green rounded-full animate-pulse" />
        <p className="text-xs font-semibold text-vgrid-green">{robot.status}</p>
      </div>

      {/* Thermal Load */}
      <div className="bg-vgrid-orange/10 rounded-lg p-3 border border-vgrid-orange/30">
        <div className="flex items-center gap-2 mb-2">
          <Battery className="w-4 h-4 text-vgrid-orange" />
          <p className="text-sm font-semibold text-gray-300">Thermal Load</p>
        </div>
        <p className="text-2xl font-bold text-vgrid-orange">{(robot.thermalLoad * 100).toFixed(0)}%</p>
        <div className="w-full bg-gray-700/30 rounded-full h-2 mt-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-vgrid-orange to-red-500 h-full"
            style={{ width: `${robot.thermalLoad * 100}%` }}
          />
        </div>
        <p className="text-xs text-gray-400 mt-1">Capacity: {(robot.thermalLoad * 5000).toFixed(0)} kJ</p>
      </div>

      {/* Current Target */}
      <div className="bg-vgrid-orange/10 rounded-lg p-3 border border-vgrid-orange/30">
        <div className="flex items-center gap-2 mb-2">
          <Navigation className="w-4 h-4 text-vgrid-blue" />
          <p className="text-sm font-semibold text-gray-300">Current Target</p>
        </div>
        {robot.target ? (
          <>
            <p className="text-sm text-gray-300 mt-1">Destination: Machine {robot.target.x}-{robot.target.y}</p>
            <p className="text-xs text-gray-400 mt-1">Distance: {(Math.random() * 50 + 10).toFixed(1)} meters</p>
            <p className="text-xs text-gray-400">ETA: {Math.ceil(Math.random() * 5 + 2)} minutes</p>
          </>
        ) : (
          <p className="text-xs text-gray-400">Returning to hub</p>
        )}
      </div>

      {/* Dock Status */}
      <div className="bg-vgrid-blue/10 rounded-lg p-3 border border-vgrid-blue/30">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4 text-vgrid-green" />
          <p className="text-sm font-semibold text-gray-300">Dock Status</p>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-300">Last dock:</span>
            <span className="text-vgrid-blue font-semibold">5 min ago</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Energy deposited:</span>
            <span className="text-vgrid-green font-semibold">2.3 kWh</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Dock efficiency:</span>
            <span className="text-vgrid-purple font-semibold">92%</span>
          </div>
        </div>
      </div>

      {/* Health & Systems */}
      <div className="bg-vgrid-green/10 rounded-lg p-3 border border-vgrid-green/30">
        <div className="flex items-center gap-2 mb-2">
          <CheckCircle className="w-4 h-4 text-vgrid-green" />
          <p className="text-sm font-semibold text-gray-300">Systems Health</p>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-300">Thermal arm:</span>
            <span className="text-vgrid-green font-semibold">✓ OK</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Insulation:</span>
            <span className="text-vgrid-green font-semibold">✓ OK</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Navigation:</span>
            <span className="text-vgrid-green font-semibold">✓ OK</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Battery:</span>
            <span className="text-vgrid-green font-semibold">✓ OK</span>
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="bg-vgrid-purple/10 rounded-lg p-3 border border-vgrid-purple/30">
        <p className="text-xs font-semibold text-gray-300 mb-2">Session Stats</p>
        <div className="space-y-1 text-xs">
          <div className="flex justify-between">
            <span className="text-gray-400">Trips today:</span>
            <span className="text-vgrid-purple font-semibold">24</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Energy delivered:</span>
            <span className="text-vgrid-purple font-semibold">18.4 kWh</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Distance traveled:</span>
            <span className="text-vgrid-purple font-semibold">8.2 km</span>
          </div>
        </div>
      </div>
    </div>
  );
}
