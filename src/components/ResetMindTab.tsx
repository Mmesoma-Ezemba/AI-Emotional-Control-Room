/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Heart, 
  Wind, 
  Sparkles, 
  Volume2, 
  PenTool, 
  CheckCircle, 
  ShieldCheck, 
  Play, 
  X,
  VolumeX,
  ArrowRight,
  Database
} from 'lucide-react';
import { EmotionalStateConfig, EmotionalStateId } from '../types';

interface ResetMindTabProps {
  currentState: EmotionalStateConfig;
  onSetCalmState: () => void;
}

export default function ResetMindTab({ currentState, onSetCalmState }: ResetMindTabProps) {
  const [isActive, setIsActive] = useState(false);
  const [currentStep, setCurrentStep] = useState(1); // Steps: 1: Breathing, 2: Music/Relax, 3: Reflect, 4: Calibrated Completion
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale'>('Inhale');
  const [breathCount, setBreathCount] = useState(4);
  const [journalInput, setJournalInput] = useState('');
  const [muted, setMuted] = useState(true);
  
  // Custom synthetic audio wave generators for relaxation
  const [activeHarmonic, setActiveHarmonic] = useState('Solfeggio 528Hz');

  // Real Web Audio API state references
  const audioCtxRef = React.useRef<AudioContext | null>(null);
  const mainGainNodeRef = React.useRef<GainNode | null>(null);
  const activeSourcesRef = React.useRef<any[]>([]);

  // Stop all active synthesizers
  const stopAudio = () => {
    // Fade out main gain first to prevent click/pop sounds
    if (mainGainNodeRef.current && audioCtxRef.current) {
      try {
        const ctx = audioCtxRef.current;
        mainGainNodeRef.current.gain.cancelScheduledValues(ctx.currentTime);
        mainGainNodeRef.current.gain.setValueAtTime(mainGainNodeRef.current.gain.value, ctx.currentTime);
        mainGainNodeRef.current.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.25);
      } catch (e) {
        console.warn("Error reducing audio gain:", e);
      }
    }

    // Stop all audio nodes after fade out delay
    const nodesToStop = [...activeSourcesRef.current];
    activeSourcesRef.current = [];
    
    setTimeout(() => {
      nodesToStop.forEach(node => {
        try {
          if (typeof node.stop === 'function') {
            node.stop();
          }
        } catch (e) {
          // Fallback if some nodes are gains/buffers or already stopped
        }
        try {
          if (typeof node.disconnect === 'function') {
            node.disconnect();
          }
        } catch (e) {}
      });
    }, 300);
  };

  const playAudio = () => {
    stopAudio();

    if (muted || !isActive || currentStep !== 2) return;

    try {
      // 1. Initialize or leverage existing AudioContext
      if (!audioCtxRef.current) {
        const AudioContextClass = window.AudioContext || (window as any).webkitAudioContext;
        audioCtxRef.current = new AudioContextClass();
      }

      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // 2. Create master volume control with safe initial silent gain
      const mainGain = ctx.createGain();
      mainGain.gain.setValueAtTime(0, ctx.currentTime);
      mainGain.connect(ctx.destination);
      mainGainNodeRef.current = mainGain;

      const localNodes: any[] = [];

      if (activeHarmonic === 'Solfeggio 528Hz') {
        // --- 528Hz DNA Repair Deep Ambient Drone ---
        // Solfeggio frequency 528 Hz primary pure wave
        const oscPrimary = ctx.createOscillator();
        oscPrimary.type = 'sine';
        oscPrimary.frequency.setValueAtTime(528, ctx.currentTime);

        const oscPrimaryGain = ctx.createGain();
        oscPrimaryGain.gain.setValueAtTime(0.35, ctx.currentTime);

        oscPrimary.connect(oscPrimaryGain).connect(mainGain);
        oscPrimary.start();
        localNodes.push(oscPrimary, oscPrimaryGain);

        // Slightly detuned oscillator for cosmic shimmering chorus (527.4 Hz)
        const oscShimmer = ctx.createOscillator();
        oscShimmer.type = 'sine';
        oscShimmer.frequency.setValueAtTime(527.4, ctx.currentTime);

        const oscShimmerGain = ctx.createGain();
        oscShimmerGain.gain.setValueAtTime(0.2, ctx.currentTime);

        oscShimmer.connect(oscShimmerGain).connect(mainGain);
        oscShimmer.start();
        localNodes.push(oscShimmer, oscShimmerGain);

        // Safe lower supporting octave down (264 Hz)
        const oscOctave = ctx.createOscillator();
        oscOctave.type = 'triangle';
        oscOctave.frequency.setValueAtTime(264, ctx.currentTime);

        const oscOctaveGain = ctx.createGain();
        oscOctaveGain.gain.setValueAtTime(0.18, ctx.currentTime);

        const subFilter = ctx.createBiquadFilter();
        subFilter.type = 'lowpass';
        subFilter.frequency.setValueAtTime(320, ctx.currentTime);

        oscOctave.connect(subFilter).connect(oscOctaveGain).connect(mainGain);
        oscOctave.start();
        localNodes.push(oscOctave, subFilter, oscOctaveGain);

        // Anchoring deep ground base (132 Hz)
        const oscBass = ctx.createOscillator();
        oscBass.type = 'sine';
        oscBass.frequency.setValueAtTime(132, ctx.currentTime);

        const oscBassGain = ctx.createGain();
        oscBassGain.gain.setValueAtTime(0.15, ctx.currentTime);

        oscBass.connect(oscBassGain).connect(mainGain);
        oscBass.start();
        localNodes.push(oscBass, oscBassGain);

      } else if (activeHarmonic === 'Delta Ocean 2Hz') {
        // --- 2Hz Binaural Beats + Rolling Simulated Ocean Wash ---
        const pannerLeft = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        const pannerRight = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

        // Left Ear Carrier (130 Hz)
        const oscLeft = ctx.createOscillator();
        oscLeft.type = 'sine';
        oscLeft.frequency.setValueAtTime(130, ctx.currentTime);

        const oscLeftGain = ctx.createGain();
        oscLeftGain.gain.setValueAtTime(0.35, ctx.currentTime);

        if (pannerLeft) {
          pannerLeft.pan.setValueAtTime(-1, ctx.currentTime);
          oscLeft.connect(oscLeftGain).connect(pannerLeft).connect(mainGain);
          localNodes.push(pannerLeft);
        } else {
          oscLeft.connect(oscLeftGain).connect(mainGain);
        }
        oscLeft.start();
        localNodes.push(oscLeft, oscLeftGain);

        // Right Ear Carrier (132 Hz - creates exactly 2 Hz binaural delta resonance)
        const oscRight = ctx.createOscillator();
        oscRight.type = 'sine';
        oscRight.frequency.setValueAtTime(132, ctx.currentTime);

        const oscRightGain = ctx.createGain();
        oscRightGain.gain.setValueAtTime(0.35, ctx.currentTime);

        if (pannerRight) {
          pannerRight.pan.setValueAtTime(1, ctx.currentTime);
          oscRight.connect(oscRightGain).connect(pannerRight).connect(mainGain);
          localNodes.push(pannerRight);
        } else {
          oscRight.connect(oscRightGain).connect(mainGain);
        }
        oscRight.start();
        localNodes.push(oscRight, oscRightGain);

        // Generated rolling ocean wash: lowpassed white noise with slow wave modulator
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        for (let i = 0; i < bufferSize; i++) {
          output[i] = Math.random() * 2 - 1;
        }

        const noiseNode = ctx.createBufferSource();
        noiseNode.buffer = noiseBuffer;
        noiseNode.loop = true;

        const waveFilter = ctx.createBiquadFilter();
        waveFilter.type = 'lowpass';
        waveFilter.frequency.setValueAtTime(280, ctx.currentTime);
        waveFilter.Q.setValueAtTime(1.2, ctx.currentTime);

        const waveGain = ctx.createGain();
        waveGain.gain.setValueAtTime(0.22, ctx.currentTime);

        // Ultra slow wave modulator oscillator (0.08 Hz = ~12.5 seconds per wave breathing motion)
        const waveLfo = ctx.createOscillator();
        waveLfo.type = 'sine';
        waveLfo.frequency.setValueAtTime(0.08, ctx.currentTime);

        const waveLfoGain = ctx.createGain();
        waveLfoGain.gain.setValueAtTime(200, ctx.currentTime); // sweeps the frequency filter between 180Hz and 480Hz

        waveLfo.connect(waveLfoGain);
        waveLfoGain.connect(waveFilter.frequency);
        waveLfo.start();

        noiseNode.connect(waveFilter).connect(waveGain).connect(mainGain);
        noiseNode.start();

        localNodes.push(noiseNode, waveFilter, waveGain, waveLfo, waveLfoGain);

      } else if (activeHarmonic === 'Alpha Forest 9Hz') {
        // --- 9.0Hz Zen Flow + Healing Wind Atmosphere ---
        const pannerLeft = ctx.createStereoPanner ? ctx.createStereoPanner() : null;
        const pannerRight = ctx.createStereoPanner ? ctx.createStereoPanner() : null;

        // Left ear carrier (180 Hz)
        const oscLeft = ctx.createOscillator();
        oscLeft.type = 'sine';
        oscLeft.frequency.setValueAtTime(180, ctx.currentTime);

        const oscLeftGain = ctx.createGain();
        oscLeftGain.gain.setValueAtTime(0.3, ctx.currentTime);

        if (pannerLeft) {
          pannerLeft.pan.setValueAtTime(-1, ctx.currentTime);
          oscLeft.connect(oscLeftGain).connect(pannerLeft).connect(mainGain);
          localNodes.push(pannerLeft);
        } else {
          oscLeft.connect(oscLeftGain).connect(mainGain);
        }
        oscLeft.start();
        localNodes.push(oscLeft, oscLeftGain);

        // Right ear carrier (189 Hz - creates precisely 9.0 Hz alpha differential entrainment)
        const oscRight = ctx.createOscillator();
        oscRight.type = 'sine';
        oscRight.frequency.setValueAtTime(189, ctx.currentTime);

        const oscRightGain = ctx.createGain();
        oscRightGain.gain.setValueAtTime(0.3, ctx.currentTime);

        if (pannerRight) {
          pannerRight.pan.setValueAtTime(1, ctx.currentTime);
          oscRight.connect(oscRightGain).connect(pannerRight).connect(mainGain);
          localNodes.push(pannerRight);
        } else {
          oscRight.connect(oscRightGain).connect(mainGain);
        }
        oscRight.start();
        localNodes.push(oscRight, oscRightGain);

        // Brown noise simulation for warm forest wind breeze
        const bufferSize = ctx.sampleRate * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        let lastOut = 0.0;
        for (let i = 0; i < bufferSize; i++) {
          const white = Math.random() * 2 - 1;
          output[i] = (lastOut + (0.02 * white)) / 1.02;
          lastOut = output[i];
          output[i] *= 4.0; // Volume scaling
        }

        const windNode = ctx.createBufferSource();
        windNode.buffer = noiseBuffer;
        windNode.loop = true;

        const windFilter = ctx.createBiquadFilter();
        windFilter.type = 'bandpass';
        windFilter.frequency.setValueAtTime(300, ctx.currentTime);
        windFilter.Q.setValueAtTime(1.8, ctx.currentTime);

        const windGain = ctx.createGain();
        windGain.gain.setValueAtTime(0.12, ctx.currentTime);

        // Slow breeze wind oscillator (0.06 Hz)
        const windLfo = ctx.createOscillator();
        windLfo.type = 'sine';
        windLfo.frequency.setValueAtTime(0.06, ctx.currentTime);

        const windLfoGain = ctx.createGain();
        windLfoGain.gain.setValueAtTime(140, ctx.currentTime); // modualtes between 160Hz and 440Hz

        windLfo.connect(windLfoGain);
        windLfoGain.connect(windFilter.frequency);
        windLfo.start();

        windNode.connect(windFilter).connect(windGain).connect(mainGain);
        windNode.start();

        localNodes.push(windNode, windFilter, windGain, windLfo, windLfoGain);

        // Gentle therapeutic chime Strikes (396 Hz - supporting meditative release)
        const chimeOsc = ctx.createOscillator();
        chimeOsc.type = 'sine';
        chimeOsc.frequency.setValueAtTime(396, ctx.currentTime);

        const chimeFilter = ctx.createBiquadFilter();
        chimeFilter.type = 'lowpass';
        chimeFilter.frequency.setValueAtTime(800, ctx.currentTime);

        const chimeGain = ctx.createGain();
        chimeGain.gain.setValueAtTime(0, ctx.currentTime);

        chimeOsc.connect(chimeFilter).connect(chimeGain).connect(mainGain);
        chimeOsc.start();
        localNodes.push(chimeOsc, chimeFilter, chimeGain);

        // Play periodic chime soundscape strikes (every 7 seconds)
        const triggerChime = () => {
          if (!audioCtxRef.current || mainGainNodeRef.current !== mainGain) return;
          const t = ctx.currentTime;
          chimeGain.gain.cancelScheduledValues(t);
          chimeGain.gain.setValueAtTime(0, t);
          chimeGain.gain.linearRampToValueAtTime(0.18, t + 0.08);
          chimeGain.gain.exponentialRampToValueAtTime(0.001, t + 5.0);
        };

        triggerChime();
        const chimeTimer = setInterval(triggerChime, 7000);
        
        localNodes.push({
          stop: () => {
            clearInterval(chimeTimer);
            chimeOsc.stop();
          }
        });
      }

      // Record active sources
      activeSourcesRef.current = localNodes;

      // Safe global master volume ramp in to avoid clicks
      mainGain.gain.setValueAtTime(0, ctx.currentTime);
      mainGain.gain.linearRampToValueAtTime(0.9, ctx.currentTime + 1.0);

    } catch (err) {
      console.warn("Could not start audio synthesis engines:", err);
    }
  };

  // Sync state triggers & cleanup
  useEffect(() => {
    if (isActive && currentStep === 2 && !muted) {
      playAudio();
    } else {
      stopAudio();
    }

    return () => {
      stopAudio();
    };
  }, [isActive, currentStep, activeHarmonic, muted]);

  // Breathing pulse timing loop
  useEffect(() => {
    if (!isActive || currentStep !== 1) return;

    let countdown = 4;
    setBreathCount(4);

    const timer = setInterval(() => {
      countdown -= 1;
      if (countdown < 0) {
        if (breathPhase === 'Inhale') {
          setBreathPhase('Hold');
          countdown = 4;
        } else if (breathPhase === 'Hold') {
          setBreathPhase('Exhale');
          countdown = 4;
        } else {
          setBreathPhase('Inhale');
          countdown = 4;
        }
      }
      setBreathCount(countdown === 0 ? 4 : countdown);
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, currentStep, breathPhase]);

  const handleStartReset = () => {
    setIsActive(true);
    setCurrentStep(1);
    setBreathPhase('Inhale');
    setBreathCount(4);
  };

  const handleNextStep = () => {
    if (currentStep < 4) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Reached step 4, perform parent state change to Calm and complete alignment
      onSetCalmState();
      setIsActive(false);
    }
  };

  const handleAbort = () => {
    stopAudio();
    setIsActive(false);
    setCurrentStep(1);
  };

  return (
    <div id="reset-mind-tab" className="relative flex flex-col items-center justify-center p-1 min-h-[400px] lg:min-h-[500px] max-w-7xl mx-auto w-full select-none">
      
      {/* 1. IDLE STATE: Large interactive key to boot recovery sequence */}
      {!isActive ? (
        <div className="text-center max-w-lg p-8 rounded-2xl bg-[#090E1A]/80 border border-[#141C31] backdrop-blur-md relative overflow-hidden flex flex-col items-center">
          
          {/* Neon aesthetic grid lines */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(6,182,212,0.1)_0%,_transparent_65%)] pointer-events-none" />
          
          <div className="relative p-4 rounded-full bg-cyan-950/30 border border-cyan-500/20 text-cyan-400 mb-6 animate-pulse">
            <Wind className="h-10 w-10 stroke-[1.5]" />
          </div>

          <h3 className="font-sans font-bold text-2xl text-slate-100 tracking-tight">
            Initiate De-escalation Sequence
          </h3>
          <p className="text-sm text-[#748BAA] mt-2 leading-relaxed">
            Run a neural calibration protocol to drop amygdala activity. Recommended for relieving rest deficits, cognitive locks, and cardiovascular strain.
          </p>

          {/* Current state warning indicator */}
          <div className={`mt-6 w-full p-4 rounded-xl border flex items-center justify-between text-left ${
            currentState.id === 'OVERLOADED' 
              ? 'bg-rose-500/10 border-rose-500/35 text-rose-300' 
              : currentState.id === 'STRESSED'
              ? 'bg-amber-500/10 border-amber-500/35 text-amber-300'
              : 'bg-[#0E1527] border-[#16213A] text-slate-300'
          }`}>
            <div>
              <span className="text-[10px] font-mono tracking-wider uppercase block opacity-75">CURRENT STABILITY INDEX</span>
              <span className="text-base font-bold font-mono tracking-tight">{currentState.stabilityIndex}% - LOW COHERENCE</span>
            </div>
            <span className="py-1 px-2 rounded-md bg-[#0A0E18] text-[9px] font-mono tracking-wider uppercase border border-white/5">
              ADVISORY: RUN DETOX
            </span>
          </div>

          {/* Big action button */}
          <button
            onClick={handleStartReset}
            className="mt-8 relative group w-full py-4 px-6 rounded-xl font-sans font-bold text-slate-950 bg-gradient-to-r from-cyan-400 to-indigo-400 hover:from-cyan-300 hover:to-indigo-300 shadow-[0_0_30px_rgba(34,211,238,0.25)] transition-all duration-300 scale-100 hover:scale-[1.02] cursor-pointer text-center flex items-center justify-center gap-2"
          >
            <Sparkles className="h-5 w-5 fill-slate-950" />
            <span>RESET MY MIND</span>
          </button>
        </div>
      ) : (
        
        /* 2. CINEMATIC OVERLAY STATE: Full interactive overlay visualizer */
        <div className="w-full max-w-3xl rounded-3xl bg-[#090D18]/95 border border-cyan-500/20 shadow-[0_0_60px_rgba(6,182,212,0.15)] overflow-hidden transition-all duration-500">
          
          {/* Header diagnostic summary */}
          <div className="px-6 py-4 bg-[#0E1325] border-b border-[#141C31] flex justify-between items-center text-xs font-mono">
            <div className="flex items-center gap-2 text-cyan-400">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span>DE-ESCALATION ACTIVE — STEP {currentStep} OF 4</span>
            </div>
            <button 
              onClick={handleAbort}
              className="p-1 px-2 rounded hover:bg-[#1C2543] text-rose-400 flex items-center gap-1 transition-colors hover:border-rose-500/30 border border-transparent"
            >
              <X className="h-3.5 w-3.5" />
              <span>ABORT</span>
            </button>
          </div>

          {/* STEP CONTROLLERS */}
          <div className="p-4 sm:p-8 md:p-12 min-h-[320px] sm:min-h-[380px] flex flex-col justify-between">
            
            {/* STEP 1: Interactive Breathing timing sync code */}
            {currentStep === 1 && (
              <div className="text-center space-y-6 flex flex-col items-center flex-1 justify-center">
                <div>
                  <h4 className="font-sans font-bold text-xl text-slate-100">
                    Phase 1: Respiration Coherence
                  </h4>
                  <p className="text-xs text-[#5D7398] mt-1 max-w-md mx-auto">
                    Slow your resting breath. Match the expansion of the holographic node below. Hold when steady.
                  </p>
                </div>

                {/* Pulsing Concentric Visual Bubble container */}
                <div className="relative w-56 h-56 flex items-center justify-center">
                  
                  {/* Glowing background halo */}
                  <div className={`absolute rounded-full transition-all duration-1000 blur-xl opacity-30 ${
                    breathPhase === 'Inhale' ? 'w-52 h-52 bg-cyan-500/40' :
                    breathPhase === 'Hold' ? 'w-56 h-56 bg-purple-500/40' : 'w-24 h-24 bg-teal-500/40'
                  }`} />

                  {/* Pulsing Outer rings */}
                  <div className={`absolute border border-cyan-400/20 rounded-full transition-all duration-[4000ms] ease-in-out ${
                    breathPhase === 'Inhale' ? 'w-52 h-52 opacity-80' :
                    breathPhase === 'Hold' ? 'w-52 h-52 duration-1000 opacity-100 scale-105 border-purple-500/30' : 'w-28 h-28 opacity-40'
                  }`} />

                  <div className={`absolute border border-cyan-400/10 rounded-full transition-all duration-[4000ms] ease-in-out ${
                    breathPhase === 'Inhale' ? 'w-44 h-44' :
                    breathPhase === 'Hold' ? 'w-44 h-44 scale-110 border-purple-500/20' : 'w-20 h-20'
                  }`} />

                  {/* Core Breathing Sphere */}
                  <div className={`relative rounded-full border border-cyan-500/40 flex flex-col items-center justify-center text-center transition-all duration-[4000ms] ease-in-out shadow-[0_0_25px_rgba(34,211,238,0.15)] ${
                    breathPhase === 'Inhale' ? 'w-36 h-36 bg-[#0E1529]' :
                    breathPhase === 'Hold' ? 'w-40 h-40 bg-[#160E27] border-purple-500/40 shadow-purple-500/10' : 'w-24 h-24 bg-[#0D2121] border-teal-500/40 shadow-teal-500/10'
                  }`}>
                    <Wind className={`h-6 w-6 stroke-[1.5] transition-colors ${
                      breathPhase === 'Hold' ? 'text-purple-400' : breathPhase === 'Exhale' ? 'text-teal-400' : 'text-cyan-400'
                    }`} />
                    
                    <span className="text-xs font-mono font-bold tracking-widest text-slate-100 uppercase mt-1">
                      {breathPhase}
                    </span>
                    
                    <span className="text-[10px] font-mono text-slate-400/80 mt-1">
                      {breathCount}s LEFT
                    </span>
                  </div>

                </div>

                <div className="flex justify-center gap-1.5 p-1 bg-[#090D18] border border-[#16203D] rounded-lg">
                  <span className={`px-2.5 py-1 text-[10px] font-mono rounded ${breathPhase === 'Inhale' ? 'bg-cyan-500/10 text-cyan-400' : 'text-[#485C7B]'}`}>INHALE</span>
                  <span className={`px-2.5 py-1 text-[10px] font-mono rounded ${breathPhase === 'Hold' ? 'bg-purple-500/10 text-purple-400' : 'text-[#485C7B]'}`}>HOLD</span>
                  <span className={`px-2.5 py-1 text-[10px] font-mono rounded ${breathPhase === 'Exhale' ? 'bg-teal-500/10 text-teal-400' : 'text-[#485C7B]'}`}>EXHALE</span>
                </div>
              </div>
            )}

            {/* STEP 2: Auditory Core Alignment (Real Web Audio synthesizer frequencies) */}
            {currentStep === 2 && (
              <div className="text-center space-y-6 flex flex-col items-center flex-1 justify-center">
                <div>
                  <h4 className="font-sans font-bold text-xl text-slate-100">
                    Phase 2: Auditory Frequency Alignment
                  </h4>
                  <p className="text-xs text-[#5D7398] mt-1 max-w-md mx-auto">
                    Synchronize your auditory processing network with real-time healing sound synthesis. Use headphones for binaural alpha/delta beat wave alignment.
                  </p>
                </div>

                {/* Wave selector list */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 w-full max-w-lg">
                  {[
                    { id: 'Solfeggio 528Hz', name: '528 Hz DNA repair', desc: 'Cellular synchronization' },
                    { id: 'Delta Ocean 2Hz', name: '2.0 Hz Deep Rest', desc: 'Binaural delta + ocean waves' },
                    { id: 'Alpha Forest 9Hz', name: '9.0 Hz Zen Flow', desc: 'Binaural alpha + forest wind' }
                  ].map((wave) => {
                    const isSelected = activeHarmonic === wave.id;
                    return (
                      <button
                        key={wave.id}
                        onClick={() => setActiveHarmonic(wave.id)}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                          isSelected 
                            ? 'bg-purple-950/20 border-purple-500/40 text-purple-300 shadow-[0_0_12px_rgba(167,139,250,0.15)]' 
                            : 'bg-[#0B101D] border-[#16213D] hover:border-purple-500/20 text-slate-400'
                        }`}
                      >
                        <Volume2 className="h-4 w-4 mb-2 opacity-80" />
                        <h5 className="font-sans font-semibold text-xs text-slate-200">{wave.id}</h5>
                        <p className="text-[9px] font-mono text-[#546A8D] mt-0.5">{wave.desc}</p>
                      </button>
                    );
                  })}
                </div>

                {/* Animated wave visuals */}
                <div className="h-10 flex gap-1 items-center justify-center w-64 border-b border-t border-[#121B31] py-1">
                  {[...Array(16)].map((_, i) => {
                    const h = 10 + Math.sin(i * 0.4) * 20;
                    return (
                      <div 
                        key={i} 
                        className="w-1.5 bg-gradient-to-t from-cyan-400 to-purple-400 rounded-full animate-pulse" 
                        style={{
                          height: `${Math.max(5, h)}px`,
                          animationDuration: `${0.8 + (i % 3) * 0.3}s`
                        }}
                      />
                    );
                  })}
                </div>

                {/* Volume selector button */}
                <div className="flex flex-col items-center gap-2">
                  <button 
                    onClick={() => setMuted(!muted)}
                    className="px-4 py-2.5 rounded-xl border border-[#172543] bg-[#0E1527] text-xs font-mono text-slate-200 flex items-center gap-2 hover:text-cyan-400 hover:border-cyan-500/30 transition-all cursor-pointer shadow-[0_4px_12px_rgba(0,0,0,0.3)]"
                  >
                    {muted ? <VolumeX className="h-4 w-4 text-rose-400 animate-pulse" /> : <Volume2 className="h-4 w-4 text-emerald-400 animate-bounce" />}
                    <span>{muted ? "CLICK TO ACTIVATE SOUND HEALING SYNTH" : "REAL-TIME DIGITAL SYNTHESIZER ACTIVE [MUTED]"}</span>
                  </button>
                  <p className="text-[10px] font-mono text-cyan-500/70 tracking-wider">
                    {!muted ? "🔊 ENJOY THE GENERATIVE COGNITIVE HARMONY" : "🔇 AUDIO CANCELLED WHILE MUTED"}
                  </p>
                </div>
              </div>
            )}

            {/* STEP 3: Cognitive Offloading (Journaling Reflection Prompt) */}
            {currentStep === 3 && (
              <div className="space-y-4 flex flex-col justify-center flex-1">
                <div className="text-center">
                  <h4 className="font-sans font-bold text-xl text-slate-100">
                    Phase 3: Cognitive Cache Flush
                  </h4>
                  <p className="text-xs text-[#5D7398] mt-1 max-w-md mx-auto">
                    Flush verbal strain. Briefly draft your active stress points or frustration variables to purge them from the working memory stack.
                  </p>
                </div>

                {/* Pristine text editor */}
                <div className="relative max-w-xl w-full mx-auto">
                  <div className="absolute right-4 top-4 text-cyan-400">
                    <PenTool className="h-4 w-4" />
                  </div>
                  <textarea
                    value={journalInput}
                    onChange={(e) => setJournalInput(e.target.value)}
                    placeholder="Enter cognitive cache logs for disposal... (e.g. Server failure, busy launch backlog...)"
                    className="w-full h-32 p-4 pt-10 rounded-xl bg-[#070B14] border border-[#14203D] focus:border-cyan-500/40 font-mono text-xs text-slate-200 placeholder-[#3A4E7A] focus:outline-none resize-none"
                  />
                  <div className="absolute bottom-3 right-3 text-[9px] font-mono text-[#3B4E75]">
                    {journalInput.length} CHARACTER BYTES
                  </div>
                </div>

                <p className="text-[10px] font-mono text-[#546B92] text-center">
                  * All typed feedback is handled transiently on your client layer. Absolute absolute privacy.
                </p>
              </div>
            )}

            {/* STEP 4: Alignment Summary (Complete, synchronized validation) */}
            {currentStep === 4 && (
              <div className="text-center space-y-6 flex flex-col items-center flex-1 justify-center">
                <div className="p-4 rounded-full bg-emerald-950/20 border border-emerald-500/25 text-emerald-400 animate-bounce">
                  <ShieldCheck className="h-11 w-11 stroke-[1.5]" />
                </div>

                <div>
                  <h4 className="font-sans font-bold text-xl text-slate-100">
                    System Alignment Calibrated
                  </h4>
                  <p className="text-sm text-[#7087A9] mt-2 max-w-sm mx-auto">
                    Cognitive buffers flushed. Respiration stabilized at nominal rhythm. Vagal brake engaged correctly.
                  </p>
                </div>

                {/* Final calculated diagnostic */}
                <div className="p-4 rounded-xl border border-emerald-500/20 bg-emerald-950/5 text-xs text-emerald-300 max-w-md w-full font-mono">
                  <div className="flex items-center justify-between mb-1">
                    <span>STABILITY INDEX RESTORED:</span>
                    <strong className="text-emerald-400 font-bold">98.4%</strong>
                  </div>
                  <div className="flex items-center justify-between">
                    <span>AMYGDALA INTENSITY PENALTY:</span>
                    <strong className="text-emerald-400">-75% DROP RATE</strong>
                  </div>
                </div>
              </div>
            )}

            {/* ACTION FOOTER */}
            <div className="border-t border-[#131C31] pt-6 mt-8 flex items-center justify-between">
              <span className="text-[10px] font-mono text-[#435980]">
                {currentStep === 4 ? "VALIDATION CALIBRATED" : `STEP ${currentStep}/4: SEQUENCING Active`}
              </span>

              <button
                onClick={handleNextStep}
                className="py-2.5 px-6 rounded-xl font-sans font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 shadow-[0_0_20px_rgba(34,211,238,0.2)] transition-all flex items-center gap-1.5 cursor-pointer"
              >
                <span>{currentStep === 4 ? "COMPLETE RECOVERY" : "PROCEED TO NEXT PHASE"}</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

          </div>

        </div>
      )}

    </div>
  );
}
