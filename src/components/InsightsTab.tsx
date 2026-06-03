/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  Brain, 
  Cpu, 
  Users, 
  Moon, 
  ChevronRight, 
  ShieldAlert, 
  AlertOctagon, 
  AlertCircle, 
  CheckCircle2, 
  Play, 
  AlertTriangle,
  Activity,
  Award
} from 'lucide-react';
import { STRESS_TRIGGERS } from '../data';
import { StressTrigger } from '../types';

export default function InsightsTab() {
  const [selectedTrigger, setSelectedTrigger] = useState<StressTrigger>(STRESS_TRIGGERS[0]);
  const [isCompounding, setIsCompounding] = useState(false);

  // Icon mapping helper
  const renderIcon = (name: string, sizeClass = "h-5 w-5") => {
    switch (name) {
      case 'Cpu': return <Cpu className={sizeClass} />;
      case 'Users': return <Users className={sizeClass} />;
      case 'Moon': return <Moon className={sizeClass} />;
      default: return <Brain className={sizeClass} />;
    }
  };

  // Severity color indicator
  const getSeverityBadge = (sev: string) => {
    switch (sev) {
      case 'HIGH': return 'border-rose-500/30 text-rose-400 bg-rose-500/10 shadow-[0_0_8px_rgba(244,63,94,0.1)]';
      case 'MEDIUM': return 'border-amber-500/30 text-amber-400 bg-amber-500/10';
      default: return 'border-emerald-500/30 text-emerald-400 bg-emerald-500/10';
    }
  };

  return (
    <div id="insights-tab" className="grid grid-cols-12 gap-4 lg:gap-6 p-1 max-w-7xl mx-auto">
      
      {/* LEFT COLUMN: Stress Trigger Selector Grid */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-5">
        <div>
          <span className="text-[10px] font-mono tracking-widest text-[#597199] block mb-1">
            CRITICAL VECTOR DIAGNOSTICS
          </span>
          <h3 className="font-sans font-semibold text-lg text-slate-100">
            Identified Stress Vectors
          </h3>
          <p className="text-xs text-[#526B93] leading-relaxed mt-1">
            These active processes cause emotional CPU increases and degrade stability. Click a vector to start analytical disassembly.
          </p>
        </div>

        {/* List of triggers */}
        <div id="trigger-grid" className="space-y-3.5">
          {STRESS_TRIGGERS.map((trigger) => {
            const isSelected = selectedTrigger.id === trigger.id;
            return (
              <button
                key={trigger.id}
                onClick={() => setSelectedTrigger(trigger)}
                className={`w-full text-left p-4 rounded-xl transition-all duration-300 border relative group cursor-pointer ${
                  isSelected 
                    ? 'bg-gradient-to-r from-[#121B31] to-[#0A1021] border-cyan-500/40 shadow-[0_0_15px_rgba(6,182,212,0.1)]' 
                    : 'bg-[#0E1424]/60 border-[#141C31] hover:border-cyan-500/20 hover:bg-[#12192d]/40'
                }`}
              >
                {/* Active side indicators */}
                {isSelected && (
                  <span className="absolute left-0 top-3 bottom-3 w-1 bg-cyan-400 rounded-r shadow-[0_0_8px_#22d3ee]" />
                )}

                <div className="flex items-center justify-between">
                  {/* Left row summary */}
                  <div className="flex items-center gap-3.5">
                    <div className={`p-2.5 rounded-lg border transition-all ${
                      isSelected 
                        ? 'text-cyan-400 bg-cyan-950/40 border-cyan-500/30' 
                        : 'text-[#4E5E7A] bg-[#0A101C] border-[#18233C] group-hover:text-cyan-300'
                    }`}>
                      {renderIcon(trigger.iconName)}
                    </div>
                    <div>
                      <h4 className="font-sans font-semibold text-sm text-slate-200">
                        {trigger.title}
                      </h4>
                      <p className="text-[10px] font-mono text-[#58719E] mt-0.5">
                        {trigger.cpuCost}
                      </p>
                    </div>
                  </div>

                  {/* Severity tag */}
                  <div className="flex items-center gap-2">
                    <span className={`text-[9px] font-mono py-0.5 px-2 border rounded-full ${getSeverityBadge(trigger.severity)}`}>
                      {trigger.severity}
                    </span>
                    <ChevronRight className={`h-4 w-4 transition-transform duration-300 ${isSelected ? 'translate-x-0.5 text-cyan-400' : 'text-slate-600 group-hover:text-slate-400'}`} />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Compounding toggle widget */}
        <div className="p-4 rounded-xl border border-[#1E2941] bg-[#0A0F1D] text-xs">
          <div className="flex items-center justify-between mb-2">
            <span className="font-sans font-medium text-slate-200 flex items-center gap-1.5">
              <ShieldAlert className="h-4 w-4 text-cyan-400" />
              <span>Simulated Aggregated Risks</span>
            </span>
            <button 
              onClick={() => setIsCompounding(!isCompounding)}
              className={`w-9 h-5 rounded-full p-0.5 transition-colors duration-300 flex items-center ${isCompounding ? 'bg-cyan-500' : 'bg-slate-800'}`}
            >
              <div className={`w-4 h-4 rounded-full bg-white transition-transform duration-300 ${isCompounding ? 'translate-x-4' : 'translate-x-0'}`} />
            </button>
          </div>
          <p className="text-[#516B95] leading-relaxed">
            {isCompounding 
              ? "All stressors aggregated. baseline stability index constrained by additional -15%. Autonomic systems alerted." 
              : "Toggle compound risks to simulate aggregate workload, rest, and fatigue friction vectors."}
          </p>
        </div>

      </div>

      {/* RIGHT COLUMN: AI Diagnostic Engine Analysis Panel */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
        
        {/* Main analytical container */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#0C1222]/80 backdrop-blur-md border border-[#141E34] relative overflow-hidden flex-1 flex flex-col justify-between min-h-[380px] lg:min-h-[460px]">
          {/* Cybernetic details at borders */}
          <div className="absolute right-0 top-0 w-24 h-24 rounded-full bg-gradient-to-br from-cyan-400/5 to-transparent blur-2xl pointer-events-none" />
          
          <div>
            {/* Terminal Title block */}
            <div className="flex items-center justify-between border-b border-[#141D32] pb-4 mb-4">
              <div className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-purple-400 animate-pulse" />
                <h3 className="font-sans font-semibold text-base text-slate-200">
                  Simulated Cognitive Explanations
                </h3>
              </div>
              <span className="font-mono text-[9px] tracking-widest text-[#415984]">
                CALIBRATED TELEMETRY ID: [TG-{selectedTrigger.id.toUpperCase()}]
              </span>
            </div>

            {/* Focus information card */}
            <div className="space-y-4">
              <div>
                <span className="text-[10px] font-mono text-[#57709A] block mb-1">SYSTEM CLASSIFICATION</span>
                <div className="flex items-center gap-3">
                  <h4 className="font-sans font-bold text-xl text-slate-100">
                    {selectedTrigger.title}
                  </h4>
                  <span className={`text-[10px] font-mono py-0.5 px-2 border rounded-full ${getSeverityBadge(selectedTrigger.severity)}`}>
                    {selectedTrigger.severity} SEVERITY STRESSOR
                  </span>
                </div>
                <p className="text-[#88A2CB] text-xs leading-relaxed mt-2 italic border-l-2 border-cyan-500/40 pl-3">
                  "{selectedTrigger.description}"
                </p>
              </div>

              {/* Grid with diagnostics */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-1">
                {/* Root Cause Card */}
                <div className="p-4 rounded-xl border border-[#16223C] bg-[#0E1527] relative">
                  <div className="absolute top-4 right-4 text-amber-500/60">
                    <AlertTriangle className="h-4 w-4" />
                  </div>
                  <span className="text-[9px] font-mono text-[#5F78A5] tracking-widest block mb-1">
                    ROOT CAUSE ANALYSIS
                  </span>
                  <p className="text-slate-300 text-xs leading-relaxed font-sans mt-1">
                    {selectedTrigger.rootCause}
                  </p>
                </div>

                {/* AI Diagnostic Output */}
                <div className="p-4 rounded-xl border border-[#172445] bg-[#0F1932] relative overflow-hidden">
                  <div className="absolute -right-2 -bottom-2 opacity-10 text-cyan-400">
                    <Activity className="h-20 w-20" />
                  </div>
                  <span className="text-[9px] font-mono text-cyan-400 tracking-widest block mb-1">
                    COGNITIVE CORE DIAGNOSIS
                  </span>
                  <p className="text-[#89A0CC] text-xs leading-relaxed font-mono mt-1">
                    {selectedTrigger.aiDiagnostic}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Action recommendation section */}
          <div className="pt-6 border-t border-[#131D33] mt-6 flex flex-col md:flex-row gap-5 justify-between items-start md:items-center bg-[#070C18]/40 p-4 rounded-xl border border-[#152038]">
            <div className="flex-1">
              <span className="text-[9px] font-mono text-emerald-400 tracking-wider font-semibold block mb-1 flex items-center gap-1">
                <CheckCircle2 className="h-3.5 w-3.5" />
                <span>RECOMMENDED SYSTEM INTERVENTION</span>
              </span>
              <p className="text-xs text-slate-300 leading-relaxed font-sans">
                {selectedTrigger.recommendation}
              </p>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
