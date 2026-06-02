/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { 
  TrendingUp, 
  Clock, 
  MapPin, 
  Activity, 
  CornerDownRight, 
  Brain, 
  Heart,
  HelpCircle,
  Sparkles
} from 'lucide-react';
import { TIMELINE_DATA, EMOTIONAL_STATES } from '../data';
import { TimelineEvent } from '../types';

export default function TimelineTab() {
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent>(TIMELINE_DATA[TIMELINE_DATA.length - 2]);
  
  // Proactive Trend Detection: Identify multiple high-stress spikes (stress level >= 60%) to notify the user
  const highStressSpikes = TIMELINE_DATA.filter(item => item.stressLevel >= 60);
  const hasStressTrend = highStressSpikes.length >= 3;

  // Custom SVG path drawing helper based on timeline coordinate metrics
  // Width: 600, Height: 150
  // Index coordinates: spacing 85px horizontally. Values mapped to range of 0 -> 100 on Y.
  const chartWidth = 640;
  const chartHeight = 160;
  const stepX = chartWidth / (TIMELINE_DATA.length - 1);
  const minVal = 0;
  const maxVal = 100;

  // Render SVG points (higher stress equals lower Y coordinate in SVG space)
  const points = TIMELINE_DATA.map((item, i) => {
    const x = i * stepX;
    const y = chartHeight - ((item.stressLevel - minVal) / (maxVal - minVal)) * chartHeight;
    return { x, y, item };
  });

  const linePath = points.map((p, i) => (i === 0 ? `M ${p.x} ${p.y}` : `L ${p.x} ${p.y}`)).join(' ');
  const areaPath = `${linePath} L ${points[points.length - 1].x} ${chartHeight} L ${points[0].x} ${chartHeight} Z`;

  // Severity styling maps
  const severityColors = {
    low: 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20',
    medium: 'text-amber-400 bg-amber-500/10 border-amber-500/20',
    high: 'text-rose-400 bg-rose-500/15 border-rose-500/30 animate-pulse',
  };

  return (
    <div id="timeline-tab" className="grid grid-cols-12 gap-4 lg:gap-6 p-1 max-w-7xl mx-auto">
      
      {/* LEFT COLUMN: Animated Temporal Wave Chart */}
      <div className="col-span-12 lg:col-span-8 flex flex-col gap-6">
        
        {/* Vector SVG Graph Card */}
        <div className="p-6 rounded-2xl bg-[#0C1222]/80 backdrop-blur-md border border-[#141E34] relative overflow-hidden">
          {/* Background matrix scan lines */}
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.01)_1px,transparent_1px)] bg-[size:100%_12px] opacity-20 pointer-events-none" />
          
          <div className="flex items-center justify-between mb-6">
            <div>
              <span className="text-[10px] font-mono tracking-widest text-[#597199] block mb-1">
                TEMPORAL COGNITIVE WAVE
              </span>
              <h3 className="font-sans font-semibold text-lg text-slate-100 flex flex-wrap items-center gap-2">
                <span>Diurnal Distress Waveform</span>
                <span className="py-0.5 px-2 bg-purple-500/10 text-purple-400 text-[9px] rounded-md border border-purple-500/20 font-mono font-normal">
                  24-Hour Trend
                </span>
                {hasStressTrend && (
                  <span className="py-0.5 px-2 bg-rose-500/10 text-rose-400 text-[9px] rounded-md border border-rose-500/30 font-mono font-semibold flex items-center gap-1.5 animate-pulse shadow-[0_0_10px_rgba(244,63,94,0.15)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-[ping_1.5s_infinite_ease-out]" />
                    PATTERN ALERT: MULTIPLE STRESS SPIKES DETECTED
                  </span>
                )}
              </h3>
            </div>
            <TrendingUp className="h-5 w-5 text-cyan-400" />
          </div>

          {hasStressTrend && (
            <div className="mb-6 p-4 bg-rose-950/20 border border-rose-500/20 rounded-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs animate-[fadeIn_0.5s_ease-out_1]">
              <div className="flex items-center gap-2.5 text-rose-200">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-rose-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-rose-500"></span>
                </span>
                <span className="font-mono text-[10px] uppercase font-bold tracking-wider leading-relaxed">
                  SYSTEMIC RISK DETECTED — 3 COGNITIVE OVERLOAD SPIKES TRACKED ({highStressSpikes.map(s => s.time).join(', ')})
                </span>
              </div>
              <span className="text-[10px] font-mono text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded border border-rose-500/20 whitespace-nowrap">
                PROACTIVE INTERVENTION RECOMMENDED
              </span>
            </div>
          )}

          {/* SVG Wave Plot Area */}
          <div className="relative mt-8 select-none">
            {/* Background grid lines */}
            <div className="absolute inset-0 flex flex-col justify-between pointer-events-none">
              <div className="border-t border-[#16213D] w-full text-[9px] font-mono text-[#445579] pt-1 flex justify-between pr-2">
                <span>100% Critical Alert</span>
                <span>Hypervigilant</span>
              </div>
              <div className="border-t border-[#131E37]/50 w-full text-[9px] font-mono text-[#415372] pt-1 flex justify-between pr-2">
                <span>50% Compromised</span>
                <span>Compensating</span>
              </div>
              <div className="border-t border-[#121B31] w-full text-[9px] font-mono text-[#3D4F6E] pt-1 flex justify-between pr-2">
                <span>0% Stability Calibrated</span>
                <span>Optimal Autonomic Tone</span>
              </div>
            </div>

            {/* SVG Plot Wrapper */}
            <div className="h-44 w-full mt-6 relative z-10">
              <svg className="w-full h-full overflow-visible" viewBox={`0 0 ${chartWidth} ${chartHeight}`} preserveAspectRatio="none">
                <defs>
                  {/* Gradual blue/amber wave color fill gradients */}
                  <linearGradient id="waveGlow" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#22d3ee" stopOpacity="0.25" />
                    <stop offset="60%" stopColor="#a78bfa" stopOpacity="0.08" />
                    <stop offset="100%" stopColor="#0B0F1A" stopOpacity="0.0" />
                  </linearGradient>
                  
                  <linearGradient id="waveBorder" x1="0" y1="0" x2="1" y2="0">
                    <stop offset="0%" stopColor="#5ff2ff" />
                    <stop offset="50%" stopColor="#a78bfa" />
                    <stop offset="100%" stopColor="#f43f5e" />
                  </linearGradient>
                </defs>

                {/* Base Area Curve fill */}
                <path d={areaPath} fill="url(#waveGlow)" />

                {/* Main Glowing Stroke line */}
                <path 
                  d={linePath} 
                  fill="none" 
                  stroke="url(#waveBorder)" 
                  strokeWidth="2.5" 
                  strokeLinecap="round" 
                  className="drop-shadow-[0_0_10px_rgba(34,211,238,0.4)]"
                />

                {/* Interactive coordinate nodes */}
                {points.map((p, index) => {
                  const isSelected = selectedEvent.time === p.item.time;
                  const itemState = EMOTIONAL_STATES[p.item.state];
                  
                  return (
                    <g 
                      key={index} 
                      className="cursor-pointer group"
                      onClick={() => setSelectedEvent(p.item)}
                    >
                      {/* Ring pulse */}
                      <circle 
                        cx={p.x} 
                        cy={p.y} 
                        r={isSelected ? '10' : '6'} 
                        fill={itemState.hexColor} 
                        className={`transition-all duration-300 ${isSelected ? 'opacity-35 animate-ping' : 'opacity-10 group-hover:opacity-20'}`}
                      />
                      
                      {/* Center dot anchor */}
                      <circle 
                        cx={p.x} 
                        cy={p.y} 
                        r="4" 
                        fill={itemState.hexColor} 
                        stroke="#0E1627" 
                        strokeWidth="1.5"
                        className="transition-all duration-300 group-hover:scale-125"
                      />
                    </g>
                  );
                })}
              </svg>
            </div>

            {/* X-Axis time markers */}
            <div className="flex justify-between px-1 mt-6 text-[10px] font-mono text-[#57729F] overflow-x-auto gap-1">
              {TIMELINE_DATA.map((item, i) => (
                <button 
                  key={i}
                  onClick={() => setSelectedEvent(item)}
                  className={`py-1 px-2.5 rounded transition-all duration-300 hover:text-cyan-400 ${
                    selectedEvent.time === item.time 
                      ? 'bg-cyan-500/10 border border-cyan-500/20 text-cyan-300 font-semibold shadow-[0_0_8px_rgba(6,182,212,0.1)]' 
                      : 'border border-transparent'
                  }`}
                >
                  <Clock className="h-3 w-3 inline mr-1 opacity-70" />
                  {item.time}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Informational Guidance bar */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="p-4 rounded-xl border border-[#141E34] bg-[#0C1222]/80 flex gap-3 text-xs">
            <Sparkles className="h-4 w-4 text-cyan-400 shrink-0 mt-0.5" />
            <p className="text-slate-400 leading-relaxed">
              <strong className="text-slate-200 block mb-0.5 font-sans font-medium">Temporal Scan Complete</strong>
              Our autonomous telemetry isolates neural spikes (such as meeting times) from baseline circadian rhythms.
            </p>
          </div>
          <div className="p-4 rounded-xl border border-[#141E34] bg-[#0C1222]/80 flex gap-3 text-xs">
            <Activity className="h-4 w-4 text-purple-400 shrink-0 mt-0.5" />
            <p className="text-slate-400 leading-relaxed">
              <strong className="text-slate-200 block mb-0.5 font-sans font-medium">Autonomic Phase Alignment</strong>
              Notice how the heart rate synchronizes directly with the reported stress spikes before a de-escalation module.
            </p>
          </div>
        </div>

      </div>

      {/* RIGHT COLUMN: AI Event Details Frame */}
      <div className="col-span-12 lg:col-span-4 flex flex-col gap-6">
        
        {/* Selected Event Details Module */}
        <div className="p-6 rounded-2xl bg-[#0C1222]/80 backdrop-blur-md border border-[#141E34] relative overflow-hidden flex-1 flex flex-col">
          {/* Accent light on top */}
          <div className="absolute top-0 inset-x-0 h-0.5 bg-gradient-to-r from-cyan-500 via-transparent to-pink-500 opacity-60" />
          
          <div className="mb-4">
            <span className="text-[10px] font-mono tracking-widest text-[#597199] block mb-1">
              DECISION LABS ANALYSIS
            </span>
            <div className="flex items-center gap-1.5 mt-2 py-1 px-2 bg-[#091523] border border-[#142944] rounded text-xs select-none w-fit">
              <Clock className="w-3.5 h-3.5 text-cyan-400" />
              <span className="font-mono text-cyan-300 font-semibold">{selectedEvent.time} UTC SCAN</span>
            </div>
          </div>

          <div className="space-y-4 my-auto">
            {/* Event Header */}
            <div>
              <p className="text-[10px] font-mono text-[#5C739D]">REPORTED ACTIVITY FLAG:</p>
              <h4 className="font-sans font-bold text-lg text-slate-200 mt-0.5 leading-snug">
                {selectedEvent.event}
              </h4>
            </div>

            {/* Metrics cards */}
            <div className="grid grid-cols-2 gap-3 pt-1">
              <div className="p-3 rounded-lg border border-[#16223D] bg-[#0E1527] text-xs">
                <span className="text-[#5D76A1] block font-mono">STRESS COEFFICIENT</span>
                <span className="font-sans font-bold text-lg text-slate-200">{selectedEvent.stressLevel}%</span>
              </div>
              <div className="p-3 rounded-lg border border-[#16223D] bg-[#0E1527] text-xs">
                <span className="text-[#5D76A1] block font-mono">HEART RATE</span>
                <span className="font-sans font-bold text-lg text-slate-200">{selectedEvent.heartRate} BPM</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[10px] font-mono text-[#5C739D] uppercase">AUTONOMIC PROFILE:</p>
              <div className="flex gap-2 items-center">
                <span className={`inline-block py-0.5 px-2 text-[10px] font-mono border rounded-full ${severityColors[selectedEvent.severity]}`}>
                  Severity: {selectedEvent.severity.toUpperCase()}
                </span>
                <span className="py-0.5 px-2 bg-[#121A2D] border border-[#1A2846] rounded-full text-[10px] font-mono text-[#9AB4DF]">
                  State: {EMOTIONAL_STATES[selectedEvent.state].name}
                </span>
              </div>
            </div>

            {/* AI Context Card Annotation */}
            <div className="p-4 rounded-xl border border-[#1d2d53] bg-[#0F182F] relative overflow-hidden transition-all duration-300">
              <div className="absolute right-0 top-0 p-1.5 bg-[#172545] rounded-bl text-cyan-400">
                <Brain className="h-3.5 w-3.5 stroke-[1.5] animate-[pulse_2s_infinite]" />
              </div>

              <div className="flex items-center gap-1 text-[11px] text-cyan-400 font-mono tracking-wider font-semibold mb-1.5">
                <span>SIMULATED AI COGNITIVE LOG</span>
              </div>
              
              <div className="flex items-start gap-1 py-1">
                <CornerDownRight className="h-4 w-4 text-cyan-500/70 shrink-0 mt-0.5" />
                <p className="text-slate-300 font-mono text-[11px] leading-relaxed italic">
                  "{selectedEvent.aiAnnotation}"
                </p>
              </div>
            </div>
          </div>

          <div className="border-t border-[#131D33] pt-4 mt-4">
            <p className="text-[10px] font-mono text-[#4C5F84] leading-relaxed">
              * Click any target node on the wave graph to view real-time AI diagnoses for that mental state.
            </p>
          </div>

        </div>

      </div>

    </div>
  );
}
