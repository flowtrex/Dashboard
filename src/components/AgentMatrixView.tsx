import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Cpu, 
  Terminal, 
  Play, 
  Pause, 
  RefreshCw, 
  CornerDownRight
} from 'lucide-react';
import { AIAgent } from '../types';

interface AgentMatrixViewProps {
  agents: AIAgent[];
  onToggleStatus: (agentId: string) => void;
  onOverclock: (agentId: string) => void;
  logs: Array<{ id: number; ts: string; type: string; msg: string }>;
  onAddLog: (logMsg: string, logType: string) => void;
}

export default function AgentMatrixView({ 
  agents, 
  onToggleStatus, 
  onOverclock,
  logs,
  onAddLog
}: AgentMatrixViewProps) {
  const [terminalInput, setTerminalInput] = useState('');
  const [terminalOutput, setTerminalOutput] = useState<string[]>([
    'FLOWTREX.ONE ORCHESTRATION CONSOLE V1.2.8_SECURE',
    'Session bound to DGX-HyperCore Cluster Node B7.',
    'System status: 1,420 Active Virtual Cores online.',
    'Ready for instructions. Type "help" for a list of available commands.',
    '------------------------------------------------------------------'
  ]);

  const outputEndRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    outputEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [terminalOutput]);

  const handleCommandSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!terminalInput.trim()) return;

    const command = terminalInput.trim().toLowerCase();
    const commandLine = `> ${terminalInput}`;

    let response: string[] = [];

    switch (command) {
      case 'help':
        response = [
          'AVAILABLE SYSTEM COMMANDS:',
          '  help               - Shows this diagnostic listing',
          '  status             - Queries H100 Node telemetry bounds',
          '  nodes              - Lists all registered orchestrator agents',
          '  overclock --all    - Maximizes DGX power envelopes',
          '  aerial-check       - Runs structural 5G RF cell inspection (Aerial SDK)',
          '  clear              - Flushes active terminals console history'
        ];
        break;
      case 'status':
        response = [
          '--- LOCAL NODE STATUS DIAGNOSTIC ---',
          'HPU Model: NVIDIA DGX-H100 [SXM5]',
          'API Frame: Aerial SDK v2.4 + NIM Microservices',
          'Load state: OPTIMUM RECONCILIATION',
          `Active agent pools: ${agents.length} orchestrators verified`,
          'Status thread: SECURE BOUND ON SHIELD PROTOCOL'
        ];
        break;
      case 'clear':
        setTerminalOutput([]);
        setTerminalInput('');
        return;
      case 'nodes':
        response = [
          '--- REGISTERED ACTIVE VIRTUAL SCHEDULERS ---',
          ...agents.map(a => `[${a.status.toUpperCase()}] ${a.name} (${a.role}) - Speed: ${a.tokensPerSec} tok/s | GPU: ${a.gpuUsage}%`)
        ];
        break;
      case 'overclock --all':
        response = [
          '⚡ ENGAGING EXTREME DGX-H100 PERFORMANCE LIMITS...',
          'Power limits escalated to 700W SXM envelope.',
          'Thermal boundaries calibrated to 85°C core bounds.',
          'WARNING: Extreme token discharge rate active.'
        ];
        // engage all overclocks in parent state
        agents.forEach(a => {
          if (a.gpuUsage < 90) onOverclock(a.id);
        });
        onAddLog('Emergency Overclock triggered on all HHP sub-nodes with 700W Envelope', 'POWER_BOOST');
        break;
      case 'aerial-check':
        response = [
          '🛰️ INITIATING AERIAL SDK CELL DECODER CHECK...',
          'Preamble detection: MATCHED [Sect 01]',
          'RAN scheduling limits offset: OPTIMIZED',
          'Spectral efficiency rating: 9.42 bps/Hz',
          'All subcarriers locks: RESILIENT'
        ];
        onAddLog('Aerial SDK 5G spectrum inspection completed successfully', 'AERIAL_SDK');
        break;
      default:
        response = [
          `bash: command not found: ${command}`,
          'Type "help" to list valid control sequences.'
        ];
        break;
    }

    setTerminalOutput(prev => [...prev, commandLine, ...response, ' ']);
    setTerminalInput('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
      {/* Agents Listing table (left columns) */}
      <div className="lg:col-span-7 bg-[#0a0a0a] border border-[#e7000b]/10 glow-border rounded-lg p-5 relative">
        <div className="absolute inset-0 telemetry-grid opacity-[0.25] pointer-events-none"></div>

        <div className="relative z-10 flex items-center justify-between border-b border-[#121212] pb-3 mb-4">
          <div className="flex items-center gap-2">
            <Cpu className="h-4.5 w-4.5 text-[#e7000b]" />
            <div>
              <h3 className="font-display font-semibold text-xs text-[#e8e7e7] uppercase">VIRTUAL AGENT MATRIX OVERSEER</h3>
              <p className="text-[9px] font-mono text-neutral-500 mt-0.5">REGISTERED ORCHESTRATION SHARDS</p>
            </div>
          </div>
          <span className="text-[9px] tracking-wider font-mono text-[#e7000b] bg-[#e7000b]/10 border border-[#e7000b]/20 px-2 py-0.5 rounded-md">
            GPU DRIVERS: CUDA 12.8
          </span>
        </div>

        {/* List */}
        <div className="relative z-10 overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-neutral-900 text-neutral-500 font-mono text-[9px] uppercase tracking-wider pb-2">
                <th className="py-2.5">Agent Spec</th>
                <th>Status / Load</th>
                <th>Hardware VM</th>
                <th className="text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-900/60 font-mono text-[11px]">
              {agents.map((agent) => {
                const isOverclocked = agent.gpuUsage >= 90;

                return (
                  <tr 
                    key={agent.id}
                    className="hover:bg-neutral-950/60 transition-colors"
                  >
                    <td className="py-3 pr-2">
                      <div className="font-semibold text-neutral-200">{agent.name}</div>
                      <div className="text-[9px] text-[#e7000b] uppercase font-bold mt-0.5">{agent.role}</div>
                      <div className="text-[8px] text-neutral-600 mt-0.5 max-w-[190px] truncate" title={agent.currentTask}>
                        {agent.currentTask}
                      </div>
                    </td>

                    <td className="py-3">
                      <div className="flex items-center gap-2">
                        <span className={`inline-block h-1.5 w-1.5 rounded-full ${
                          agent.status === 'running' 
                            ? 'bg-emerald-500' 
                            : agent.status === 'waiting' 
                              ? 'bg-teal-500' 
                              : 'bg-neutral-600'
                        }`} />
                        <span className={`text-[10px] uppercase font-bold ${
                          agent.status === 'running' 
                            ? 'text-emerald-500' 
                            : agent.status === 'waiting' 
                              ? 'text-teal-400' 
                              : 'text-neutral-500'
                        }`}>
                          {agent.status}
                        </span>
                      </div>
                      <div className="text-[10px] text-neutral-500 mt-1 uppercase">
                        GPU: <span className={isOverclocked ? 'text-[#e7000b] font-bold' : 'text-neutral-300'}>{agent.gpuUsage}%</span>
                      </div>
                    </td>

                    <td className="py-3">
                      <div className="text-neutral-300 font-bold tracking-tighter">
                        {agent.tokensPerSec.toLocaleString()} <span className="text-[9px] font-normal text-neutral-600">t/s</span>
                      </div>
                      <div className="text-[9px] text-neutral-500 mt-1 uppercase">
                        VRAM: {agent.memoryUsage}%
                      </div>
                    </td>

                    <td className="py-3 text-right">
                      <div className="flex flex-col items-end gap-1">
                        <button
                          onClick={() => onOverclock(agent.id)}
                          className={`px-2.5 py-1 text-[8px] tracking-tight border font-bold uppercase transition-all rounded-lg cursor-pointer ${
                            isOverclocked
                              ? 'bg-[#e7000b] border-[#e7000b] text-white animate-pulse'
                              : 'border-[#400003] hover:border-[#e7000b] text-neutral-400 hover:text-[#e8e7e7]'
                          }`}
                        >
                          {isOverclocked ? 'Overclock Active' : 'Boost (700W)'}
                        </button>
                        
                        <button
                          onClick={() => onToggleStatus(agent.id)}
                          className="px-2 py-0.5 text-[8px] text-neutral-600 hover:text-[#e8e7e7] uppercase tracking-tight transition-colors"
                        >
                          [Toggle Power]
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Interactive Command Log Console (right columns) */}
      <div className="lg:col-span-5 bg-[#0a0a0a] border border-[#e7000b]/10 rounded-lg p-5 relative flex flex-col justify-between h-[360px] lg:h-auto overflow-hidden">
        {/* Subtle grid indicators inside the terminal */}
        <div className="absolute inset-0 bg-[radial-gradient(#120102_1px,transparent_1px)] bg-[size:16px_16px] opacity-40 pointer-events-none rounded-lg"></div>

        <div className="relative z-10 flex items-center justify-between border-b border-[#121212] pb-2 mb-3">
          <div className="flex items-center gap-2">
            <Terminal className="h-4 w-4 text-[#e7000b]" />
            <span className="font-mono text-xs font-bold text-neutral-200">DGX DIRECT TERMINAL CONSOLE</span>
          </div>
          <span className="h-1.5 w-1.5 bg-emerald-500 rounded-full animate-ping"></span>
        </div>

        {/* Output Area */}
        <div 
          className="relative z-10 flex-1 overflow-y-auto bg-black p-3.5 border border-neutral-950 font-mono text-[10px] space-y-1 text-neutral-400 select-text max-h-[220px] lg:max-h-none rounded-lg"
          id="terminal-history-outlet"
        >
          {terminalOutput.map((line, idx) => (
            <div 
              key={idx} 
              className={
                line.startsWith('>') 
                  ? 'text-[#e8e7e7] font-semibold' 
                  : line.includes('⚡') || line.includes('WARNING')
                    ? 'text-[#e7000b] font-bold'
                    : line.includes('AVAILABLE SYSTEM COMMANDS') || line.includes('---')
                      ? 'text-[#a3a3a3]'
                      : 'text-[#a3a3a3]/85'
              }
            >
              {line}
            </div>
          ))}
          <div ref={outputEndRef} />
        </div>

        {/* Input Interactive Form */}
        <form 
          onSubmit={handleCommandSubmit}
          className="relative z-10 mt-3 flex items-center gap-2 bg-black border border-neutral-900 px-3 py-1.5 focus-within:border-[#e7000b]/40 rounded-lg"
        >
          <span className="text-[#e7000b] font-mono font-extrabold text-[11px] animate-pulse">&gt;</span>
          <input
            type="text"
            required
            value={terminalInput}
            onChange={(e) => setTerminalInput(e.target.value)}
            placeholder="Type 'help' and press Enter..."
            className="flex-1 bg-transparent text-[#e8e7e7] font-mono text-[11px] focus:outline-none border-none py-0.5 placeholder-neutral-700"
          />
          <button 
            type="submit"
            className="text-[9px] font-mono uppercase bg-neutral-950 px-2 py-0.5 border border-neutral-800 text-neutral-400 hover:text-[#e7000b] hover:border-[#e7000b] transition-all cursor-pointer rounded-lg px-2.5 py-1"
          >
            EXEC
          </button>
        </form>
      </div>
    </div>
  );
}
