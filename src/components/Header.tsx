/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Activity, 
  ShieldCheck, 
  Wifi, 
  Cpu, 
  Skull, 
  Hourglass, 
  Clock,
  Menu 
} from 'lucide-react';
import { EmotionalStateId, EmotionalStateConfig } from '../types';
import { EMOTIONAL_STATES } from '../data';

interface HeaderProps {
  currentState: EmotionalStateConfig;
  onStateChange: (state: EmotionalStateId) => void;
  systemLatencies: { ram: number; ping: number; load: number };
  onMenuToggle: () => void;
}

export default function Header({ currentState, onStateChange, systemLatencies, onMenuToggle }: HeaderProps) {
  // Real-time time synchronization using local/UTC formatting
  const [timeStr, setTimeStr] = useState('13:40:42');
  
  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      const pad = (n: number) => n.toString().padStart(2, '0');
      setTimeStr(`${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`);
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const stateInjectionMap = [
    { id: 'CALM' as EmotionalStateId, label: 'CALM', style: 'border-emerald-500/20 text-emerald-400 hover:bg-emerald-500/10' },
    { id: 'NEUTRAL' as EmotionalStateId, label: 'STABLE', style: 'border-cyan-500/20 text-cyan-400 hover:bg-cyan-500/10' },
    { id: 'STRESSED' as EmotionalStateId, label: 'STRESSED', style: 'border-amber-500/20 text-amber-400 hover:bg-amber-500/10' },
    { id: 'OVERLOADED' as EmotionalStateId, label: 'OVERLOADED', style: 'border-rose-500/40 text-rose-400 hover:bg-rose-500/10 animate-pulse' },
  ];

  return (
    <header 
      id="header" 
      className="bg-[#080B13]/80 backdrop-blur-md border-b border-[#141E34] px-4 sm:px-6 lg:px-8 py-3 lg:py-4 flex items-center justify-between gap-3 z-10 select-none shrink-0"
    >
      {/* Simulation Command Center */}
      <div className="flex items-center gap-2 sm:gap-4 min-w-0">
        {/* Mobile hamburger */}
        <button 
          onClick={onMenuToggle}
          className="p-2 rounded-lg border border-[#192239] text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors md:hidden shrink-0"
        >
          <Menu className="h-5 w-5" />
        </button>
        <div className="hidden sm:flex items-center gap-2">
          <span className="flex h-2 w-2 relative">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
          </span>
          <span className="text-[10px] font-mono tracking-widest text-[#566D97] uppercase">
            SIMULATION CONSOLE:
          </span>
        </div>
        
        {/* State switches */}
        <div className="flex gap-1 sm:gap-1.5 p-0.5 sm:p-1 bg-[#0A101E] border border-[#16213D] rounded-lg">
          {stateInjectionMap.map((state) => {
            const isActive = currentState.id === state.id;
            return (
              <button
                key={state.id}
                onClick={() => onStateChange(state.id)}
                className={`py-1 px-1.5 sm:px-2.5 rounded-md font-mono text-[9px] sm:text-[10px] grid place-items-center transition-all duration-300 border font-semibold whitespace-nowrap ${
                  isActive 
                    ? 'bg-slate-100 border-white text-slate-950 font-bold shadow-[0_0_12px_rgba(255,255,255,0.15)] scale-[1.03]' 
                    : `${state.style} uppercase`
                }`}
              >
                {state.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Diagnostics / Clock */}
      <div className="hidden sm:flex items-center gap-3 lg:gap-6 divide-x divide-[#1C2C4E]">
        {/* Core Latencies */}
        <div className="hidden lg:flex items-center gap-4 text-[10px] font-mono text-[#5A7199]">
          <div className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
            <Cpu className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>RAM: <strong className="text-[#8FB0DD]">{systemLatencies.ram}%</strong></span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
            <Wifi className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>LATENCY: <strong className="text-[#8FB0DD]">{systemLatencies.ping}ms</strong></span>
          </div>
          <div className="flex items-center gap-1.5 hover:text-cyan-400 transition-colors">
            <Activity className="h-3.5 w-3.5 stroke-[1.5]" />
            <span>COHERENCE: <strong className="text-[#8FB0DD]">{currentState.stabilityIndex}%</strong></span>
          </div>
        </div>

        {/* Neural Clock */}
        <div className="pl-0 lg:pl-6 flex items-center gap-2 text-slate-300 font-mono text-xs">
          <Clock className="h-3.5 w-3.5 text-cyan-400/80 animate-[spin_8s_linear_infinite]" />
          <span className="tracking-widest pr-1 font-semibold">{timeStr}</span>
          <span className="py-0.5 px-1 bg-[#131D33] border border-[#213256] text-[9px] rounded text-[#5D76A5]">
            UTC
          </span>
        </div>
      </div>
    </header>
  );
}
