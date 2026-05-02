// src/context/MockDataContext.tsx
'use client';

import React, { createContext, useContext, useState, useEffect, useMemo } from 'react';

// --- Constants for Simulation Logic ---
const HARVEST_RATE = 0.02; 
const DISCHARGE_RATE = 0.05;   
const MOVEMENT_SPEED = 1.2;    
const BATTERY_DRAIN = 0.001;   
const HUB_POSITION = { x: 10, y: 20 }; 

export interface Position {
  x: number;
  y: number;
}

export interface Machine {
  id: string;
  name: string;
  type: string;
  position: Position;
  heatOutput: number;
  status: 'ACTIVE' | 'IDLE' | 'MAINTENANCE';
  efficiency: number;
  alerts?: string[];
}

export interface Robot {
  id: string;
  name: string;
  position: Position;
  target: Position | null;
  status: 'ACTIVE' | 'CHARGING' | 'RETURNING';
  thermalLoad: number;
  battery: number;
  lastDock?: number; 
  energyDeposited?: number;
  dockEfficiency?: number;
  tripsToday?: number;
  energyDelivered?: number;
  distanceTraveled?: number;
}

interface MockDataContextType {
  machines: Machine[];
  robots: Robot[];
}

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

// --- Simulation Logic ---
export function MockDataProvider({ children }: { children: React.ReactNode }) {
  const [machines] = useState<Machine[]>(generateMockMachines());
  const [robots, setRobots] = useState<Robot[]>(generateMockRobots());

  useEffect(() => {
    const pulse = setInterval(() => {
      setRobots((prevRobots) =>
        prevRobots.map((robot) => {
          let { x, y } = robot.position;
          // Create a copy to ensure we retain all original fields (tripsToday, etc.)
          let updatedRobot = { ...robot };

          // 1. STATE: DISCHARGING (At Hub)
          // Using a small threshold (3 units) to detect arrival at Hub
          const distToHub = Math.sqrt(Math.pow(x - HUB_POSITION.x, 2) + Math.pow(y - HUB_POSITION.y, 2));
          
          if (distToHub < 3 && updatedRobot.thermalLoad > 0) {
            updatedRobot.status = 'CHARGING';
            const amount = Math.min(updatedRobot.thermalLoad, DISCHARGE_RATE);
            updatedRobot.thermalLoad -= amount;
            
            // Logic: Increment energy deposited and lastDock time
            updatedRobot.energyDeposited = (updatedRobot.energyDeposited || 0) + (amount * 5);
            updatedRobot.energyDelivered = (updatedRobot.energyDelivered || 0) + (amount * 5);
            updatedRobot.lastDock = Date.now();

            // Once fully discharged, pick a random machine to hunt heat
            if (updatedRobot.thermalLoad <= 0) {
              const nextMachine = machines[Math.floor(Math.random() * machines.length)];
              updatedRobot.target = nextMachine.position;
              updatedRobot.status = 'ACTIVE';
              updatedRobot.tripsToday = (updatedRobot.tripsToday || 0) + 1;
            }
          } 
          
          // 2. STATE: SOAKING (At a Machine)
          else if (updatedRobot.target && updatedRobot.status === 'ACTIVE') {
            const distToTarget = Math.sqrt(Math.pow(x - updatedRobot.target.x, 2) + Math.pow(y - updatedRobot.target.y, 2));
            
            if (distToTarget < 2) {
              updatedRobot.thermalLoad = Math.min(1, updatedRobot.thermalLoad + HARVEST_RATE);
              
              // If saturated, set target to Hub and flip status
              if (updatedRobot.thermalLoad >= 0.98) {
                updatedRobot.target = HUB_POSITION;
                updatedRobot.status = 'RETURNING';
              }
            }
          }

          // 3. MOVEMENT ENGINE (Only if not soaking/discharging)
          if (updatedRobot.target) {
            const dx = updatedRobot.target.x - x;
            const dy = updatedRobot.target.y - y;
            const dist = Math.sqrt(dx * dx + dy * dy);

            if (dist > 1.5) {
              const moveX = (dx / dist) * MOVEMENT_SPEED;
              const moveY = (dy / dist) * MOVEMENT_SPEED;
              updatedRobot.position = { x: x + moveX, y: y + moveY };
              updatedRobot.distanceTraveled = (updatedRobot.distanceTraveled || 0) + 0.01;
            }
          }

          // 4. BATTERY DRAIN
          updatedRobot.battery = Math.max(0.05, updatedRobot.battery - BATTERY_DRAIN);

          return updatedRobot;
        })
      );
    }, 100); // Pulse every 500ms

    return () => clearInterval(pulse);
  }, [machines]);

  const value = useMemo(() => ({ machines, robots }), [machines, robots]);

  return (
    <MockDataContext.Provider value={value}>
      {children}
    </MockDataContext.Provider>
  );
}

