/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  FileCheck, 
  Sparkles, 
  Heart, 
  Activity, 
  Gauge, 
  Terminal, 
  Save, 
  BrainCircuit,
  ArrowRight,
  ShieldCheck,
  Award,
  Copy
} from 'lucide-react';
import { EmotionalStateConfig } from '../types';

interface ReportTabProps {
  currentState: EmotionalStateConfig;
  resetRunCount: number;
}

export default function ReportTab({ currentState, resetRunCount }: ReportTabProps) {
  const [downloadProgress, setDownloadProgress] = useState(0);
  const [isExporting, setIsExporting] = useState(false);
  const [showNotification, setShowNotification] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  // Math helper for circular meter
  const radius = 50;
  const stroke = 8;
  const normalizedRadius = radius - stroke * 2;
  const circumference = normalizedRadius * 2 * Math.PI;
  const score = currentState.stabilityIndex;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const handleExportMatrix = () => {
    setIsExporting(true);
    setDownloadProgress(0);
    const interval = setInterval(() => {
      setDownloadProgress(p => {
        if (p >= 100) {
          clearInterval(interval);
          setIsExporting(false);
          setShowNotification(true);
          setTimeout(() => setShowNotification(false), 4000);
          return 100;
        }
        return p + 20;
      });
    }, 150);
  };

  const handleCopyLog = () => {
    const diagnosticLog = {
      timestamp: new Date().toISOString(),
      limbioCoherenceIndex: currentState.stabilityIndex,
      regulationBehavior: currentState.name,
      currentStateId: currentState.id,
      colorHex: currentState.hexColor,
      cpuUsage: currentState.cpuUsage,
      resetCalibrationsRun: resetRunCount,
      diagnostics: {
        stressEncounters: "3 Spikes",
        recoveryEfficiency: "94% Coherent",
        currentDeescalate: currentState.id === 'CALM' ? 'COMPLETED' : 'PENDING'
      },
      auditStack: "OS-ST-REC",
      source: "AI Emotional Control Room"
    };

    navigator.clipboard.writeText(JSON.stringify(diagnosticLog, null, 2))
      .then(() => {
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      })
      .catch(err => {
        console.error('Failed to copy text: ', err);
      });
  };

  return (
    <div id="report-tab" className="grid grid-cols-12 gap-4 lg:gap-6 p-1 max-w-7xl mx-auto relative">
      
      {/* Toast Alert Notification for export */}
      {showNotification && (
        <div className="absolute top-0 right-4 p-4 rounded-xl border border-emerald-500/30 bg-[#0B1A12]/90 backdrop-blur-md text-emerald-400 text-xs font-mono flex items-center gap-2 shadow-[0_0_20px_rgba(16,185,129,0.2)] animate-[bounce_1s_infinite_1s] z-50">
          <ShieldCheck className="h-4 w-4 animate-bounce" />
          <span>NEURAL_AUDIT_LOG_2026.pdf EXPORTED TO COGNITIVE STORAGE!</span>
        </div>
      )}

      {/* LEFT COLUMN: Circular Gauge and core stats */}
      <div className="col-span-12 lg:col-span-5 flex flex-col gap-6">
        
        {/* Major Dial Card */}
        <div className="p-6 rounded-2xl bg-[#0C1222]/80 backdrop-blur-md border border-[#141E34] relative overflow-hidden flex flex-col items-center justify-center text-center">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(167,139,250,0.06)_0%,_transparent_60%)] pointer-events-none" />
          
          <span className="text-[10px] font-mono tracking-widest text-[#597199] block mb-2">
            STABILITY SEVERITY DIAL
          </span>
          <h4 className="font-sans font-bold text-lg text-slate-100 mb-6">
            Lymbio Coherence Index
          </h4>

          {/* Radial SVG Gauge */}
          <div className="relative w-40 h-40 flex items-center justify-center">
            <svg className="w-full h-full transform -rotate-90">
              {/* Outer static arc bg */}
              <circle
                stroke="#131C32"
                fill="transparent"
                strokeWidth={stroke}
                r={normalizedRadius}
                cx={radius + 30}
                cy={radius + 30}
              />
              {/* Inner active glow arc */}
              <circle
                stroke={currentState.hexColor}
                fill="transparent"
                strokeWidth={stroke}
                strokeDasharray={circumference + ' ' + circumference}
                style={{ strokeDashoffset }}
                strokeLinecap="round"
                r={normalizedRadius}
                cx={radius + 30}
                cy={radius + 30}
                className="transition-all duration-1000 ease-in-out drop-shadow-[0_0_8px_currentColor]"
              />
            </svg>
            
            {/* Direct digital visualizer inside */}
            <div className="absolute flex flex-col items-center">
              <span className="font-mono text-3xl font-extrabold text-white tracking-tighter">
                {currentState.stabilityIndex}%
              </span>
              <span className="text-[8px] font-mono tracking-wider text-[#5A739C] uppercase mt-1">
                SYSTEM STABLE
              </span>
            </div>
          </div>

          <p className="text-xs text-[#526D97] leading-relaxed max-w-sm mt-6">
            Stable coherence indicates synchrony between somatic pulse spikes and cerebral relaxation cycles. A score above 85% is optimal.
          </p>
        </div>

        {/* Quantifiable System Diagnostics Card */}
        <div className="p-6 rounded-2xl bg-[#0C1222]/80 border border-[#141E34] flex flex-col gap-4">
          <span className="text-[10px] font-mono tracking-widest text-[#597199] block">
            SESSION METRIC INDICES
          </span>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-3.5 bg-[#080D1A] rounded-xl border border-[#14203D]">
              <span className="text-[9px] font-mono text-[#546E98] block">STRESS ENCOUNTERS</span>
              <span className="font-sans font-bold text-xl text-slate-100 mt-1 block">3 Spikes</span>
            </div>
            
            <div className="p-3.5 bg-[#080D1A] rounded-xl border border-[#14203D]">
              <span className="text-[9px] font-mono text-[#546E98] block">RECOVERY EFFICIENCY</span>
              <span className="font-sans font-bold text-xl text-slate-100 mt-1 block">94% Coherent</span>
            </div>

            <div className="p-3.5 bg-[#080D1A] rounded-xl border border-[#14203D]">
              <span className="text-[9px] font-mono text-[#546E98] block">CALIBRATIONS RUN</span>
              <span className="font-sans font-bold text-xl text-[#cd65ff] mt-1 block font-mono">
                {resetRunCount} Reset{resetRunCount === 1 ? '' : 's'}
              </span>
            </div>

            <div className="p-3.5 bg-[#080D1A] rounded-xl border border-[#14203D]">
              <span className="text-[9px] font-mono text-[#546E98] block">CURRENT DE-ESCALATE</span>
              <span className="font-sans font-bold text-xl text-emerald-400 mt-1 block">
                {currentState.id === 'CALM' ? 'COMPLETED' : 'PENDING'}
              </span>
            </div>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: AI Summary narrative and physical export button */}
      <div className="col-span-12 lg:col-span-7 flex flex-col gap-6">
        
        {/* Core diagnostic scroll card */}
        <div className="p-4 sm:p-6 rounded-2xl bg-[#0C1222]/80 backdrop-blur-md border border-[#141E34] relative overflow-hidden flex-1 flex flex-col justify-between min-h-[380px] lg:min-h-[460px]">
          
          <div>
            <div className="flex items-center justify-between border-b border-[#141D32] pb-4 mb-5">
              <div className="flex items-center gap-2">
                <FileCheck className="h-5 w-5 text-cyan-400" />
                <h3 className="font-sans font-semibold text-base text-slate-200">
                  AI Cognitive Summary Report
                </h3>
              </div>
              <span className="font-mono text-[9px] tracking-widest text-[#415984]">
                ARCHIVE STACK: [OS-ST-REC]
              </span>
            </div>

            <div className="space-y-4 text-xs font-sans text-[#8CA6CB] leading-relaxed">
              <div className="p-4 rounded-xl bg-[#0F1629] border border-[#1D2B4A]">
                <span className="text-[10px] font-mono text-cyan-400 tracking-wider font-semibold block mb-1">
                  COGNITIVE PROFILE SYNOPSIS
                </span>
                <p className="text-slate-200 uppercase font-bold text-sm tracking-tight mb-2">
                  System regulation behavior is categorized as: {currentState.name}
                </p>
                <p className="text-slate-300 font-mono text-xs leading-relaxed italic border-l border-purple-500/40 pl-3">
                  "The patient's cognitive matrix demonstrates steady recovery profiles under sudden operational burdens. High-stress spikes (triggered primarily by workload branches) are handled through parasympathetic de-escalation cycles, resulting in nominal heartrate restoration of 62 BPM."
                </p>
              </div>

              <div>
                <span className="text-[10px] font-mono text-[#5C7498] uppercase block mb-1.5">RECOVERY INTERVENTIONS APPLIED:</span>
                <ul className="space-y-2 text-slate-300">
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold font-mono mt-0.5">•</span>
                    <span><strong>Respiration Synchronization:</strong> Controlled ventilation lowered cardiac stress coefficients by 40% globally.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold font-mono mt-0.5">•</span>
                    <span><strong>Auditory Alignment:</strong> Solfeggio carrier cycles synchronized alpha-wave indices, supporting logical reasoning buffers.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-cyan-400 font-bold font-mono mt-0.5">•</span>
                    <span><strong>Verbal Offloading:</strong> Client-side journaling purged high-context backlogs from the executive prefrontal cortex slots.</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Download Action row */}
          <div className="pt-6 border-t border-[#131D33] mt-6 flex flex-col sm:flex-row gap-4 justify-between items-center bg-[#070D19]/60 p-4 rounded-xl border border-[#141F36]">
            <div className="text-left">
              <span className="text-[9px] font-mono text-[#58709C] block">PHYSICAL AUDIT COPIES</span>
              <p className="text-xs text-slate-400 font-sans mt-0.5">
                Generate and sync a structured neural diagnostic record.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-center gap-3 w-full sm:w-auto">
              <button
                onClick={handleCopyLog}
                className={`w-full sm:w-auto py-2.5 px-5 rounded-xl font-sans font-semibold text-slate-200 bg-[#141F37] hover:bg-[#1E2E4E] border border-[#21355A] hover:border-[#2D4778] shadow-[0_0_15px_rgba(167,139,250,0.05)] flex items-center justify-center gap-2 transition-all cursor-pointer text-xs ${
                  copySuccess ? 'text-emerald-400 border-emerald-500/30 bg-emerald-500/5' : ''
                }`}
              >
                <Copy className={`h-4 w-4 ${copySuccess ? 'text-emerald-400' : 'text-slate-400'}`} />
                <span>{copySuccess ? 'DIAGNOSTIC LOG COPIED!' : 'COPY LOG TO CLIPBOARD'}</span>
              </button>

              <button
                onClick={handleExportMatrix}
                disabled={isExporting}
                className={`w-full sm:w-auto py-2.5 px-5 rounded-xl font-sans font-semibold text-slate-950 bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 shadow-[0_0_20px_rgba(16,185,129,0.15)] flex items-center justify-center gap-2 transition-all cursor-pointer text-xs ${
                  isExporting ? 'opacity-85 pointer-events-none' : ''
                }`}
              >
                <Save className="h-4 w-4" />
                <span>{isExporting ? `GENERATING... ${downloadProgress}%` : 'DOWNLOAD PHYSICAL ARCHIVE'}</span>
              </button>
            </div>
          </div>

        </div>

      </div>

    </div>
  );
}
