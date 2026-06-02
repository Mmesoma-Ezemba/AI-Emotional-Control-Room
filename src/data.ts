/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { EmotionalStateConfig, TimelineEvent, StressTrigger } from './types';

export const EMOTIONAL_STATES: Record<string, EmotionalStateConfig> = {
  CALM: {
    id: 'CALM',
    name: 'Calm',
    statusText: 'OPTIMAL REGULATION',
    color: 'emerald',
    hexColor: '#10b981',
    glowColor: 'shadow-[0_0_20px_rgba(16,185,129,0.3)] border-emerald-500/30 text-emerald-400',
    cpuUsage: 14,
    cognitiveLoad: 20,
    stressLevel: 12,
    heartRate: 62,
    cortisol: 8,
    brainwaves: 'Theta / Alpha Sync',
    brainwaveFrequency: '7.8 - 10.5 Hz',
    stabilityIndex: 98.4,
    systemStatus: 'Optimal. Parasympathetic system dominates. Mind is open, resting/creative state active.',
    vectorGlow: 'rgba(16, 185, 129, 0.15)'
  },
  NEUTRAL: {
    id: 'NEUTRAL',
    name: 'Stable',
    statusText: 'NOMINAL OPERATION',
    color: 'cyan',
    hexColor: '#06b6d4',
    glowColor: 'shadow-[0_0_20px_rgba(6,182,212,0.3)] border-cyan-500/30 text-cyan-400',
    cpuUsage: 35,
    cognitiveLoad: 45,
    stressLevel: 30,
    heartRate: 72,
    cortisol: 12,
    brainwaves: 'Low Beta Focused',
    brainwaveFrequency: '12 - 15 Hz',
    stabilityIndex: 88.5,
    systemStatus: 'Nominal. Analytical processing operational. Executive control active and balanced.',
    vectorGlow: 'rgba(6, 182, 212, 0.15)'
  },
  STRESSED: {
    id: 'STRESSED',
    name: 'Stressed',
    statusText: 'HIGH COMPENSATORY EFFORT',
    color: 'amber',
    hexColor: '#f59e0b',
    glowColor: 'shadow-[0_0_20px_rgba(245,158,11,0.3)] border-amber-500/30 text-amber-400',
    cpuUsage: 68,
    cognitiveLoad: 75,
    stressLevel: 65,
    heartRate: 94,
    cortisol: 22,
    brainwaves: 'High Beta Active',
    brainwaveFrequency: '18 - 25 Hz',
    stabilityIndex: 58.2,
    systemStatus: 'Alert. Sympathetic nervous activation detected. Heart rate variability indicating threat vigilance.',
    vectorGlow: 'rgba(245, 158, 11, 0.15)'
  },
  OVERLOADED: {
    id: 'OVERLOADED',
    name: 'Overloaded',
    statusText: 'CRITICAL STATE - RESET ADVISED',
    color: 'rose',
    hexColor: '#f43f5e',
    glowColor: 'shadow-[0_0_20px_rgba(244,63,94,0.3)] border-rose-500/40 text-rose-400 animate-pulse',
    cpuUsage: 94,
    cognitiveLoad: 92,
    stressLevel: 88,
    heartRate: 114,
    cortisol: 38,
    brainwaves: 'Gamma High Frequency',
    brainwaveFrequency: '30 - 45 Hz',
    stabilityIndex: 24.1,
    systemStatus: 'Critical. Emotional buffer overflow. Decreased prefrontal cortex coordination. Synaptic fatigue detected.',
    vectorGlow: 'rgba(244, 63, 94, 0.15)'
  }
};

