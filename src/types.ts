/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type EmotionalStateId = 'CALM' | 'NEUTRAL' | 'STRESSED' | 'OVERLOADED';

export interface EmotionalStateConfig {
  id: EmotionalStateId;
  name: string;
  statusText: string;
  color: string; // Tailwind color name (e.g., "emerald", "cyan", "amber", "red")
  hexColor: string; // Hex color for SVG/Canvas
  glowColor: string; // Tailwind glow utility class
  cpuUsage: number; // Emotional CPU%
  cognitiveLoad: number; // Cognitive Load%
  stressLevel: number; // Stress Level %
  heartRate: number; // BPM
  cortisol: number; // nmol/L
  brainwaves: string; // "Theta / Alpha", etc.
  brainwaveFrequency: string; // e.g., "8 - 12 Hz"
  stabilityIndex: number; // Stability percentage
  systemStatus: string; // System message
  vectorGlow: string; // Radial gradient colors/parameters
}

export type TabId = 'overview' | 'timeline' | 'insights' | 'reset-mind' | 'report';

export interface TimelineEvent {
  time: string;
  state: EmotionalStateId;
  heartRate: number;
  stressLevel: number;
  event: string;
  aiAnnotation: string;
  severity: 'low' | 'medium' | 'high';
}

export interface StressTrigger {
  id: string;
  title: string;
  iconName: string;
  cpuCost: string;
  severity: 'LOW' | 'MEDIUM' | 'HIGH';
  description: string;
  rootCause: string;
  aiDiagnostic: string;
  recommendation: string;
}
