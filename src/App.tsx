/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { 
  Play, 
  HelpCircle, 
  CornerDownRight, 
  BrainCircuit, 
  Sparkles, 
  Heart, 
  Activity, 
  Bookmark,
  TrendingDown,
  RefreshCw,
  X 
} from 'lucide-react';

import { EmotionalStateId, EmotionalStateConfig, TabId } from './types';
import { EMOTIONAL_STATES } from './data';

import Sidebar from './components/Sidebar';
import Header from './components/Header';
import OverviewTab from './components/OverviewTab';
import TimelineTab from './components/TimelineTab';
import InsightsTab from './components/InsightsTab';
import ResetMindTab from './components/ResetMindTab';
import ReportTab from './components/ReportTab';

export default function App() {
  const [currentTab, setCurrentTab] = useState<TabId>('overview');
  const [currentState, setCurrentState] = useState<EmotionalStateConfig>(EMOTIONAL_STATES.NEUTRAL);
  const [resetRunCount, setResetRunCount] = useState(0);
  const [showDemoGuide, setShowDemoGuide] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Fluctuating system simulated latencies to make the OS feel completely alive
  const [systemLatencies, setSystemLatencies] = useState({ ram: 34, ping: 12, load: 24 });

  useEffect(() => {
    const interval = setInterval(() => {
      setSystemLatencies(prev => {
        const deltaRAM = Math.floor(Math.sin(Date.now() / 5000) * 1.5);
        const deltaPing = Math.floor(Math.cos(Date.now() / 3000) * 3);
        
        // Base load is synchronized directly with emotional CPU usage
        const baseLoad = currentState.cpuUsage;
        const fluctuatingLoad = Math.max(0, Math.min(100, baseLoad + Math.floor(Math.random() * 4 - 2)));
        
        return {
          ram: Math.max(10, Math.min(95, 30 + deltaRAM + Math.floor(currentState.cpuUsage / 6))),
          ping: Math.max(4, Math.min(120, 14 + deltaPing + (currentState.id === 'OVERLOADED' ? 24 : 0))),
          load: fluctuatingLoad
        };
      });
    }, 2000);

    return () => clearInterval(interval);
  }, [currentState]);

  // Handle set calm state from Mind Reset Cinematic de-escalator
  const handleSetCalmState = () => {
    setCurrentState(EMOTIONAL_STATES.CALM);
    setResetRunCount(prev => prev + 1);
    setCurrentTab('report'); // Bring them directly back to view the final report score summary!
  };

  const handleStateChange = (stateId: EmotionalStateId) => {
    setCurrentState(EMOTIONAL_STATES[stateId]);
  };

  // Maps tab names to screens
  const renderTabContent = () => {
    switch (currentTab) {
      case 'overview':
        return (
          <OverviewTab 
            currentState={currentState} 
            onStateChange={handleStateChange}
            systemLatencies={systemLatencies}
          />
        );
      case 'timeline':
        return <TimelineTab />;
      case 'insights':
        return <InsightsTab />;
      case 'reset-mind':
        return (
          <ResetMindTab 
            currentState={currentState} 
            onSetCalmState={handleSetCalmState} 
          />
        );
      case 'report':
        return (
          <ReportTab 
            currentState={currentState} 
            resetRunCount={resetRunCount} 
          />
        );
      default:
        return null;
    }
  };

  // Demo sequence walkthrough items
  const demoSteps = [
    { num: 1, text: 'Calibrator Injector', desc: 'Observe standard nominal stats (Overview Mode)', active: currentTab === 'overview' && currentState.id === 'NEUTRAL' },
    { num: 2, text: 'Spike Emotional Stress', desc: 'Select OVERLOADED on the top stateinjector command bar', active: currentState.id === 'OVERLOADED' && currentTab === 'overview' },
    { num: 3, text: 'Examine Critical Vectors', desc: 'Click Insights on the sidebar to inspect diagnostics', active: currentTab === 'insights' },
    { num: 4, text: 'Immersive Recovery Calibration', desc: 'Click Reset Mind on the sidebar to run breathing calibration', active: currentTab === 'reset-mind' },
    { num: 5, text: 'Download Summary Audit', desc: 'Observe automatic restore to Calm state & audit summary', active: currentTab === 'report' && currentState.id === 'CALM' }
  ];

  return (
    <div 
      id="app-root" 
      className="flex h-screen w-screen overflow-hidden bg-[#070913] text-sans relative font-sans text-slate-100"
    >
      {/* Background container and custom dynamic emotional hue overlay */}
      <div className="absolute inset-0 bg-[#070913] pointer-events-none z-0" />
      <div 
        className="absolute inset-0 pointer-events-none z-0 transition-all duration-[1500ms] ease-in-out opacity-65 animate-[pulseGlow_10s_ease-in-out_infinite] origin-top mix-blend-screen"
        style={{
          background: `radial-gradient(ellipse 80% 80% at 50% -20%, ${currentState.hexColor}33 0%, transparent 100%)`
        }}
      />
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,_rgba(11,21,48,0.45)_0%,_transparent_100%)] pointer-events-none z-0" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none z-0" />

      {/* Main Structural Layout Wrapper */}
      <div className="flex flex-1 overflow-hidden z-10 relative">
        
        {/* Left Side menu navigation component */}
        <Sidebar 
          currentTab={currentTab} 
          setCurrentTab={setCurrentTab} 
          currentState={currentState}
          resetRunCount={resetRunCount}
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        {/* Right workspace: Header + scrollable core screen panels */}
        <div className="flex-1 flex flex-col overflow-hidden">
          
          {/* Top diagnostic header */}
          <Header 
            currentState={currentState} 
            onStateChange={handleStateChange}
            systemLatencies={systemLatencies}
            onMenuToggle={() => setSidebarOpen(!sidebarOpen)}
          />

          {/* Interactive Screen container */}
          <main className="flex-1 overflow-y-auto px-4 sm:px-6 lg:px-8 py-4 lg:py-6 relative">
            <div 
              key={`${currentState.id}-${currentTab}`}
              className="animate-[fadeIn_0.6s_ease-in-out_1]"
            >
              {renderTabContent()}
            </div>
          </main>

          {/* 3. PERSISTENT DEMO TRAIL COMPONENT FOR JUDGING */}
          {showDemoGuide && (
            <div className="px-3 sm:px-6 lg:px-8 py-2 sm:py-3 bg-[#0A0E1A] border-t border-[#131E35] flex items-center justify-between select-none shrink-0 gap-2">
              <div className="flex items-center gap-3 shrink-0">
                <div className="p-1 px-2.5 rounded bg-amber-500/10 border border-amber-500/20 text-amber-400 text-[10px] font-mono font-semibold flex items-center gap-1">
                  <Bookmark className="h-3.5 w-3.5" />
                  <span>JUDGING WALKTHROUGH FLOW</span>
                </div>
                <p className="text-[11px] text-[#556F9F] font-medium hidden md:block">
                  Trace the emotional intelligence loop:
                </p>
              </div>

              {/* Bullet roadmap blocks linking sequence */}
              <div className="flex items-center gap-4 overflow-x-auto pr-4 select-none">
                {demoSteps.map((step) => (
                  <div 
                    key={step.num}
                    className={`flex items-center gap-1.5 transition-all duration-300 py-1 px-2 rounded-md ${
                      step.active 
                        ? 'bg-cyan-500/15 border border-cyan-500/40 text-cyan-300 shadow-[0_0_10px_rgba(34,211,238,0.1)]' 
                        : 'text-[#445778]'
                    }`}
                  >
                    <span className={`w-4 h-4 rounded-full text-[9px] font-mono flex items-center justify-center border font-bold ${
                      step.active 
                        ? 'border-cyan-400 bg-cyan-950/50 text-cyan-300' 
                        : 'border-[#1E2E4E] text-[#425575]'
                    }`}>
                      {step.num}
                    </span>
                    <span className="text-[10px] font-semibold truncate max-w-[124px] tracking-wide" title={step.desc}>
                      {step.text}
                    </span>
                  </div>
                ))}
              </div>

              {/* Dismiss button */}
              <button 
                onClick={() => setShowDemoGuide(false)}
                className="p-1 text-slate-500 hover:text-slate-300 transition-colors"
                title="Dismiss Walkthrough Guide"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          )}

        </div>

      </div>

    </div>
  );
}
