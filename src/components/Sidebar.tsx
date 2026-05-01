'use client';

import React from 'react';
import { Menu, Home, Zap, Settings, BarChart3, Users, Box } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onToggle: () => void;
}

export default function Sidebar({ isOpen, onToggle }: SidebarProps) {
  const menuItems = [
    { icon: Home, label: 'Dashboard', active: true },
    { icon: Zap, label: 'Energy Flow', active: false },
    { icon: Users, label: 'Robot Fleet', active: false },
    { icon: Box, label: 'Machines', active: false },
    { icon: BarChart3, label: 'Analytics', active: false },
    { icon: Settings, label: 'Settings', active: false },
  ];

  return (
    <aside
      className={`${
        isOpen ? 'w-64' : 'w-20'
      } bg-vgrid-dark/80 border-r border-vgrid-blue/20 backdrop-blur-sm transition-all duration-300 flex flex-col`}
    >
      {/* Header */}
      <div className="h-16 flex items-center justify-between px-4 border-b border-vgrid-blue/20">
        <span className={`font-bold text-vgrid-blue neon-glow transition-all ${isOpen ? 'text-lg' : 'text-xs text-center w-full'}`}>
          {isOpen ? 'V-GRID' : 'VG'}
        </span>
        <button
          onClick={onToggle}
          className="p-2 hover:bg-vgrid-blue/10 rounded-lg transition-colors"
        >
          <Menu className="w-5 h-5 text-vgrid-blue" />
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 px-3 py-4 space-y-2 overflow-y-auto">
        {menuItems.map((item, idx) => (
          <button
            key={idx}
            className={`w-full flex items-center gap-3 px-3 py-3 rounded-lg transition-colors ${
              item.active
                ? 'bg-vgrid-blue/20 text-vgrid-blue border border-vgrid-blue/50'
                : 'text-gray-400 hover:bg-vgrid-blue/10 hover:text-vgrid-blue'
            }`}
          >
            <item.icon className="w-5 h-5 flex-shrink-0" />
            {isOpen && <span className="text-sm font-medium">{item.label}</span>}
          </button>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-4 border-t border-vgrid-blue/20">
        <div className={`text-center px-2 py-2 rounded-lg bg-vgrid-green/10 border border-vgrid-green/30 ${isOpen ? 'text-xs' : 'px-0'}`}>
          <p className={`font-semibold text-vgrid-green ${isOpen ? '' : 'text-xs'}`}>
            {isOpen ? 'Online' : '●'}
          </p>
        </div>
      </div>
    </aside>
  );
}
