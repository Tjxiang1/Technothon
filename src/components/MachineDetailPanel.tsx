'use client';

import React from 'react';
import { useMockData } from '@/context/MockDataContext';
import { Thermometer, Zap, AlertCircle } from 'lucide-react';

interface MachineDetailPanelProps {
  machineId: string | null;
}

export default function MachineDetailPanel({ machineId }: MachineDetailPanelProps) {
  const { machines } = useMockData();
  const machine = machines.find((m) => m.id === machineId);

  if (!machine) {
    return (
      <div className="p-4 h-full flex flex-col items-center justify-center text-gray-400">
        <p className="text-center text-sm">Click on a machine to view details</p>
      </div>
    );
  }

  return (
    <div className="p-4 h-full overflow-y-auto space-y-4">
      {/* Header */}
      <div className="border-b border-vgrid-purple/30 pb-3">
        <h2 className="text-lg font-bold text-vgrid-purple neon-glow">{machine.name}</h2>
        <p className="text-xs text-gray-400 mt-1">{machine.type}</p>
      </div>

      {/* Heat Output */}
      <div className="bg-vgrid-purple/10 rounded-lg p-3 border border-vgrid-purple/30">
        <div className="flex items-center gap-2 mb-2">
          <Thermometer className="w-4 h-4 text-vgrid-orange" />
          <p className="text-sm font-semibold text-gray-300">Heat Output</p>
        </div>
        <p className="text-2xl font-bold text-vgrid-orange">{machine.heatOutput} kW</p>
        <div className="w-full bg-gray-700/30 rounded-full h-2 mt-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-vgrid-orange to-red-500 h-full"
            style={{ width: `${(machine.heatOutput / 1000) * 100}%` }}
          />
        </div>
      </div>

      {/* Status */}
      <div className="bg-vgrid-purple/10 rounded-lg p-3 border border-vgrid-purple/30">
        <p className="text-xs text-gray-400">Status</p>
        <div className="flex items-center gap-2 mt-1">
          <div className={`w-3 h-3 rounded-full ${machine.status === 'ACTIVE' ? 'bg-vgrid-green animate-pulse' : 'bg-gray-500'}`} />
          <p className="text-sm font-semibold text-gray-300">{machine.status}</p>
        </div>
      </div>

      {/* Efficiency */}
      <div className="bg-vgrid-purple/10 rounded-lg p-3 border border-vgrid-purple/30">
        <p className="text-xs text-gray-400">Efficiency</p>
        <p className="text-lg font-bold text-vgrid-purple mt-1">{machine.efficiency}%</p>
        <div className="w-full bg-gray-700/30 rounded-full h-2 mt-2 overflow-hidden">
          <div
            className="bg-gradient-to-r from-vgrid-purple to-vgrid-blue h-full"
            style={{ width: `${machine.efficiency}%` }}
          />
        </div>
      </div>

      {/* Power Generated */}
      <div className="bg-vgrid-blue/10 rounded-lg p-3 border border-vgrid-blue/30">
        <div className="flex items-center gap-2 mb-2">
          <Zap className="w-4 h-4 text-vgrid-green" />
          <p className="text-sm font-semibold text-gray-300">Power Generated</p>
        </div>
        <p className="text-xl font-bold text-vgrid-green">{(machine.heatOutput * 0.4).toFixed(0)} kW</p>
        <p className="text-xs text-gray-400 mt-1">@ 40% conversion rate</p>
      </div>

      {/* Robot Activity */}
      <div className="bg-vgrid-blue/10 rounded-lg p-3 border border-vgrid-blue/30">
        <p className="text-xs text-gray-400 mb-2">Robot Activity</p>
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-300">Robots servicing:</span>
            <span className="text-vgrid-blue font-semibold">3</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-300">Heat extracted:</span>
            <span className="text-vgrid-green font-semibold">72%</span>
          </div>
          <div className="flex justify-between items-center text-xs">
            <span className="text-gray-300">Next collection:</span>
            <span className="text-vgrid-orange font-semibold">2 min</span>
          </div>
        </div>
      </div>

      {/* Alerts */}
      {machine.alerts && machine.alerts.length > 0 && (
        <div className="bg-vgrid-orange/10 rounded-lg p-3 border border-vgrid-orange/30">
          <div className="flex items-center gap-2 mb-2">
            <AlertCircle className="w-4 h-4 text-vgrid-orange" />
            <p className="text-sm font-semibold text-gray-300">Alerts</p>
          </div>
          <ul className="space-y-1 text-xs">
            {machine.alerts.map((alert, idx) => (
              <li key={idx} className="text-vgrid-orange">{alert}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
