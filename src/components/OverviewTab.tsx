/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  ShieldCheck, 
  Heart, 
  Activity, 
  Zap, 
  Cpu, 
  Terminal, 
  AlertTriangle, 
  Gauge, 
  RefreshCw,
  Share2
} from 'lucide-react';
import { EmotionalStateConfig } from '../types';
import { SYSTEM_LOGS } from '../data';

interface OverviewTabProps {
  currentState: EmotionalStateConfig;
  onStateChange: (state: any) => void;
  systemLatencies: any;
}

export default function OverviewTab({ currentState, onStateChange, systemLatencies }: OverviewTabProps) {
  const [logs, setLogs] = useState(SYSTEM_LOGS);
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncProgress, setSyncProgress] = useState(100);

  // Colors based on state
  const stateColorMap: Record<string, { ring: string; text: string; bg: string; fill: string; accent: string }> = {
    CALM: { 
      ring: 'shadow-[0_0_20px_rgba(16,185,129,0.3)] border-emerald-500/30', 
      text: 'text-emerald-400',
      bg: 'bg-emerald-500/5',
      fill: 'bg-emerald-500',
      accent: 'emerald'
    },
    NEUTRAL: { 
      ring: 'shadow-[0_0_20px_rgba(6,182,212,0.3)] border-cyan-500/30', 
      text: 'text-cyan-400', 
      bg: 'bg-cyan-500/5',
      fill: 'bg-cyan-500',
      accent: 'cyan'
    },
    STRESSED: { 
      ring: 'shadow-[0_0_20px_rgba(245,158,11,0.3)] border-amber-500/30', 
      text: 'text-amber-400',
      bg: 'bg-amber-500/5',
      fill: 'bg-amber-500',
      accent: 'amber'
    },
    OVERLOADED: { 
      ring: 'shadow-[0_0_25px_rgba(244,63,94,0.4)] border-rose-500/40 animate-pulse', 
      text: 'text-rose-400',
      bg: 'bg-rose-500/5',
      fill: 'bg-rose-500',
      accent: 'rose'
    }
  };

  const currentTheme = stateColorMap[currentState.id];

  // Simulated biometrics syncing action
  const handleSyncBiometrics = () => {
    setIsSyncing(true);
    setSyncProgress(0);
    
    // Add info to neural logs
    const now = new Date();
    const timeStr = now.toTimeString().split(' ')[0];
    const newLog = { 
      time: timeStr, 
      type: 'SYS_INFO', 
      message: `System alignment initiated in ${currentState.name.toUpperCase()} mode` 
    };
    setLogs(prev => [newLog, ...prev.slice(0, 5)]);

    const interval = setInterval(() => {
      setSyncProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setIsSyncing(false);
          // Complete alignment logs
          const doneLog = {
            time: new Date().toTimeString().split(' ')[0],
            type: 'SYS_OK',
            message: `Neural bio-telemetry synchronized. Stability: ${currentState.stabilityIndex}%`
          };
          setLogs(prev => [doneLog, ...prev]);
          return 100;
        }
        return p + 10;
      });
    }, 150);
  };

  return (
    <div id="overview-tab" className="grid grid-cols-12 gap-4 lg:gap-6 p-1 max-w-7xl mx-auto">
      
      {/* LEFT COLUMN: System Meters & Hardware Scanners */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
        
        {/* State Monitor panel */}
        <div className={`p-6 rounded-2xl bg-[#0C1222]/80 backdrop-blur-md border ${currentTheme.ring} transition-all duration-500 relative overflow-hidden`}>
          {/* Diagnostic background grid */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />
          <div className="absolute right-0 top-0 w-24 h-24 rounded-full bg-gradient-to-br from-transparent to-white/5 blur-2xl pointer-events-none" />
          
          <span className="text-[10px] font-mono tracking-widest text-[#597199] block mb-2">
            AMYGDALA SYSTEM TELEMETRY
          </span>
          <div className="flex items-baseline justify-between">
            <h2 className={`font-sans font-extrabold text-3xl tracking-tight uppercase ${currentTheme.text}`}>
              {currentState.name}
            </h2>
            <span className="font-mono text-[9px] tracking-widest text-[#597199]">
              CORE FREQ: {currentState.brainwaveFrequency}
            </span>
          </div>
          
          <div className="mt-4 p-3 rounded-xl border border-[#16223F] bg-[#0E1527] flex items-center gap-3">
            <div className={`w-2.5 h-2.5 rounded-full ${currentTheme.fill} ${currentState.id === 'OVERLOADED' ? 'animate-ping' : ''}`} />
            <p className="text-xs font-mono text-[#8CA5CB]">
              {currentState.statusText}
            </p>
          </div>
        </div>

        {/* Neural Activity panel */}
        <div className="p-6 rounded-2xl bg-[#0C1222]/80 backdrop-blur-md border border-[#141E34] transition-all duration-300 relative overflow-hidden">
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#597199] block mb-1">
                NEURAL RHYTHM SCANNER
              </span>
              <h3 className="font-sans font-semibold text-lg text-slate-100">
                {currentState.brainwaves}
              </h3>
            </div>
            <Activity className={`h-5 w-5 ${currentTheme.text} animate-pulse`} />
          </div>

          {/* Glowing Equalizer bars */}
          <div className="h-20 flex items-end gap-1.5 w-full bg-[#080B13]/80 rounded-xl border border-[#151E31]/80 px-4 py-2 mt-4 relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#22d3ee]/25 to-transparent animate-[shimmer_2s_infinite]" />
            {[...Array(14)].map((_, i) => {
              // Simulated variable height calculations
              const delay = i * 0.1;
              const intensityMultiplier = 
                currentState.id === 'CALM' ? 30 :
                currentState.id === 'NEUTRAL' ? 50 :
                currentState.id === 'STRESSED' ? 80 : 100;
              const baseHeight = ((Math.sin(i * 0.6) + 1.2) / 2.2) * intensityMultiplier;
              const randomDuration = 1 + Math.random() * 1.5;
              
              return (
                <div 
                  key={i} 
                  className={`w-full rounded-sm transition-all duration-500 ${currentTheme.fill}`}
                  style={{
                    height: `${Math.max(10, baseHeight)}%`,
                    opacity: `${0.4 + (i % 3) * 0.2}`,
                    animation: `pulseHeight ${randomDuration}s ease-in-out infinite alternate ${delay}s`
                  }}
                />
              );
            })}
          </div>
        </div>

        {/* Biometrics Double Meter Panel */}
        <div className="grid grid-cols-2 gap-4">
          {/* Heart Rate Display */}
          <div className="p-4 rounded-xl bg-[#0C1222]/80 backdrop-blur-md border border-[#141E34] transition-all duration-300 relative">
            <Heart className="h-4 w-4 text-rose-500 absolute top-4 right-4 animate-[heartbeat_1.2s_infinite]" />
            <span className="text-[10px] font-mono tracking-widest text-[#597199] block mb-1">
              HEART RATE
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-sans font-bold text-2xl text-slate-200">
                {currentState.heartRate}
              </span>
              <span className="text-[10px] font-mono text-[#546D93]">
                BPM
              </span>
            </div>
            {/* HR wave simulation path */}
            <div className="h-6 mt-2 overflow-hidden opacity-30 select-none">
              <svg viewBox="0 0 100 20" className="w-full h-full stroke-cyan-400 stroke-2 fill-none">
                <path d="M 0 10 L 20 10 L 25 2 L 30 18 L 35 10 L 55 10 L 60 2 L 65 18 L 70 10 L 100 10" />
              </svg>
            </div>
          </div>

          {/* Cortisol Display */}
          <div className="p-4 rounded-xl bg-[#0C1222]/80 backdrop-blur-md border border-[#141E34] transition-all duration-300 relative">
            <Zap className="h-4 w-4 text-amber-500 absolute top-4 right-4" />
            <span className="text-[10px] font-mono tracking-widest text-[#597199] block mb-1">
              CORTISOL INDEX
            </span>
            <div className="flex items-baseline gap-1.5">
              <span className="font-sans font-bold text-2xl text-slate-200">
                {currentState.cortisol}
              </span>
              <span className="text-[10px] font-mono text-[#546D93]">
                nmol/L
              </span>
            </div>
            {/* Cortisol wave simulation path */}
            <div className="h-6 mt-2 overflow-hidden opacity-30 select-none">
              <svg viewBox="0 0 100 20" className="w-full h-full stroke-purple-400 stroke-2 fill-none">
                <path d="M 0 16 C 25 15, 25 4, 50 8 C 75 12, 75 16, 100 12" />
              </svg>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: CORE STABILITY MATRIX */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
        
        {/* Master stability canvas card */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#0C1222]/80 backdrop-blur-md border border-[#141E34] flex-1 flex flex-col justify-between relative min-h-[360px] lg:min-h-[480px]">
          
          {/* Header row */}
          <div className="flex items-center justify-between mb-4">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#597199] block mb-1">
                STABILITY ENGINE MATRIX
              </span>
              <h3 className="font-sans font-semibold text-lg text-slate-200">
                Lymbio System Integration
              </h3>
            </div>
            <div className="flex items-center gap-2">
              <span className="py-0.5 px-2 bg-[#091523] border border-[#112643] text-cyan-400 rounded-md font-mono text-[10px]">
                CALIBRATION: {currentState.stabilityIndex}%
              </span>
              <span className="py-0.5 px-2 bg-[#2D0D19]/40 border border-rose-500/20 text-rose-400 rounded-md font-mono text-[10px] flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-ping" />
                LIVE FEED
              </span>
            </div>
          </div>

          {/* Big Holographic Core Radar Sphere */}
          <div className="flex-1 flex items-center justify-center py-6 relative">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(16,24,48,0.45)_0%,_transparent_75%)]" />
            
            <div className="relative w-64 h-64 flex items-center justify-center">
              
              {/* Core rotating outer orb rings */}
              <div 
                className="absolute inset-0 rounded-full border border-dashed border-[#1B2947] animate-[spin_55s_linear_infinite]" 
                style={{ borderWidth: '1px' }}
              />
              <div 
                className={`absolute inset-4 rounded-full border border-dotted transition-colors duration-500 animate-[spin_35s_linear_infinite_reverse] ${
                  currentState.id === 'OVERLOADED' ? 'border-rose-500/20' : 'border-cyan-500/20'
                }`}
              />
              <div 
                className="absolute inset-10 rounded-full border border-dashed border-[#24355B]/40 animate-[spin_20s_linear_infinite]" 
              />
              
              {/* Scanning visual sweep */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-t from-transparent via-cyan-500/5 to-transparent origin-center animate-[spin_4s_linear_infinite]" />

              {/* Central Nucleus Node */}
              <div className="relative z-10 w-28 h-28 rounded-full bg-[#080D1D] border border-[#224479] flex flex-col items-center justify-center shadow-[inset_0_2px_12px_rgba(34,211,238,0.1),0_0_25px_rgba(34,211,238,0.15)] transition-all duration-500">
                {/* Simulated Glow backing of the node */}
                <div 
                  className="absolute inset-0 rounded-full opacity-30 blur-md scale-110 transition-colors duration-500" 
                  style={{ backgroundColor: currentState.hexColor }}
                />
                
                {/* Core Icon symbol */}
                <span className={`text-[10px] font-mono font-semibold uppercase ${currentTheme.text}`}>
                  {currentState.id === 'CALM' ? 'SYNCED' : currentState.id === 'NEUTRAL' ? 'NOMINAL' : 'ALERT'}
                </span>
                
                <h4 className="font-sans font-extrabold text-2xl text-slate-100 tracking-tight mt-1">
                  {currentState.id === 'OVERLOADED' ? 'CRIT' : `${currentState.stabilityIndex}%`}
                </h4>
                
                <p className="text-[8px] font-mono text-[#5C749B]/80 mt-1 uppercase tracking-widest text-center px-2 truncate w-full">
                  {currentState.brainwaveFrequency}
                </p>
              </div>

              {/* Floating Sub Nodes overlay */}
              <div className="absolute left-[-20px] top-[40px] p-2 bg-[#0C1222]/90 border border-[#172547] rounded-lg shadow-xl text-left scale-90 select-none backdrop-blur-sm hidden sm:block">
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#5C739A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Node Alpha: Optimized</span>
                </div>
              </div>

              <div className="absolute right-[-24px] bottom-[30px] p-2 bg-[#0C1222]/90 border border-[#172547] rounded-lg shadow-xl text-left scale-90 select-none backdrop-blur-sm hidden sm:block">
                <div className="flex items-center gap-1.5 text-[9px] font-mono text-[#5C739A]">
                  <span className={`w-1.5 h-1.5 rounded-full ${currentState.id === 'OVERLOADED' ? 'bg-rose-400 animate-ping' : 'bg-cyan-400'}`} />
                  <span>Node Beta: {currentState.id === 'OVERLOADED' ? 'Align Failure' : 'Coherent'}</span>
                </div>
              </div>

            </div>
          </div>

          {/* Action Row */}
          <div className="border-t border-[#131D33] pt-4 mt-2 flex flex-wrap gap-4 items-center justify-between">
            <div className="flex items-center gap-4 text-xs font-mono text-[#506890]">
              <div className="flex items-center gap-1.5">
                <div className="h-2 w-12 bg-[#121A2D] rounded-full overflow-hidden border border-[#1E2941]">
                  <div className={`h-full transition-all duration-500 ${currentState.id === 'OVERLOADED' ? 'bg-rose-500 w-11/12' : 'bg-emerald-500 w-1/4'}`} />
                </div>
                <span>Friction Factor</span>
              </div>
            </div>

            {/* Simulated Action buttons */}
            <div className="flex items-center gap-2.5">
              <button
                onClick={handleSyncBiometrics}
                disabled={isSyncing}
                className={`py-2 px-4 rounded-xl font-mono text-xs font-semibold flex items-center gap-2 transition-all duration-300 border ${
                  isSyncing 
                    ? 'bg-[#121B31] border-[#22335A] text-slate-400 cursor-not-allowed'
                    : 'bg-transparent border-[#243763] hover:border-cyan-500/40 text-cyan-300 hover:text-white hover:shadow-[0_0_12px_rgba(6,182,212,0.15)] cursor-pointer'
                }`}
              >
                <RefreshCw className={`h-3.5 w-3.5 ${isSyncing ? 'animate-spin' : ''}`} />
                <span>{isSyncing ? 'Synchronizing...' : 'Sync Biometrics'}</span>
              </button>
            </div>
          </div>

        </div>

        {/* Real-time event log outputs */}
        <div className="p-4 rounded-xl bg-[#090D18] border border-[#141E34] text-xs font-mono relative">
          <div className="absolute right-4 top-4 flex items-center gap-1.5 text-[10px] text-[#425983]">
            <Terminal className="h-3.5 w-3.5" />
            <span>CONSOLE STREAM</span>
          </div>
          <h4 className="text-[10px] font-bold tracking-widest text-[#56709E] mb-2 uppercase">
            REALTIME SYSTEM EVENT LOGS
          </h4>
          
          <div className="space-y-1.5 max-h-24 overflow-y-auto pr-2 flex flex-col-reverse justify-end">
            {logs.map((log, index) => {
              const badgeColors = 
                log.type === 'WARN' ? 'text-amber-400 bg-amber-500/10' :
                log.type === 'SYS_OK' ? 'text-emerald-400 bg-emerald-500/10' : 'text-cyan-400 bg-cyan-500/10';
              return (
                <div key={index} className="flex items-start gap-2.5 leading-relaxed py-0.5 hover:bg-slate-900/40 rounded transition-colors">
                  <span className="text-[#3A4B6B] shrink-0 font-light select-none">[{log.time}]</span>
                  <span className={`px-1.5 py-0.5 rounded text-[9px] font-semibold tracking-wider shrink-0 select-none ${badgeColors}`}>
                    {log.type}
                  </span>
                  <span className="text-slate-300 flex-1 break-all">{log.message}</span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

    </div>
  );
}
