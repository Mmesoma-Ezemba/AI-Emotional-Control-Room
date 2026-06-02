/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { 
  LayoutDashboard, 
  TrendingUp, 
  BrainCircuit, 
  RefreshCw, 
  ClipboardList, 
  Activity, 
  Terminal 
} from 'lucide-react';
import { TabId, EmotionalStateId, EmotionalStateConfig } from '../types';

interface SidebarProps {
  currentTab: TabId;
  setCurrentTab: (tab: TabId) => void;
  currentState: EmotionalStateConfig;
  resetRunCount: number;
  isOpen: boolean;
  onClose: () => void;
}

export default function Sidebar({ currentTab, setCurrentTab, currentState, resetRunCount, isOpen, onClose }: SidebarProps) {
  const menuItems = [
    { id: 'overview' as TabId, label: 'Overview', icon: LayoutDashboard, desc: 'Emotional CPU & Sensors' },
    { id: 'timeline' as TabId, label: 'Timeline', icon: TrendingUp, desc: 'Temporal Wave Drift' },
    { id: 'insights' as TabId, label: 'Insights', icon: BrainCircuit, desc: 'Simulated AI Diagnostics' },
    { id: 'reset-mind' as TabId, label: 'Reset Mind', icon: RefreshCw, desc: 'De-escalation Module', highlight: true },
    { id: 'report' as TabId, label: 'Summary Report', icon: ClipboardList, desc: 'Diagnostic Summary' },
  ];

  // Map state to color codes
  const stateColorMap: Record<EmotionalStateId, string> = {
    CALM: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    NEUTRAL: 'text-cyan-400 bg-cyan-500/10 border-cyan-500/20',
    STRESSED: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    OVERLOADED: 'text-rose-400 bg-rose-500/15 border-rose-500/30 animate-pulse',
  };

  return (
    <>
    {/* Mobile backdrop overlay */}
    {isOpen && (
      <div 
        className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        onClick={onClose}
      />
    )}
    <aside 
      id="sidebar" 
      className={`bg-[#080B13]/95 border-r border-[#192239] flex flex-col justify-between p-5 pb-4 lg:p-6 select-none overflow-y-auto transition-transform duration-300 ease-in-out fixed inset-y-0 left-0 z-50 w-72 ${isOpen ? 'translate-x-0' : '-translate-x-full'} md:relative md:translate-x-0 md:shrink-0 md:z-10`}
    >
      {/* Top Brand Logo */}
      <div className="space-y-3 lg:space-y-4 shrink-0">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute -inset-1 rounded-lg bg-cyan-500/20 blur opacity-75 animate-pulse"></div>
            <div className="relative p-2 bg-[#0E1527] border border-cyan-500/30 rounded-lg text-cyan-400">
              <Activity className="h-5 w-5 lg:h-6 lg:w-6 stroke-[2]" />
            </div>
          </div>
          <div>
            <h1 className="font-sans font-bold tracking-wider text-base lg:text-xl bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-cyan-300">
              NEURAL OS
            </h1>
            <p className="text-[9px] lg:text-[10px] font-mono tracking-widest text-[#4E6188] uppercase">
              Emotional Core v2.04
            </p>
          </div>
        </div>

        {/* Global Connection Frame */}
        <div className="p-2.5 rounded-lg border border-[#16223F] bg-[#0C1222] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className={`w-2 h-2 rounded-full ${currentState.id === 'OVERLOADED' ? 'bg-rose-500 animate-ping' : 'bg-emerald-500 shadow-[0_0_8px_#10b981]'}`} />
            <span className="text-xs font-mono text-[#7B8FA9]">AI Regulation Sync</span>
          </div>
          <span className="text-[10px] font-mono py-0.5 px-1.5 bg-[#14203D] rounded border border-[#1C2C55] text-cyan-400">
            {resetRunCount > 0 ? `SYNCED ×${resetRunCount}` : 'ACTIVE'}
          </span>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 my-4 lg:my-6 space-y-1.5 lg:space-y-2">
        {menuItems.map((item) => {
          const IconComponent = item.icon;
          const isActive = currentTab === item.id;
          return (
            <button
              key={item.id}
              id={`nav-${item.id}`}
              onClick={() => { setCurrentTab(item.id); onClose(); }}
              className={`w-full text-left flex items-center gap-3 px-3.5 py-2.5 lg:px-4 lg:py-3 rounded-xl transition-all duration-300 group relative ${
                isActive 
                  ? 'bg-gradient-to-r from-[#111933] to-[#0A1021] border border-cyan-500/30 text-white shadow-[inset_0_1px_1px_rgba(255,255,255,0.05),0_0_15px_rgba(6,182,212,0.15)] pointer-events-none'
                  : 'text-[#6D84AB] hover:text-white hover:bg-[#11182c]/40 border border-transparent'
              }`}
            >
              {/* Highlight bar for active */}
              {isActive && (
                <span className="absolute left-0 top-3 bottom-3 w-1 bg-cyan-400 rounded-r shadow-[0_0_8px_#22d3ee]" />
              )}
              
              <div className={`p-1.5 rounded-lg transition-colors ${
                isActive 
                  ? 'text-cyan-400 bg-cyan-950/40 border border-cyan-500/20' 
                  : 'text-[#4F5E7B] group-hover:text-cyan-300 group-hover:bg-[#141B33]/60'
              }`}>
                <IconComponent className="h-4.5 w-4.5 lg:h-5 lg:w-5" />
              </div>

              <div className="flex-1 min-w-0">
                <p className="font-sans font-medium text-xs lg:text-sm leading-none flex items-center justify-between">
                  <span>{item.label}</span>
                  {item.highlight && currentState.id === 'OVERLOADED' && (
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                    </span>
                  )}
                </p>
                <p className="text-[9px] lg:text-[10px] font-mono text-[#4A5D7C] tracking-wide mt-0.5 group-hover:text-[#677FAD] transition-colors truncate">
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Operator profile at the bottom */}
      <div className="border-t border-[#121A2E] pt-3 lg:pt-4 flex items-center gap-3 shrink-0">
        <div id="operator-hologram" className="relative group cursor-pointer shrink-0">
          <div className="absolute -inset-0.5 rounded-lg bg-gradient-to-tr from-cyan-500 to-violet-500 opacity-60 blur group-hover:opacity-100 transition-opacity"></div>
          <div className="relative w-10 h-10 lg:w-11 lg:h-11 bg-[#091021] border border-cyan-500/40 rounded-lg flex items-center justify-center overflow-hidden">
            {/* Holographic scanner active line */}
            <div className="absolute top-0 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent animate-[bounce_2.5s_infinite] z-20 shadow-[0_0_6px_#22d3ee]" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-cyan-950/40 to-transparent z-10" />
            <Terminal className="h-4.5 w-4.5 lg:h-5 lg:w-5 text-cyan-400 z-10 relative stroke-[1.5]" />
          </div>
        </div>
        
        <div className="flex-1 min-w-0">
          <p className="text-[10px] lg:text-xs font-mono font-semibold text-slate-200 truncate uppercase tracking-widest leading-none">
            OPERATOR 01
          </p>
          <div className="flex items-center gap-1.5 mt-1">
            <span className={`inline-block py-0.5 px-2 text-[8px] font-mono border rounded-full capitalize ${stateColorMap[currentState.id]}`}>
              State: {currentState.name}
            </span>
          </div>
        </div>
      </div>
    </aside>
    </>
  );
}