export const TIMELINE_DATA: TimelineEvent[] = [
  {
    time: '09:00',
    state: 'CALM',
    heartRate: 60,
    stressLevel: 10,
    event: 'Morning Buffer Complete',
    aiAnnotation: 'Cognitive systems initialized at peak efficiency after high-quality sleep buffer.',
    severity: 'low'
  },
  {
    time: '10:30',
    state: 'NEUTRAL',
    heartRate: 74,
    stressLevel: 32,
    event: 'Daily Standup Sync',
    aiAnnotation: 'Minor attention load increase as executive tasks are queued. System balanced.',
    severity: 'low'
  },
  {
    time: '11:45',
    state: 'STRESSED',
    heartRate: 98,
    stressLevel: 68,
    event: 'Urgent Outage Report',
    aiAnnotation: 'Sudden spike in high beta activity. Flight-or-fight response activated due to server blockages.',
    severity: 'medium'
  },
  {
    time: '13:00',
    state: 'NEUTRAL',
    heartRate: 78,
    stressLevel: 38,
    event: 'Midday Nutrients Refuel',
    aiAnnotation: 'Vagal tone increases after steady digestion cycle. Cognitive load dropped by 40%.',
    severity: 'low'
  },
  {
    time: '14:30',
    state: 'STRESSED',
    heartRate: 92,
    stressLevel: 62,
    event: 'Code Review Debate',
    aiAnnotation: 'Emotional CPU tracking indicates high defensiveness and social friction over architecture choices.',
    severity: 'medium'
  },
  {
    time: '16:00',
    state: 'OVERLOADED',
    heartRate: 118,
    stressLevel: 92,
    event: 'Demo Presentation Prep',
    aiAnnotation: 'Prefrontal amygdala hijack confirmed. Critical depletion of working memory slots. Immediate recovery sequence suggested.',
    severity: 'high'
  },
  {
    time: '17:30',
    state: 'CALM',
    heartRate: 64,
    stressLevel: 15,
    event: 'Mind Reset Sequence Run',
    aiAnnotation: 'Full cinematic de-escalation completed. Neural synchronization restored. Vagal brake active.',
    severity: 'low'
  }
];

export const STRESS_TRIGGERS: StressTrigger[] = [
  {
    id: 'workload',
    title: 'Workload & Deadlines',
    iconName: 'Cpu',
    cpuCost: '+32% CPU Load',
    severity: 'HIGH',
    description: 'A mounting backlog of high-context tasks with tight visual deadlines.',
    rootCause: 'Cognitive context-switching between 4 different active branches without compilation pauses.',
    aiDiagnostic: 'Executive processing has exceeded the recommended threshold. Amygdala is overriding systemic logic.',
    recommendation: 'Run an instant batch-compilation of priority items. Dequeue minor tasks for 90 minutes. Initiate custom breathing interval.'
  },
  {
    id: 'social',
    title: 'Interpersonal Friction',
    iconName: 'Users',
    cpuCost: '+24% Amygdala Cost',
    severity: 'MEDIUM',
    description: 'Friction points in slack conversations or defensive architecture debates.',
    rootCause: 'Status-seeking and alignment disagreements causing neural alert buffers to remain open.',
    aiDiagnostic: 'Cortisol spike of +12 nmol/L detected immediately after message ingestion. Heart rate coherence degraded.',
    recommendation: 'Disable communication channels (Silent Mode) for a 30-minute cooling cycle. Practice vocal toning or structured somatic release.'
  },
  {
    id: 'sleep',
    title: 'Rest Deficit',
    iconName: 'Moon',
    cpuCost: '+45% Baseline Stress',
    severity: 'HIGH',
    description: 'Reduced delta-wave sleep cycles leaving the synaptic cleaning buffer incomplete.',
    rootCause: 'High level of evening blue light exposure preventing proper pineal gland telemetry.',
    aiDiagnostic: 'Basal heart rate is 8 BPM higher than monthly average. Emotional regulation reserves depleted by 55%.',
    recommendation: 'Decrease target cognitive load limits index by 30%. Increase hydration intervals. Enable high contrast eye-safe lighting.'
  }
];

export const SYSTEM_LOGS = [
  { time: '13:35:10', type: 'SYS_INFO', message: 'Vagal brake tracking initialized' },
  { time: '13:36:42', type: 'SYS_OK', message: 'Prefrontal cortex synchrony: OPTIMAL' },
  { time: '13:38:15', type: 'WARN', message: 'Transient beta-wave surge in L-hemisphere' },
  { time: '13:39:50', type: 'SYS_INFO', message: 'Cortisol level threshold adjusted (+5%)' },
  { time: '13:40:12', type: 'WARN', message: 'Sympathetic nerve firing patterns accelerating' }
];
