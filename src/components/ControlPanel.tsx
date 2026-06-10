import React, { useState } from 'react';
import { 
  Sliders, 
  Cpu, 
  Layers, 
  TrendingUp, 
  Zap, 
  Activity, 
  Award,
  Thermometer,
  ShieldAlert,
  HardDrive
} from 'lucide-react';
import { AIAgent, TelemetryPoint } from '../types';

interface ControlPanelProps {
  agents: AIAgent[];
  telemetryData: TelemetryPoint[];
  onOverclockToggle: (agentId: string) => void;
}

export default function ControlPanel({ agents, telemetryData, onOverclockToggle }: ControlPanelProps) {
  // Compute allocation state
  const [overclock, setOverclock] = useState(false);
  const [pacingSpeed, setPacingSpeed] = useState(85);
  const [voltLimit, setVoltLimit] = useState(1.15);
  const [allocRatio, setAllocRatio] = useState(60); // 60% NIM, 40% Aerial SDK
  const [tempLimit, setTempLimit] = useState(72);

  const handleTuneAction = () => {
    alert(`COMPUTE REALLOCATION CONFIRMED:\n\n- NIM Core allocation bound: ${allocRatio}%\n- Aerial SDK edge cluster bound: ${100 - allocRatio}%\n- Target throttle pacing: ${pacingSpeed} MHz\n- Status: Hot-reload synced with H100 GPU cluster.`);
  };

  return (
    <div className="space-y-6">
      {/* Compute controls view (Tab 4 content) */}
      <div className="bg-[#0a0a0a] border border-[#e7000b]/10 glow-border rounded-lg p-5 relative overflow-hidden">
        {/* Background matrix grids */}
        <div className="absolute inset-0 telemetry-grid opacity-[0.25] pointer-events-none"></div>

        <div className="relative z-10 flex items-center justify-between border-b border-[#121212] pb-3 mb-5">
          <div>
            <div className="flex items-center gap-2">
              <Sliders className="h-4.5 w-4.5 text-[#e7000b]" />
              <h2 className="font-display font-semibold text-sm tracking-wider uppercase text-[#e8e7e7]">
                COMPUTE ALLOCATION MANAGER
              </h2>
            </div>
            <p className="text-[10px] font-mono text-neutral-500 mt-0.5">HPS DGX HYPER-PLANE SEPARATION</p>
          </div>
          <span className="text-[9px] font-mono bg-neutral-950 px-2 py-0.5 border border-neutral-900 text-emerald-500 font-bold uppercase rounded-md">
            Cluster Mode: Manual Override
          </span>
        </div>

        <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Sliders Block */}
          <div className="space-y-4">
            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[10px]">
                <span className="text-neutral-400">NVIDIA NIM CORE SHARE</span>
                <span className="text-[#e7000b] font-bold">{allocRatio}% / {100 - allocRatio}%</span>
              </div>
              <input
                type="range"
                min="10"
                max="90"
                value={allocRatio}
                onChange={(e) => setAllocRatio(Number(e.target.value))}
                className="w-full accent-[#e7000b] bg-neutral-900 h-1 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[8px] text-neutral-600 uppercase">
                <span>Core LLM Inferences</span>
                <span>Aerial Edge SDK Telemetry</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[10px]">
                <span className="text-neutral-400">ENGINE PACING SPEED THROTTLE</span>
                <span className="text-[#e7000b] font-bold">{pacingSpeed * 24} MHz</span>
              </div>
              <input
                type="range"
                min="30"
                max="100"
                value={pacingSpeed}
                onChange={(e) => setPacingSpeed(Number(e.target.value))}
                className="w-full accent-[#e7000b] bg-neutral-900 h-1 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[8px] text-neutral-600 uppercase">
                <span>Power Save Mode</span>
                <span>Maximum Hyper-pacing</span>
              </div>
            </div>

            <div className="space-y-1.5">
              <div className="flex justify-between font-mono text-[10px]">
                <span className="text-neutral-400">TARGET THERMAL THRESHOLD</span>
                <span className="text-[#e7000b] font-bold">{tempLimit}°C</span>
              </div>
              <input
                type="range"
                min="50"
                max="85"
                value={tempLimit}
                onChange={(e) => setTempLimit(Number(e.target.value))}
                className="w-full accent-[#e7000b] bg-neutral-900 h-1 rounded-lg cursor-pointer"
              />
              <div className="flex justify-between font-mono text-[8px] text-neutral-600 uppercase">
                <span>Optimum Lifespan</span>
                <span>Extreme Performance Bounds</span>
              </div>
            </div>
          </div>

          {/* Core Hardware Metrics and Tuning trigger */}
          <div className="bg-black/40 border border-neutral-900/60 p-4 flex flex-col justify-between rounded-lg">
            <div className="space-y-3 font-mono text-[10px]">
              <div className="text-[10px] font-bold text-neutral-400 uppercase tracking-wider border-b border-neutral-900 pb-1 flex items-center gap-2">
                <Thermometer className="h-3.5 w-3.5 text-orange-500" />
                <span>NVIDIA DGX-H100 THERMAL SENSOR MATRIX</span>
              </div>

              <div className="flex justify-between">
                <span className="text-neutral-600 uppercase">Core Temperature:</span>
                <span className={tempLimit > 78 ? 'text-[#e7000b] font-bold animate-pulse' : 'text-[#e8e7e7]'}>
                  {tempLimit - 4}°C / {tempLimit}°C Max Limit
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-neutral-600 uppercase">Inference Caching Slot:</span>
                <span className="text-emerald-500">OPTIMIZED [4096 Tokens/Cluster]</span>
              </div>

              <div className="flex justify-between">
                <span className="text-neutral-600 uppercase">Input Core Voltage:</span>
                <span className="text-[#e8e7e7] tabular-nums">1.12 V [Fixed Range]</span>
              </div>

              <div className="flex justify-between">
                <span className="text-neutral-600 uppercase">SLA Breach Probability:</span>
                <span className="text-emerald-500 font-bold">{"< 0.0001%"}</span>
              </div>
            </div>

            <button
              onClick={handleTuneAction}
              className="mt-4 w-full bg-[#e7000b] hover:bg-red-700 text-white font-bold font-mono text-[10px] uppercase tracking-wider py-3.5 rounded-lg transition-all cursor-pointer shadow-[0_0_15px_rgba(231,0,11,0.15)] hover:shadow-[0_0_25px_rgba(231,0,11,0.3)]"
            >
              Apply Compute Separation & Recalibrate Core
            </button>
          </div>
        </div>
      </div>

      {/* Grid of Agent Nodes overclock control toggles */}
      <div className="bg-[#0a0a0a] border border-[#e7000b]/10 rounded-lg p-5 relative">
        <div className="flex items-center gap-1.5 border-b border-[#121212] pb-3 mb-4">
          <Layers className="h-4 w-4 text-[#e7000b]" />
          <div>
            <h3 className="font-display font-semibold text-xs text-[#e8e7e7] uppercase">VIRTUAL SCHEDULING SUBSYSTEM OVERCLOCK PANEL</h3>
            <p className="text-[9px] font-mono text-neutral-500 mt-0.5">Surgical fine-tuning of autonomous execution cores</p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {agents.map((agent) => (
            <div 
              key={agent.id}
              className="bg-black/40 border border-[#e7000b]/5 rounded-lg p-3.5 flex flex-col justify-between gap-4"
            >
              <div className="flex justify-between items-start">
                <div>
                  <div className="text-xs font-bold text-[#e8e7e7]">{agent.name}</div>
                  <div className="text-[9px] font-mono text-[#e7000b] mt-0.5 uppercase tracking-wide">{agent.role}</div>
                </div>
                <span className={`px-1.5 py-0.5 text-[8px] font-mono uppercase font-bold border rounded-md ${
                  agent.status === 'running' 
                    ? 'text-emerald-500 border-emerald-500/20 bg-emerald-500/5' 
                    : 'text-neutral-500 border-neutral-800'
                }`}>
                  {agent.status}
                </span>
              </div>

              <div className="font-mono text-[10px] text-neutral-500 space-y-1">
                <div className="flex justify-between">
                  <span>GPU utilization:</span>
                  <span className="text-[#e8e7e7] font-semibold">{agent.gpuUsage}%</span>
                </div>
                <div className="flex justify-between">
                  <span>Tokens Speed:</span>
                  <span className="text-[#e7000b] font-bold">{agent.tokensPerSec} tok/s</span>
                </div>
              </div>

              <button
                onClick={() => onOverclockToggle(agent.id)}
                className={`w-full py-1.5 text-center font-mono text-[9px] uppercase border transition-all cursor-pointer rounded-lg ${
                  agent.gpuUsage >= 90
                    ? 'border-[#e7000b] bg-[#e7000b]/20 text-[#e8e7e7] font-bold'
                    : 'border-neutral-800 hover:border-[#e7000b]/60 text-neutral-400 hover:text-[#e8e7e7]'
                }`}
              >
                {agent.gpuUsage >= 90 ? '⚡ Overclock Core Engaged' : 'Engage Core Overclock (DGX)'}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
