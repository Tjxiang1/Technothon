'use client';

import React, { createContext, useContext } from 'react';

export interface Position {
  x: number;
  y: number;
}

export interface Machine {
  id: string;
  name: string;
  type: string;
  position: Position;
  heatOutput: number; // kW
  status: 'ACTIVE' | 'IDLE' | 'MAINTENANCE';
  efficiency: number; // percentage
  alerts?: string[];
}

export interface Robot {
  id: string;
  name: string;
  position: Position;
  target: Position | null;
  status: 'ACTIVE' | 'CHARGING' | 'RETURNING';
  thermalLoad: number; // 0-1 (percentage as decimal)
  battery: number; // 0-1 percentage
}

interface MockDataContextType {
  machines: Machine[];
  robots: Robot[];
}

const MockDataContext = createContext<MockDataContextType | undefined>(undefined);

// Generate realistic factory floor data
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

const generateMockRobots = (): Robot[] => [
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

const mockData: MockDataContextType = {
  machines: generateMockMachines(),
  robots: generateMockRobots(),
};

export function MockDataProvider({ children }: { children: React.ReactNode }) {
  return (
    <MockDataContext.Provider value={mockData}>
      {children}
    </MockDataContext.Provider>
  );
}

export function useMockData() {
  const context = useContext(MockDataContext);
  if (!context) {
    throw new Error('useMockData must be used within MockDataProvider');
  }
  return context;
}
