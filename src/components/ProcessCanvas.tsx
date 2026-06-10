import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { 
  Play, 
  Pause, 
  RefreshCw, 
  Zap, 
  Cpu, 
  HelpCircle,
  Award,
  Search,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';
import { WorkflowNode, WorkflowLink, AIAgent } from '../types';

interface ProcessCanvasProps {
  nodes: WorkflowNode[];
  links: WorkflowLink[];
  agents: AIAgent[];
  onTriggerToken: () => void;
  onModifyNodeStatus: (id: string, status: any) => void;
  onModifyNodePriority: (id: string, priority: 'Critical' | 'Standard' | 'Background') => void;
}

export default function ProcessCanvas({ 
  nodes, 
  links, 
  agents, 
  onTriggerToken,
  onModifyNodeStatus,
  onModifyNodePriority
}: ProcessCanvasProps) {
  const [isPlaying, setIsPlaying] = useState(true);
  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const selectedNode = nodes.find(n => n.id === selectedNodeId) || null;
  const [runIteration, setRunIteration] = useState(0);
  const [pulseKey, setPulseKey] = useState(0);
  const [hoverNodeId, setHoverNodeId] = useState<string | null>(null);

  // Auto trigger token waves to simulate actual real-time automated processing
  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      onTriggerToken();
      setPulseKey(prev => prev + 1);
    }, 4000);
    return () => clearInterval(interval);
  }, [isPlaying, onTriggerToken]);

  // Cubic bezier path helpers for the connector links
  const getCurvePath = (source: WorkflowNode, target: WorkflowNode) => {
    const x1 = source.x;
    const y1 = source.y;
    const x2 = target.x;
    const y2 = target.y;
    const midX = (x1 + x2) / 2;
    return `M ${x1} ${y1} C ${midX} ${y1}, ${midX} ${y2}, ${x2} ${y2}`;
  };

  const handleTriggerManualWave = () => {
    onTriggerToken();
    setPulseKey(prev => prev + 1);
  };

  const findAgentForNode = (nodeName: string) => {
    // try matching names or general categories
    if (nodeName.toLowerCase().includes('nim')) {
      return agents.find(a => a.id === 'agent-2');
    }
    if (nodeName.toLowerCase().includes('aerial')) {
      return agents.find(a => a.id === 'agent-3');
    }
    if (nodeName.toLowerCase().includes('orchestrator')) {
      return agents.find(a => a.id === 'agent-1');
    }
    return agents.find(a => a.status === 'running') || agents[0];
  };

  return (
    <div 
      id="widget-process-canvas"
      className="bg-[#0a0a0a] border border-[#e7000b]/10 glow-border rounded-lg p-5 relative flex flex-col h-full"
    >
      {/* Background Matrix Grids */}
      <div className="absolute inset-0 telemetry-grid opacity-[0.25] pointer-events-none"></div>

      {/* Header Controls */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4 border-b border-[#161616] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <Cpu className="h-4.5 w-4.5 text-[#e7000b]" />
            <h2 className="font-display font-semibold text-sm tracking-wider uppercase text-[#e8e7e7]">
              AGENTIC PROCESS CANVAS
            </h2>
          </div>
          <p className="text-[10px] font-mono text-neutral-500 mt-0.5">AUTONOMOUS DISPATCH PATHS</p>
        </div>

        {/* Play/Pause & Force Pulse triggers */}
        <div className="flex items-center gap-2">
          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className={`px-3 py-1.5 flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider transition-all duration-200 cursor-pointer rounded-lg ${
              isPlaying
                ? 'bg-neutral-950 hover:bg-neutral-900 border border-neutral-900 text-neutral-400'
                : 'bg-[#e7000b] hover:bg-red-700 border border-[#e7000b] text-white font-bold'
            }`}
          >
            {isPlaying ? (
              <>
                <Pause className="h-3 w-3 shrink-0" />
                <span>Pause Auto</span>
              </>
            ) : (
              <>
                <Play className="h-3 w-3 shrink-0" />
                <span>Simulate</span>
              </>
            )}
          </button>

          <button
            onClick={handleTriggerManualWave}
            className="px-3 py-1.5 bg-[#060606] hover:bg-neutral-950 border border-[#e7000b]/40 text-[#e7000b] hover:text-[#e8e7e7] hover:border-[#e7000b] hover:box-shadow-[0_0_8px_var(--color-brand)] text-[10px] font-mono uppercase tracking-wider transition-all cursor-pointer flex items-center gap-1 rounded-lg"
          >
            <Zap className="h-3 w-3" />
            <span>Force Token</span>
          </button>
        </div>
      </div>

      {/* Prominent Striking Metallic NVIDIA NIM Banner */}
      <div className="relative z-10 mb-4 bg-gradient-to-r from-zinc-950 via-neutral-900 to-zinc-950 border border-neutral-800/80 py-2.5 px-4 flex flex-col md:flex-row items-center justify-between gap-3 text-center md:text-left rounded-lg shadow-inner">
        <div className="flex items-center gap-2.5">
          {/* Metallic styled icon */}
          <div className="h-7 w-7 rounded-lg bg-[#e7000b]/10 border border-[#e7000b]/30 flex items-center justify-center filter drop-shadow-[0_0_4px_rgba(231,0,11,0.2)]">
            <Award className="h-4.5 w-4.5 text-[#e7000b]" />
          </div>
          <div>
            <div className="text-[11px] font-display font-bold tracking-tight text-[#e8e7e7]">
              NIM INTEGRATED TELEMETRY CORE
            </div>
            <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-widest mt-0.5">
              Super-computing Orchestration & Aerial Cell Nodes
            </div>
          </div>
        </div>

        {/* Striking physical-look tag */}
        <div className="inline-flex items-center gap-2 bg-gradient-to-b from-[#181818] to-[#040404] border border-[#e7000b]/60 rounded-lg px-3 py-1 text-[9px] font-mono font-bold tracking-widest text-[#e8e7e7] shadow-[0_0_10px_rgba(231,0,11,0.15)] relative overflow-hidden group">
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#e7000b]/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000"></div>
          <span className="h-1.5 w-1.5 bg-[#e7000b] rounded-full animate-ping"></span>
          POWERED BY NVIDIA NIM & AERIAL SDK
        </div>
      </div>

      {/* Interactive SVG Network Canvas Container */}
      <div className="relative z-10 flex-1 min-h-[300px] border border-neutral-900 bg-neutral-950 overflow-hidden flex flex-col">
        {/* Canvas SVG frame */}
        <div className="flex-1 overflow-x-auto overflow-y-hidden select-none">
          <svg 
            viewBox="0 0 800 300" 
            className="w-full min-w-[700px] h-[300px]"
          >
            <defs>
              {/* Path glow gradient definitions */}
              <linearGradient id="link-grad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#120203" />
                <stop offset="50%" stopColor="#e7000b" stopOpacity="0.8" />
                <stop offset="100%" stopColor="#1a1a1a" />
              </linearGradient>

              {/* Laser dot radial filter */}
              <filter id="glow">
                <feGaussianBlur stdDeviation="3" result="coloredBlur"/>
                <feMerge>
                  <feMergeNode in="coloredBlur"/>
                  <feMergeNode in="SourceGraphic"/>
                </feMerge>
              </filter>
            </defs>

            {/* Grid Backdrop Lines (SVG rendered specifically for retro look) */}
            <g opacity="0.3">
              {Array.from({ length: 15 }).map((_, i) => (
                <line
                  key={`v-${i}`}
                  x1={50 + i * 50}
                  y1={0}
                  x2={50 + i * 50}
                  y2={300}
                  stroke="#e7000b"
                  strokeWidth="0.5"
                  strokeDasharray="1, 8"
                />
              ))}
              {Array.from({ length: 6 }).map((_, i) => (
                <line
                  key={`h-${i}`}
                  x1={0}
                  y1={50 + i * 50}
                  x2={800}
                  y2={50 + i * 50}
                  stroke="#e7000b"
                  strokeWidth="0.5"
                  strokeDasharray="1, 8"
                />
              ))}
            </g>

            {/* Link Paths & Animated Red Data Tokens */}
            <g id="canvas-links-group">
              {links.map((link, idx) => {
                const sourceNode = nodes.find(n => n.id === link.source);
                const targetNode = nodes.find(n => n.id === link.target);
                if (!sourceNode || !targetNode) return null;

                const pathString = getCurvePath(sourceNode, targetNode);
                
                // Determine speed based on node priorities
                const isLinkCritical = sourceNode.priority === 'Critical' || targetNode.priority === 'Critical';
                const isLinkBackground = sourceNode.priority === 'Background' && targetNode.priority === 'Background';
                const speedDur = isLinkCritical ? '1.2s' : isLinkBackground ? '5.5s' : '2.8s';

                return (
                  <g key={`l-${idx}`}>
                    {/* Background dark pipeline channel */}
                    <path
                      d={pathString}
                      fill="none"
                      stroke={link.active && isPlaying ? '#3a0204' : '#1a1a1a'}
                      strokeWidth="2.5"
                      className="transition-colors duration-500"
                    />

                    {/* Highly aesthetic glowing path thread if active */}
                    {link.active && (
                      <path
                        d={pathString}
                        fill="none"
                        stroke="#e7000b"
                        strokeWidth="1"
                        strokeDasharray={isLinkBackground ? "2, 10" : "6, 12"}
                        className="animate-[dash_10s_linear_infinite]"
                        style={{
                          animation: `dash ${isLinkCritical ? '5s' : isLinkBackground ? '30s' : '15s'} linear infinite`
                        }}
                        opacity="0.6"
                      />
                    )}

                    {/* Animated glowing red data token circles cascading through path lines */}
                    {link.active && isPlaying && (
                      <g key={`tokens-group-${speedDur}-${link.source}-${link.target}`}>
                        {/* Token 1 */}
                        <circle r="3" fill="#e8e7e7">
                          <animateMotion 
                            key={`anim-token-s-${pulseKey}-${speedDur}`}
                            dur={speedDur} 
                            repeatCount="indefinite" 
                            path={pathString} 
                          />
                        </circle>
                        {/* Glowing ring */}
                        <circle r="5" fill="none" stroke="#e7000b" strokeWidth="1.5" filter="url(#glow)">
                          <animateMotion 
                            key={`anim-glow-s-${pulseKey}-${speedDur}`}
                            dur={speedDur} 
                            repeatCount="indefinite" 
                            path={pathString} 
                          />
                        </circle>
                      </g>
                    )}
                  </g>
                );
              })}
            </g>

            {/* Nodes Group */}
            <g id="canvas-nodes-group">
              {nodes.map((node) => {
                const isHovered = hoverNodeId === node.id;
                const isSelected = selectedNodeId === node.id;
                
                // Color maps
                let nodeAccentColor = '#e7000b';
                if (node.type === 'trigger') nodeAccentColor = '#a3a3a3';
                if (node.type === 'action') nodeAccentColor = '#a33333';
                if (node.type === 'nim') nodeAccentColor = '#e7000b';

                return (
                  <g 
                    key={node.id}
                    transform={`translate(${node.x}, ${node.y})`}
                    onMouseEnter={() => setHoverNodeId(node.id)}
                    onMouseLeave={() => setHoverNodeId(null)}
                    onClick={() => setSelectedNodeId(node.id)}
                    className="cursor-pointer group"
                  >
                    {/* Ring scale animates outwards when hovered or selected */}
                    <circle
                      r={isHovered || isSelected ? 30 : 22}
                      fill="rgba(12, 12, 12, 0.95)"
                      stroke={isSelected ? '#e7000b' : isHovered ? '#ff404a' : '#1f1f1f'}
                      strokeWidth={isSelected ? 1.5 : 1}
                      className="transition-all duration-300"
                    />

                    {/* Radial background helper */}
                    <circle
                      r="16"
                      fill={node.status === 'active' ? 'rgba(231,0,11,0.06)' : 'rgba(0,0,0,0)'}
                      className="transition-all"
                    />

                    {/* Outer glowing pulsing state ring - Animation speed and style represents the priority */}
                    {node.status === 'active' && isPlaying && (
                      <circle
                        r="25"
                        fill="none"
                        stroke={node.priority === 'Critical' ? '#e7000b' : node.priority === 'Standard' ? '#e7000b' : '#3a3a3a'}
                        strokeWidth={node.priority === 'Critical' ? '1.5' : '0.75'}
                        strokeDasharray={node.priority === 'Background' ? '1, 8' : '4, 4'}
                        className={`animate-[spin_${
                          node.priority === 'Critical' ? '3s' : node.priority === 'Standard' ? '10s' : '25s'
                        }_linear_infinite]`}
                      />
                    )}

                    {/* Small Node Center Core Indicator Dot */}
                    <circle
                      r="4"
                      fill={node.status === 'active' ? '#e7000b' : '#333333'}
                      stroke={node.status === 'active' ? '#ffccd0' : 'none'}
                      strokeWidth="0.5"
                    />

                    {/* Labels aligned below the nodes */}
                    <text
                      y="38"
                      textAnchor="middle"
                      fill={isSelected ? '#e8e7e7' : '#a3a3a3'}
                      className="font-sans text-[10px] sm:text-[11px] font-bold tracking-tight select-none pointer-events-none transition-colors"
                    >
                      {node.name}
                    </text>
                    
                    {/* Sub details aligned below */}
                    <text
                      y="48"
                      textAnchor="middle"
                      fill="#e7000b"
                      letterSpacing="1.5"
                      className="font-mono text-[8px] font-bold select-none pointer-events-none uppercase"
                    >
                      {node.type}
                    </text>

                    {/* Priority Tag below the type */}
                    <text
                      y="58"
                      textAnchor="middle"
                      fill={
                        node.priority === 'Critical' 
                          ? '#e7000b' 
                          : node.priority === 'Standard' 
                          ? '#a3a3a3' 
                          : '#525252'
                      }
                      className="font-mono text-[8px] font-extrabold select-none pointer-events-none uppercase tracking-widest"
                    >
                      ★ {node.priority}
                    </text>
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        {/* Node Detail Readout Sidebar panel within the canvas itself for incredible depth */}
        <div className="border-t border-neutral-900 bg-[#060606] p-3 text-[11px]">
          {selectedNode ? (
            <div className="flex flex-col xl:flex-row xl:items-center justify-between gap-4 animate-fadeIn">
              <div className="flex items-start gap-2.5">
                <div className="h-6 w-6 mt-0.5 rounded-sm bg-[#e7000b]/10 border border-[#e7000b]/30 flex items-center justify-center font-mono text-[#e7000b] text-[10px] font-bold">
                  {selectedNode.type[0].toUpperCase()}
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#e8e7e7] font-display text-xs">{selectedNode.name}</span>
                    <span className="font-mono text-[8px] px-1.5 py-0.2 bg-[#e7000b]/15 text-[#e7000b] border border-[#e7000b]/30 uppercase font-semibold rounded-md">
                      {selectedNode.type}
                    </span>
                  </div>
                  <div className="text-[10px] font-mono text-neutral-500 mt-1">
                    Node status: <span className="text-emerald-400 font-semibold">{selectedNode.status.toUpperCase()}</span> | Active telemetry mapping is operational.
                  </div>
                </div>
              </div>

              {/* Priority Selector to allow users to toggle modes */}
              <div className="flex flex-col gap-1 border-l border-neutral-850 pl-4">
                <div className="text-neutral-500 font-mono text-[8.5px] uppercase tracking-wider">COMPUTE PRIORITY RESOURCE ALLOCATION</div>
                <div className="flex gap-1.5 mt-0.5">
                  {(['Critical', 'Standard', 'Background'] as const).map(p => {
                    const isPriSelected = selectedNode.priority === p;
                    let activeBtnStyle = '';
                    if (p === 'Critical') activeBtnStyle = 'bg-red-950/80 text-[#e7000b] border-[#e7000b]/40 ring-1 ring-[#e7000b]/40';
                    else if (p === 'Standard') activeBtnStyle = 'bg-neutral-900 text-neutral-200 border-neutral-700 ring-1 ring-neutral-700';
                    else activeBtnStyle = 'bg-neutral-950 text-neutral-500 border-neutral-800/60 ring-1 ring-neutral-800/60';
                    
                    return (
                      <button
                        key={p}
                        onClick={() => onModifyNodePriority(selectedNode.id, p)}
                        className={`px-2 py-0.5 text-[9px] font-mono rounded-md border transition-all cursor-pointer ${
                          isPriSelected 
                            ? `${activeBtnStyle} font-bold shadow-inner` 
                            : 'bg-transparent text-neutral-500 border-transparent hover:text-neutral-300 hover:bg-neutral-900/40'
                        }`}
                      >
                        {p.toUpperCase()}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Hardware specifications mapped dynamically to priority allocation levels */}
              <div className="flex items-center gap-4 border-l border-neutral-850 pl-4">
                <div className="font-mono">
                  <div className="text-neutral-600 text-[8px] uppercase">Node VM Bound</div>
                  <div className="text-neutral-200 font-semibold">{findAgentForNode(selectedNode.name)?.name || 'Default Agent'}</div>
                </div>

                <div className="font-mono">
                  <div className="text-neutral-600 text-[8px] uppercase">Core Core Allocation</div>
                  <div className={`font-semibold ${
                    selectedNode.priority === 'Critical' 
                      ? 'text-[#e7000b] font-bold' 
                      : selectedNode.priority === 'Standard' 
                      ? 'text-neutral-200' 
                      : 'text-neutral-500'
                  }`}>
                    {selectedNode.priority === 'Critical' 
                      ? '95% Dedicated' 
                      : selectedNode.priority === 'Standard' 
                      ? '60% Shared' 
                      : '15% Salvage Cycle'}
                  </div>
                </div>

                <div className="font-mono">
                  <div className="text-neutral-600 text-[8px] uppercase">Throughput Stream</div>
                  <div className="text-[#e7000b] font-bold">
                    {selectedNode.priority === 'Critical'
                      ? Math.floor((findAgentForNode(selectedNode.name)?.tokensPerSec || 120) * 1.5)
                      : selectedNode.priority === 'Background'
                      ? Math.max(15, Math.floor((findAgentForNode(selectedNode.name)?.tokensPerSec || 120) * 0.25))
                      : (findAgentForNode(selectedNode.name)?.tokensPerSec || 120)
                    } tok/s
                  </div>
                </div>
                <button 
                  onClick={() => setSelectedNodeId(null)} 
                  className="p-1 text-neutral-500 hover:text-[#e8e7e7] transition-colors ml-1"
                >
                  [Dismiss]
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-1 text-neutral-500 font-mono text-[10px] flex items-center justify-center gap-1.5">
              <Search className="h-3 w-3 text-[#e7000b]/60" />
              <span>Interactive network nodes mapped. Select any telemetry cluster above for real-time stream inspector & priority tuning.</span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