// --- Data Generators (Your Original Backbone) ---
const generateMockMachines = (): Machine[] => [
  {
    id: 'machine-1',
    name: 'Industrial Motor M-01',
    type: 'High-Voltage Motor',
    position: { x: 20, y: 25 },
    heatOutput: 850,
    status: 'ACTIVE',
    efficiency: 92,
    alerts: ['Bearing temperature elevated'],
  },
  {
    id: 'machine-2',
    name: 'Oven OV-02',
    type: 'Industrial Furnace',
    position: { x: 60, y: 15 },
    heatOutput: 1200,
    status: 'ACTIVE',
    efficiency: 78,
    alerts: [],
  },
  {
    id: 'machine-3',
    name: 'Compressor CP-03',
    type: 'Air Compressor',
    position: { x: 75, y: 50 },
    heatOutput: 650,
    status: 'ACTIVE',
    efficiency: 85,
    alerts: [],
  },
  {
    id: 'machine-4',
    name: 'Server Rack SR-04',
    type: 'Data Center Rack',
    position: { x: 35, y: 70 },
    heatOutput: 450,
    status: 'ACTIVE',
    efficiency: 88,
    alerts: [],
  },
  {
    id: 'machine-5',
    name: 'Press Machine PR-05',
    type: 'Industrial Hydraulic Press',
    position: { x: 80, y: 80 },
    heatOutput: 720,
    status: 'IDLE',
    efficiency: 90,
    alerts: [],
  },
  {
    id: 'machine-6',
    name: 'Dryer DR-06',
    type: 'Industrial Dryer',
    position: { x: 50, y: 85 },
    heatOutput: 550,
    status: 'ACTIVE',
    efficiency: 82,
    alerts: [],
  },
];

export const generateMockRobots = (): Robot[] => {
  const baseRobots: Omit<Robot, keyof Omit<Robot, 'id' | 'name' | 'position' | 'target' | 'status' | 'thermalLoad' | 'battery'>>[] = [
    {
      id: 'robot-1',
      name: 'Sponge-01',
      position: { x: 22, y: 27 },
      target: { x: 60, y: 18 },
      status: 'ACTIVE',
      thermalLoad: 0.75,
      battery: 0.85,
    },
    {
      id: 'robot-2',
      name: 'Sponge-02',
      position: { x: 58, y: 50 },
      target: { x: 50, y: 85 },
      status: 'ACTIVE',
      thermalLoad: 0.45,
      battery: 0.65,
    },
    {
      id: 'robot-3',
      name: 'Sponge-03',
      position: { x: 40, y: 30 },
      target: { x: 75, y: 52 },
      status: 'ACTIVE',
      thermalLoad: 0.60,
      battery: 0.78,
    },
    {
      id: 'robot-4',
      name: 'Sponge-04',
      position: { x: 72, y: 82 },
      target: null,
      status: 'CHARGING',
      thermalLoad: 0.15,
      battery: 0.92,
    },
    {
      id: 'robot-5',
      name: 'Sponge-05',
      position: { x: 85, y: 45 },
      target: { x: 35, y: 72 },
      status: 'ACTIVE',
      thermalLoad: 0.55,
      battery: 0.70,
    },
    {
      id: 'robot-6',
      name: 'Sponge-06',
      position: { x: 30, y: 65 },
      target: { x: 80, y: 80 },
      status: 'ACTIVE',
      thermalLoad: 0.80,
      battery: 0.60,
    },
    {
      id: 'robot-7',
      name: 'Sponge-07',
      position: { x: 65, y: 70 },
      target: null,
      status: 'RETURNING',
      thermalLoad: 0.25,
      battery: 0.55,
    },
    {
      id: 'robot-8',
      name: 'Sponge-08',
      position: { x: 50, y: 40 },
      target: { x: 20, y: 25 },
      status: 'ACTIVE',
      thermalLoad: 0.70,
      battery: 0.75,
    },
    {
      id: 'robot-9',
      name: 'Sponge-09',
      position: { x: 15, y: 50 },
      target: { x: 60, y: 15 },
      status: 'ACTIVE',
      thermalLoad: 0.65,
      battery: 0.68,
    },
    {
      id: 'robot-10',
      name: 'Sponge-10',
      position: { x: 90, y: 20 },
      target: null,
      status: 'CHARGING',
      thermalLoad: 0.10,
      battery: 0.95,
    },
    {
      id: 'robot-11',
      name: 'Sponge-11',
      position: { x: 45, y: 55 },
      target: { x: 35, y: 70 },
      status: 'ACTIVE',
      thermalLoad: 0.50,
      battery: 0.72,
    },
    {
      id: 'robot-12',
      name: 'Sponge-12',
      position: { x: 75, y: 75 },
      target: { x: 50, y: 85 },
      status: 'ACTIVE',
      thermalLoad: 0.62,
      battery: 0.58,
    },
  ];

  return baseRobots.map((robot, index) => ({
    ...robot,
    lastDock: Date.now() - ((index + 1) * 5 * 60 * 1000),
    energyDeposited: parseFloat((Math.random() * 5 + 1).toFixed(1)),
    dockEfficiency: Math.floor(Math.random() * (99 - 80 + 1) + 80),
    tripsToday: Math.floor(Math.random() * 30 + 5),
    energyDelivered: parseFloat((Math.random() * 20 + 5).toFixed(1)),
    distanceTraveled: parseFloat((Math.random() * 15 + 2).toFixed(1)),
  }));
};

export function useMockData() {
  const context = useContext(MockDataContext);
  if (!context) throw new Error('useMockData must be used within MockDataProvider');
  return context;
}