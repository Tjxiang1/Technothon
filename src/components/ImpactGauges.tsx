'use client';

import React, { useState, useEffect } from 'react';
import { useMockData } from '@/context/MockDataContext';
import { useSimulation } from '@/context/SimulationDataContext';
import { TrendingUp, Leaf } from 'lucide-react';

export default function ImpactGauges() {
  const mockData = useMockData();
  let simData, simMetrics;
  
  try {
    const sim = useSimulation();
    if (sim.robots.length > 0) {
      simData = { robots: sim.robots, machines: sim.machines };
      simMetrics = sim.metrics;
    }
  } catch {
    // Simulation not available, use mock data
  }

  const isUsingSimulation = simData && simData.robots.length > 0;
  const machines = simData?.machines || mockData.machines;
  const robots = simData?.robots || mockData.robots;

  const [moneySaved, setMoneySaved] = useState(0);
  const [carbonOffset, setCarbonOffset] = useState(0);

  useEffect(() => {
    // Static monthly savings value
    setMoneySaved(2847);
    setCarbonOffset(12.5);
  }, []);

  return (
    <div className="space-y-6">
      {/* Data Source Indicator */}
      {isUsingSimulation && (
        <div className="text-xs text-vgrid-green px-2 py-1 bg-vgrid-green/10 rounded border border-vgrid-green/30">
          📊 Live simulation data
        </div>
      )}

      {/* Money Saved Gauge */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-vgrid-blue">
            <TrendingUp className="w-5 h-5" />
            Monthly Savings
          </h3>
          <span className="text-2xl font-bold text-vgrid-green">
            ${moneySaved.toFixed(0)}
          </span>
        </div>
        <div className="w-full bg-gray-700/30 rounded-full h-3 overflow-hidden border border-vgrid-blue/30">
          <div
            className="bg-gradient-to-r from-vgrid-blue to-vgrid-green h-full transition-all duration-500"
            style={{ width: `${Math.min((moneySaved / 10000) * 100, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-400">Target: $10,000/month</p>
      </div>

      {/* Power Generation Gauge */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-vgrid-purple">
            Power Generated
          </h3>
          <span className="text-2xl font-bold text-vgrid-orange">
            342 kW
          </span>
        </div>
        <div className="w-full bg-gray-700/30 rounded-full h-3 overflow-hidden border border-vgrid-purple/30">
          <div
            className="bg-gradient-to-r from-vgrid-purple to-vgrid-orange h-full"
            style={{ width: '68%' }}
          />
        </div>
        <p className="text-xs text-gray-400">From {machines.length} active machines</p>
      </div>

      {/* Carbon Offset Gauge */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold flex items-center gap-2 text-green-400">
            <Leaf className="w-5 h-5" />
            Carbon Offset (Monthly)
          </h3>
          <span className="text-2xl font-bold text-green-400">
            {carbonOffset.toFixed(2)} tons
          </span>
        </div>
        <div className="w-full bg-gray-700/30 rounded-full h-3 overflow-hidden border border-green-500/30">
          <div
            className="bg-gradient-to-r from-green-600 to-green-400 h-full transition-all duration-500"
            style={{ width: `${Math.min((carbonOffset / 50) * 100, 100)}%` }}
          />
        </div>
        <p className="text-xs text-gray-400">Equivalent to {(carbonOffset / 0.0044).toFixed(0)} trees planted</p>
      </div>

      {/* Efficiency Rate */}
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold text-vgrid-blue">
            System Efficiency
          </h3>
          <span className="text-2xl font-bold text-vgrid-blue">
            87.3%
          </span>
        </div>
        <div className="w-full bg-gray-700/30 rounded-full h-3 overflow-hidden border border-vgrid-blue/30">
          <div
            className="bg-gradient-to-r from-vgrid-blue to-cyan-400 h-full"
            style={{ width: '87.3%' }}
          />
        </div>
        <p className="text-xs text-gray-400">Excellent performance</p>
      </div>

      {/* Key Metrics Cards */}
      <div className="grid grid-cols-2 gap-3 mt-6">
        <div className="bg-vgrid-blue/10 rounded-lg p-3 border border-vgrid-blue/30">
          <p className="text-xs text-gray-400">Active Robots</p>
          <p className="text-lg font-bold text-vgrid-blue">{robots.length}</p>
        </div>
        <div className="bg-vgrid-green/10 rounded-lg p-3 border border-vgrid-green/30">
          <p className="text-xs text-gray-400">Heat Captured</p>
          <p className="text-lg font-bold text-vgrid-green">
            {machines.reduce((sum: number, m: any) => sum + m.heatOutput, 0).toFixed(1)}°C
          </p>
        </div>
        <div className="bg-vgrid-purple/10 rounded-lg p-3 border border-vgrid-purple/30">
          <p className="text-xs text-gray-400">Conversion Rate</p>
          <p className="text-lg font-bold text-vgrid-purple">40%</p>
        </div>
        <div className="bg-green-500/10 rounded-lg p-3 border border-green-500/30">
          <p className="text-xs text-gray-400">Uptime</p>
          <p className="text-lg font-bold text-green-400">99.2%</p>
        </div>
      </div>
    </div>
  );
}
