import React, { useState, useEffect } from 'react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer 
} from 'recharts';
import { 
  Activity, 
  Cpu, 
  Gauge, 
  Percent,
  TrendingUp,
  ServerCrash
} from 'lucide-react';
import { TelemetryPoint } from '../types';

interface InfrastructureTelemetryProps {
  telemetryData: TelemetryPoint[];
  activeAgentsCount: number;
}

export default function InfrastructureTelemetry({ telemetryData, activeAgentsCount }: InfrastructureTelemetryProps) {
  const [radialProgress, setRadialProgress] = useState(94.8);
  const [localAgents, setLocalAgents] = useState(activeAgentsCount);

  // Fluctuations to simulate dynamic autonomous operations
  useEffect(() => {
    const interval = setInterval(() => {
      // Fluctuate active agents count up and down slightly
      setLocalAgents(prev => {
        const offset = Math.random() > 0.5 ? 1 : -1;
        const next = prev + offset;
        return next > 1435 ? 1415 : next < 1405 ? 1420 : next;
      });

      // Fluctuate completion progress metrics
      setRadialProgress(prev => {
        const minVal = 92.5;
        const maxVal = 97.4;
        const change = (Math.random() * 0.4 - 0.2);
        const next = prev + change;
        return Number(Math.min(Math.max(next, minVal), maxVal).toFixed(1));
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Compute radial ring metrics
  const radius = 30;
  const strokeWidth = 5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (radialProgress / 100) * circumference;

  // Custom tooltips for recharts matching the hyper-dark layout
  const CustomTooltip = ({ active, payload }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-[#0c0c0c] border border-brand p-2.5 font-mono text-[10px] shadow-2xl">
          <p className="text-neutral-500 mb-1">TIME OFFSET: {payload[0].payload.timestamp}</p>
          <p className="text-[#e7000b] font-semibold uppercase">
            GPU UTIL: <span className="text-[#e8e7e7]">{payload[0].value}%</span>
          </p>
          <p className="text-amber-500 font-semibold uppercase">
            TPUT RATE: <span className="text-[#e8e7e7]">{(payload[1]?.value / 1000).toFixed(1)} MB/s</span>
          </p>
        </div>
      );
    }
    return null;
  };

  return (
    <div 
      id="widget-infrastructure-telemetry"
      className="bg-[#0a0a0a] border border-[#e7000b]/10 glow-border rounded-lg p-5 relative overflow-hidden"
    >
      {/* Background Matrix Grids */}
      <div className="absolute inset-0 telemetry-grid opacity-[0.4] pointer-events-none"></div>

      {/* Title */}
      <div className="relative z-10 flex items-center justify-between border-b border-[#121212] pb-3 mb-5">
        <div>
          <div className="flex items-center gap-2">
            <Gauge className="h-4.5 w-4.5 text-[#e7000b]" />
            <h2 className="font-display font-semibold text-sm tracking-wider uppercase text-[#e8e7e7]">
              INFRASTRUCTURE TELEMETRY
            </h2>
          </div>
          <p className="text-[10px] font-mono text-neutral-500 mt-0.5">HIGH-DENSITY HPU CORE ANALYTICS</p>
        </div>
        <div className="text-[10px] font-mono text-neutral-500 bg-neutral-950 px-2 py-0.5 border border-neutral-900 uppercase rounded-md">
          DGX-NODE-04
        </div>
      </div>

      {/* Dynamic Telemetry Metrics Panel Grid */}
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-3 mb-5">
        {/* Metric Cell 1: Active AI Agents with Live Count-up Fluctuation */}
        <div className="bg-black/40 border border-[#e7000b]/5 rounded-lg p-3.5 relative flex flex-col justify-between h-[96px] group hover:border-[#e7000b]/30 transition-all duration-300">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[9px] font-mono tracking-widest uppercase">Autonomous Nodes</span>
            <Cpu className="h-3.5 w-3.5 text-[#e7000b]/70" />
          </div>
          <div className="mt-2 flex items-baseline gap-1.5">
            <span className="text-2xl font-display font-extrabold text-[#e8e7e7] tracking-tight tabular-nums">
              {localAgents}
            </span>
            <span className="text-[10px] font-mono text-emerald-500 font-bold flex items-center">
              ▲ +7
            </span>
          </div>
          <div className="text-[9px] font-mono text-neutral-600 mt-1 uppercase">
            NVIDIA Virtual Schedulers
          </div>
        </div>

        {/* Metric Cell 2: Workflow Execution Rate with an inline sparkline curve */}
        <div className="bg-black/40 border border-[#e7000b]/5 rounded-lg p-3.5 relative flex flex-col justify-between h-[96px] group hover:border-[#e7000b]/30 transition-all duration-300">
          <div className="flex items-center justify-between text-neutral-500">
            <span className="text-[9px] font-mono tracking-widest uppercase">Execution Speed</span>
            <Activity className="h-3.5 w-3.5 text-[#e7000b]/70" />
          </div>
          <div className="mt-1.5 flex items-center justify-between gap-2.5">
            <div>
              <span className="text-2xl font-display font-extrabold text-[#e8e7e7] tracking-tight">
                98.4
              </span>
              <span className="text-[10px] font-mono text-neutral-400 font-medium ml-1">K/hr</span>
            </div>

            {/* Sparkline visualization */}
            <svg className="w-20 h-8" viewBox="0 0 100 40">
              <path
                d="M0,35 Q15,4 30,22 T60,8 T90,32 L100,5"
                fill="none"
                stroke="#e7000b"
                strokeWidth="2"
                className="pulse-glow"
              />
              {/* Path endpoint dot overlay */}
              <circle cx="100" cy="5" r="2.5" fill="#e8e7e7" />
            </svg>
          </div>
          <div className="text-[9px] font-mono text-neutral-600 mb-0 uppercase leading-none">
            Queue: 4 streams | Processing latency: 12us
          </div>
        </div>

        {/* Metric Cell 3: Task Completion Metrics Radial Progress Meter */}
        <div className="bg-black/40 border border-[#e7000b]/5 rounded-lg p-3.5 relative flex items-center justify-between h-[96px] group hover:border-[#e7000b]/30 transition-all duration-300">
          <div className="flex flex-col justify-between h-full">
            <div className="text-[9px] font-mono text-neutral-500 tracking-widest uppercase mb-1">Success SLA</div>
            <div>
              <span className="text-2xl font-display font-extrabold text-[#e8e7e7] tracking-tight">
                {radialProgress}%
              </span>
            </div>
            <div className="text-[9px] font-mono text-neutral-600 uppercase mt-1">
              Guaranteed Bounds
            </div>
          </div>

          {/* SVG Radial progress circle in signature Electric Red */}
          <div className="relative flex items-center justify-center h-16 w-16">
            <svg className="h-full w-full transform -rotate-90" viewBox="0 0 80 80">
              {/* Target track background */}
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="#200002"
                strokeWidth={strokeWidth}
              />
              {/* Progress foreground */}
              <circle
                cx="40"
                cy="40"
                r={radius}
                fill="none"
                stroke="#e7000b"
                strokeWidth={strokeWidth}
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="transition-all duration-1000 ease-out"
                strokeLinecap="square"
              />
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <Percent className="h-3 w-3 text-[#e7000b]" />
            </div>
          </div>
        </div>
      </div>

      {/* GPU Utilization & Processing Throughput: Dual-axis Area Chart */}
      <div className="relative z-10 bg-neutral-950/50 border border-neutral-900/60 p-4 rounded-lg">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
          <div>
            <div className="flex items-center gap-1.5">
              <TrendingUp className="h-4 w-4 text-[#e7000b]" />
              <span className="font-display font-bold text-xs uppercase text-[#e8e7e7] tracking-wider">
                HYBRID COMPUTE CLUSTER WORKLOAD
              </span>
            </div>
            <p className="text-[9px] font-mono text-neutral-500 uppercase mt-0.5">
              Dual-Axis: GPU Load (%) vs Cloud Pipeline Transmission (MB/s)
            </p>
          </div>

          <div className="flex items-center gap-4 font-mono text-[9px] text-neutral-400">
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 bg-[#e7000b] rounded-xs"></span>
              <span>GPU Utilization</span>
            </div>
            <div className="flex items-center gap-1">
              <span className="h-2 w-2 bg-amber-600 rounded-xs"></span>
              <span>Throughput</span>
            </div>
          </div>
        </div>

        {/* Real responsive chart */}
        <div className="w-full h-44 select-none">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={telemetryData}
              margin={{ top: 5, right: 5, left: -20, bottom: 0 }}
            >
              <defs>
                {/* Red Brand Gradient for GPU Util */}
                <linearGradient id="gpuGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#e7000b" stopOpacity={0.4} />
                  <stop offset="95%" stopColor="#e7000b" stopOpacity={0} />
                </linearGradient>
                {/* Amber Gradient for Throughput */}
                <linearGradient id="tputGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#d97706" stopOpacity={0.25} />
                  <stop offset="95%" stopColor="#d97706" stopOpacity={0} />
                </linearGradient>
              </defs>

              <CartesianGrid 
                stroke="#141414" 
                strokeDasharray="2 4" 
                vertical={false} 
              />

              <XAxis 
                dataKey="timestamp" 
                stroke="#404040" 
                fontSize={8} 
                tickLine={false} 
                fontFamily="JetBrains Mono"
              />

              {/* YAxis Left for GPU Util (0-100%) */}
              <YAxis 
                stroke="#404040" 
                fontSize={8} 
                tickLine={false} 
                domain={[50, 100]} 
                fontFamily="JetBrains Mono"
              />

              <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#520005', strokeWidth: 1 }} />

              {/* GPU Area */}
              <Area
                type="monotone"
                dataKey="gpuUtil"
                stroke="#e7000b"
                strokeWidth={1.5}
                fillOpacity={1}
                fill="url(#gpuGrad)"
              />

              {/* Throughput Area */}
              <Area
                type="monotone"
                dataKey="throughput"
                stroke="#d97706"
                strokeWidth={1}
                fillOpacity={1}
                fill="url(#tputGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
