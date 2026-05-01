'use client';

import React from 'react';
import { Activity, AlertCircle } from 'lucide-react';

interface HeaderProps {
  // Could accept props for status, alerts, etc.
}

export default function Header({}: HeaderProps) {
  return (
    <header className="bg-vgrid-dark/50 border-b border-vgrid-blue/20 backdrop-blur-sm px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-vgrid-green rounded-full animate-pulse"/>
            <h1 className="text-2xl font-bold neon-glow">V-GRID COMMAND CENTER</h1>
          </div>
          <span className="text-vgrid-blue/70 text-sm">Digital Twin Dashboard</span>
        </div>

        <div className="flex items-center gap-6">
          {/* System Status */}
          <div className="flex items-center gap-2">
            <Activity className="w-5 h-5 text-vgrid-green" />
            <div>
              <p className="text-xs text-gray-400">System Status</p>
              <p className="text-sm font-semibold text-vgrid-green">OPERATIONAL</p>
            </div>
          </div>

          {/* Active Robots */}
          <div className="flex items-center gap-2 pl-6 border-l border-vgrid-blue/20">
            <div className="w-2 h-2 bg-vgrid-blue rounded-full animate-pulse"/>
            <div>
              <p className="text-xs text-gray-400">Active Robots</p>
              <p className="text-sm font-semibold text-vgrid-blue">12/15</p>
            </div>
          </div>

          {/* Alerts */}
          <div className="flex items-center gap-2 pl-6 border-l border-vgrid-blue/20">
            <AlertCircle className="w-5 h-5 text-vgrid-orange" />
            <div>
              <p className="text-xs text-gray-400">Alerts</p>
              <p className="text-sm font-semibold text-vgrid-orange">2</p>
            </div>
          </div>
        </div>
      </div>

      {/* Quick Stats Bar */}
      <div className="mt-4 grid grid-cols-5 gap-4 text-sm">
        <div className="bg-vgrid-blue/5 px-3 py-2 rounded border border-vgrid-blue/20">
          <p className="text-gray-400 text-xs">Total Heat Captured</p>
          <p className="text-vgrid-blue font-semibold">1,245 kW</p>
        </div>
        <div className="bg-vgrid-green/5 px-3 py-2 rounded border border-vgrid-green/20">
          <p className="text-gray-400 text-xs">Power Generated</p>
          <p className="text-vgrid-green font-semibold">342 kW</p>
        </div>
        <div className="bg-vgrid-purple/5 px-3 py-2 rounded border border-vgrid-purple/20">
          <p className="text-gray-400 text-xs">Active Machines</p>
          <p className="text-vgrid-purple font-semibold">24</p>
        </div>
        <div className="bg-vgrid-orange/5 px-3 py-2 rounded border border-vgrid-orange/20">
          <p className="text-gray-400 text-xs">Efficiency Rate</p>
          <p className="text-vgrid-orange font-semibold">87.3%</p>
        </div>
        <div className="bg-green-500/5 px-3 py-2 rounded border border-green-500/20">
          <p className="text-gray-400 text-xs">CO₂ Avoided</p>
          <p className="text-green-400 font-semibold">15.2 tons</p>
        </div>
      </div>
    </header>
  );
}
