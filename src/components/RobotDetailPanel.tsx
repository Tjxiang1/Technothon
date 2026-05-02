// src/components/RobotDetailPanel.tsx
'use client';

import React, { useState, useEffect } from 'react';
// Import Robot type and generator directly from MockDataContext
import { useMockData, Robot, generateMockRobots } from '@/context/MockDataContext';
import { useSimulation } from '@/context/SimulationDataContext';
import { Battery, Navigation, Zap, CheckCircle } from 'lucide-react';

// Import Firestore dependencies
import { db } from '@/lib/firebase'; // Adjust this path to your firebase.js or firebase.ts file
import { collection, addDoc, getDocs, deleteDoc, doc } from 'firebase/firestore';

interface RobotDetailPanelProps {
  robotId: string | null;
}

export default function RobotDetailPanel({ robotId }: RobotDetailPanelProps) {
  // Try to get from simulation first, fall back to mock data
  const mockData = useMockData();
  let simRobots: Robot[] = [];
  
  try {
    const sim = useSimulation();
    if (sim.robots.length > 0) {
      simRobots = sim.robots as Robot[];
    }
  } catch {
    // Simulation not available
  }

  // Use simulation robots if available, otherwise use mock robots
  const allRobots = simRobots.length > 0 ? simRobots : mockData.robots;
  const robot = allRobots.find((r) => r.id === robotId);

  // State for seeding operations
  const [seeding, setSeeding] = useState(false);
  const [message, setMessage] = useState('');

  const handleSeedData = async () => {
    setSeeding(true);
    setMessage('');
    try {
      const robotsCollectionRef = collection(db, "robots");
      const existingDocs = await getDocs(robotsCollectionRef);

      if (existingDocs.empty) { // Only seed if the collection is empty
        console.log("Seeding initial robot data...");
        const fullMockRobots = generateMockRobots(); // Use the generator from your context
        for (const robotData of fullMockRobots) {
          // Exclude 'id' as Firestore generates it
          const { id, ...dataToSave } = robotData;
          await addDoc(robotsCollectionRef, dataToSave);
        }
        setMessage("Successfully updated to Firestore!");
      } else {
        setMessage("Click 'Clear Data' to re-seed.");
        console.log("Robots collection not empty, skipping seeding.");
      }
    } catch (e: any) {
      console.error("Error seeding data: ", e);
      setMessage(`Error seeding data: ${e.message}`);
    } finally {
      setSeeding(false);
    }
  };

  const handleClearData = async () => {
    setSeeding(true);
    setMessage('');
    try {
      const robotsCollectionRef = collection(db, "robots");
      const existingDocs = await getDocs(robotsCollectionRef);
      if (!existingDocs.empty) {
        for (const d of existingDocs.docs) {
          await deleteDoc(doc(db, "robots", d.id));
        }
        setMessage('All robot data cleared from Firestore!');
      } else {
        setMessage('No robot data to clear in Firestore.');
      }
    } catch (e: any) {
      console.error("Error clearing data: ", e);
      setMessage(`Error clearing data: ${e.message}`);
    } finally {
      setSeeding(false);
    }
  };

  // Helper to format lastDock time
  const formatLastDockTime = (timestamp?: number) => {
    if (!timestamp) return 'N/A';
    const minutesAgo = Math.floor((Date.now() - timestamp) / (1000 * 60));
    if (minutesAgo < 60) return `${minutesAgo} min ago`;
    const hoursAgo = Math.floor(minutesAgo / 60);
    if (hoursAgo < 24) return `${hoursAgo} hour${hoursAgo > 1 ? 's' : ''} ago`;
    const daysAgo = Math.floor(hoursAgo / 24);
    return `${daysAgo} day${daysAgo > 1 ? 's' : ''} ago`;
  };

  if (!robot) {
    return (
      <div className="p-4 h-full flex flex-col items-center justify-center text-gray-400">
        {/* Buttons for seeding */}
        <div className="mb-4 flex gap-2">
          <button
            onClick={handleSeedData}
            disabled={seeding}
            className="px-4 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 text-sm"
          >
            {seeding ? "Updating..." : "Update Data"}
          </button>
          <button
            onClick={handleClearData}
            disabled={seeding}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50 text-sm"
          >
            {seeding ? "Clearing..." : "Clear Data"}
          </button>
        </div>
        {message && <p className="text-gray-400 text-sm mb-4">{message}</p>}
        <p className="text-center text-sm">Click on a robot to view details</p>
        <p className="text-center text-xs text-gray-500 mt-2">
          (After seeding, you'll need to update your data source to fetch from Firestore.)
        </p>
      </div>
    );
  }

  return (
    <div className="p-4 h-full overflow-y-auto space-y-4">
      {/* Seeding Controls at the top of the panel when a robot is selected too */}
      <div className="mb-4 flex gap-2 border-b border-gray-700 pb-4">
        <button
          onClick={handleSeedData}
          disabled={seeding}
          className="px-2 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 disabled:opacity-50 text-sm"
        >
          {seeding ? "Update..." : "Update Data"}
        </button>
        <button
          onClick={handleClearData}
          disabled={seeding}
          className="px-2 py-2 bg-red-500 text-white rounded hover:bg-red-600 disabled:opacity-50 text-sm"
        >
          {seeding ? "Clearing..." : "Clear Data"}
        </button>
        {message && <p className="text-gray-400 text-sm ml-2 self-center">{message}</p>}
      </div>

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
        <p className="text-xs text-gray-400 mt-1">Battery: {(robot.battery * 100).toFixed(0)}%</p>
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
            {/* These are currently random, keep them random or include in mock data */}
            <p className="text-xs text-gray-400 mt-1">Distance: {(Math.random() * 50 + 10).toFixed(1)} meters</p>
            <p className="text-xs text-gray-400">ETA: {Math.ceil(Math.random() * 5 + 2)} minutes</p>
          </>
        ) : (
          <p className="text-xs text-gray-400">Returning to hub</p>
        )}
        <p className="text-xs text-gray-400 mt-1">Current Position: {robot.position.x}, {robot.position.y}</p>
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
            <span className="text-vgrid-blue font-semibold">{formatLastDockTime(robot.lastDock)}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Energy deposited:</span>
            <span className="text-vgrid-green font-semibold">{robot.energyDeposited?.toFixed(1) || 'N/A'} kWh</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-300">Dock efficiency:</span>
            <span className="text-vgrid-purple font-semibold">{robot.dockEfficiency || 'N/A'}%</span>
          </div>
        </div>
      </div>

      {/* Health & Systems (assuming these are constant for mock data, or derive from status) */}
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
            <span className="text-vgrid-purple font-semibold">{robot.tripsToday || 'N/A'}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Energy delivered:</span>
            <span className="text-vgrid-purple font-semibold">{robot.energyDelivered?.toFixed(1) || 'N/A'} kWh</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-400">Distance traveled:</span>
            <span className="text-vgrid-purple font-semibold">{robot.distanceTraveled?.toFixed(1) || 'N/A'} km</span>
          </div>
        </div>
      </div>
    </div>
  );
}
