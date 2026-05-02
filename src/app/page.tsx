'use client';

import React, { useState, useEffect } from 'react';
import Header from '@/components/Header';
import Sidebar from '@/components/Sidebar';
import MapContainer from '@/components/MapContainer';
import ImpactGauges from '@/components/ImpactGauges';
import MachineDetailPanel from '@/components/MachineDetailPanel';
import RobotDetailPanel from '@/components/RobotDetailPanel';
import { MockDataProvider } from '@/context/MockDataContext';
import { SimulationProvider } from '@/context/SimulationDataContext';
import SimulationControls from '@/components/SimulationControls';

export default function Home() {
  const [selectedMachine, setSelectedMachine] = useState<string | null>(null);
  const [selectedRobot, setSelectedRobot] = useState<string | null>(null);
  const [sidebarOpen, setSidebarOpen] = useState(true);

  return (
    <SimulationProvider>
      <MockDataProvider>
        <div className="flex h-screen bg-vgrid-dark overflow-hidden">
          {/* Sidebar Navigation */}
          <Sidebar isOpen={sidebarOpen} onToggle={() => setSidebarOpen(!sidebarOpen)} />

          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            {/* Header with Simulation Controls */}
            <Header />
            <SimulationControls />

            {/* Dashboard Grid */}
            <div className="flex-1 overflow-auto grid grid-cols-1 lg:grid-cols-4 lg:grid-rows-[minmax(300px,_1fr)_1.5fr] gap-4 p-4">
              {/* Map Visualization - Takes up most of the space */}
              <div className="lg:col-span-2 lg:row-span-2 rounded-lg border border-vgrid-blue/30 glow-blue overflow-hidden">
                <MapContainer
                  onMachineClick={setSelectedMachine}
                  onRobotClick={setSelectedRobot}
                  selectedMachine={selectedMachine}
                  selectedRobot={selectedRobot}
                />
              </div>

              {/* Impact Gauges */}
              <div className="lg:col-span-2 rounded-lg border border-vgrid-green/30 glow-green p-4 overflow-auto">
                <h2 className="text-xl font-bold mb-4 neon-glow">Impact Metrics</h2>
                <ImpactGauges />
              </div>

              {/* Machine Details Panel */}
              <div className="row-span-1 rounded-lg border border-vgrid-purple/30 overflow-hidden">
                <MachineDetailPanel machineId={selectedMachine} />
              </div>

              {/* Robot Details Panel */}
              <div className="row-span-1 rounded-lg border border-vgrid-orange/30 glow-orange overflow-hidden">
                <RobotDetailPanel robotId={selectedRobot} />
              </div>
            </div>
          </div>
        </div>
      </MockDataProvider>
    </SimulationProvider>
  );
}
