import React, { useState, useEffect, useRef } from 'react';
import { 
  INITIAL_AGENTS, 
  INITIAL_CONNECTORS, 
  INITIAL_NODES, 
  INITIAL_LINKS, 
  INITIAL_TELEMETRY,
  TELESCOPIC_LOGS
} from './data';
import { ActiveTab, AIAgent, Connector, TelemetryPoint, WorkflowNode, WorkflowLink } from './types';
import Sidebar from './components/Sidebar';
import Header from './components/Header';
import SignIn from './components/SignIn';
import SignUp from './components/SignUp';
import { supabase } from './lib/supabaseClient';
import ProcessCanvas from './components/ProcessCanvas';
import IntegrationMatrix from './components/IntegrationMatrix';
import InfrastructureTelemetry from './components/InfrastructureTelemetry';
import AgentMatrixView from './components/AgentMatrixView';
import ControlPanel from './components/ControlPanel';
import { Server, Database, Activity, Cpu, Sliders, Zap, CornerDownRight } from 'lucide-react';

export default function App() {
  // Navigation
  // Default to the sign-in page on first load; restore to 'agents' if a session exists
  const [activeTab, setActiveTab] = useState<ActiveTab>('signin');
  const [mobileOpen, setMobileOpen] = useState(false);
  
  // Ensure new tab/pages are scrolled to top when navigating
  const mainRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
    }

    if (mainRef.current) {
      try {
        mainRef.current.scrollTo({ top: 0, left: 0, behavior: 'auto' } as ScrollToOptions);
      } catch (err) {
        // fallback for older browsers
        mainRef.current.scrollTop = 0;
      }
    }
  }, [activeTab]);

  // Simple auth state for demo sign-in / sign-up pages
  const [userEmail, setUserEmail] = useState<string | null>(null);

  const handleSignIn = (email: string) => {
    setUserEmail(email);
    setActiveTab('agents');
  };

  const handleSignUp = (email: string) => {
    setUserEmail(email);
    setActiveTab('agents');
  };

  const handleSignOut = () => {
    setUserEmail(null);
    setActiveTab('signin');
  };

  // Listen for Supabase auth changes and restore session on load
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await supabase.auth.getSession();
        if (mounted) {
          setUserEmail(data.session?.user?.email ?? null);
          if (data?.session) setActiveTab('agents');
        }
      } catch (err) {
        // ignore
      }
    })();

    const { data: { subscription } } = supabase.auth.onAuthStateChange((_event, session) => {
      setUserEmail(session?.user?.email ?? null);
      if (session) setActiveTab('agents');
    });

    return () => {
      mounted = false;
      subscription.unsubscribe();
    };
  }, []);

  // Hardcore state vectors
  const [agents, setAgents] = useState<AIAgent[]>(INITIAL_AGENTS);
  const [connectors, setConnectors] = useState<Connector[]>(INITIAL_CONNECTORS);
  const [nodes, setNodes] = useState<WorkflowNode[]>(INITIAL_NODES);
  const [links, setLinks] = useState<WorkflowLink[]>(INITIAL_LINKS);
  const [telemetryData, setTelemetryData] = useState<TelemetryPoint[]>(INITIAL_TELEMETRY);
  const [logs, setLogs] = useState(TELESCOPIC_LOGS);

  // Real-time live update loop for dual-axis charts & active telemetry elements
  useEffect(() => {
    const streamInterval = setInterval(() => {
      // Append new telemetry entry
      setTelemetryData(prev => {
        const lastEntry = prev[prev.length - 1];
        const lastHourStr = lastEntry.timestamp;
        const [hour, min] = lastHourStr.split(':').map(Number);
        
        let nextMin = min + 5;
        let nextHour = hour;
        if (nextMin >= 60) {
          nextMin = 0;
          nextHour = (hour + 1) % 24;
        }
        
        const nextTimeStr = `${String(nextHour).padStart(2, '0')}:${String(nextMin).padStart(2, '0')}`;
        
        // Randomly simulate server-side traffic workloads and bounds
        const randomGPU = Math.floor(Math.random() * 25) + 72; // 72% to 97%
        const randomThroughput = Math.floor(Math.random() * 4000) + 12000; // 12GB to 16GB
        const randomActiveAgents = 1410 + Math.floor(Math.random() * 20); // 1410 to 1430
        const randomQueue = Math.floor(Math.random() * 15) + 5;

        const newPoint: TelemetryPoint = {
          timestamp: nextTimeStr,
          gpuUtil: Math.min(randomGPU, 100),
          throughput: randomThroughput,
          activeAgents: randomActiveAgents,
          queueDepth: randomQueue
        };

        const trimmed = [...prev.slice(1), newPoint];
        return trimmed;
      });

      // Randomly update agent performance indicators
      setAgents(prev => prev.map(agent => {
        if (agent.status === 'running') {
          const flux = Math.floor(Math.random() * 100 - 50);
          return {
            ...agent,
            tokensPerSec: Math.max(100, agent.tokensPerSec + flux),
            gpuUsage: Math.min(Math.max(agent.gpuUsage + (Math.random() > 0.5 ? 2 : -2), 65), 100)
          };
        }
        return agent;
      }));

    }, 5000);

    return () => clearInterval(streamInterval);
  }, []);

  // Handler: Toggle single connector status (active <-> idle <-> error)
  const handleToggleConnectorStatus = (id: string) => {
    setConnectors(prev => prev.map(c => {
      if (c.id === id) {
        let nextStatus: 'active' | 'idle' | 'error' = 'active';
        if (c.status === 'active') nextStatus = 'idle';
        else if (c.status === 'idle') nextStatus = 'error';
        
        // Create custom log matching telemetry guidelines
        const timestampStr = new Date().toISOString().split('T')[1].slice(0, 12);
        const newLog = {
          id: Date.now(),
          ts: timestampStr,
          type: 'CONNECTOR',
          msg: `Connector [${c.name}] status toggled to: ${nextStatus.toUpperCase()}`
        };
        setLogs(l => [newLog, ...l.slice(0, 30)]);
        
        return {
          ...c,
          status: nextStatus,
          latencyMs: nextStatus === 'active' ? Math.floor(Math.random() * 30) + 2 : 0,
          throughputKb: nextStatus === 'active' ? Math.floor(Math.random() * 4000) + 1000 : 0
        };
      }
      return c;
    }));
  };

  // Handler: Provision new connector badging
  const handleAddConnector = (newConnector: Partial<Connector>) => {
    const id = `c-${Date.now()}`;
    const fullConnector: Connector = {
      id,
      name: newConnector.name || 'Unnamed Pipeline',
      category: newConnector.category || 'API',
      status: 'active',
      latencyMs: newConnector.latencyMs || 5,
      throughputKb: newConnector.throughputKb || 1500,
      iconName: newConnector.iconName || 'Radio'
    };

    setConnectors(prev => [...prev, fullConnector]);

    // write log
    const timestampStr = new Date().toISOString().split('T')[1].slice(0, 12);
    setLogs(l => [{
      id: Date.now(),
      ts: timestampStr,
      type: 'PROVISION',
      msg: `Created pipeline node badge: ${fullConnector.name} (${fullConnector.category})`
    }, ...l.slice(0, 30)]);
  };

  // Handler: Modify node status on direct click inside canvas
  const handleModifyNodeStatus = (id: string, status: any) => {
    setNodes(prev => prev.map(n => n.id === id ? { ...n, status } : n));
  };

  // Handler: Modify node priority on selection inside canvas
  const handleModifyNodePriority = (id: string, priority: 'Critical' | 'Standard' | 'Background') => {
    setNodes(prev => prev.map(n => {
      if (n.id === id) {
        const timestampStr = new Date().toISOString().split('T')[1].slice(0, 12);
        let allocationMsg = '';
        if (priority === 'Critical') {
          allocationMsg = 'Allocated 95% dedicated compute limits. Peak scheduling priority active.';
        } else if (priority === 'Standard') {
          allocationMsg = 'Allocated 60% standard shared compute pool. Regular SLA scheduling.';
        } else {
          allocationMsg = 'Allocated 15% standby background compute pool. Cycles deprioritized.';
        }

        const newLog = {
          id: Date.now(),
          ts: timestampStr,
          type: 'PRIORITY',
          msg: `Node [${n.name}] priority set to ${priority.toUpperCase()} - ${allocationMsg}`
        };

        setLogs(l => [newLog, ...l.slice(0, 30)]);
        return { ...n, priority };
      }
      return n;
    }));
  };

  // Handler: Token Wave Execution
  const handleTriggerTokenWave = () => {
    // Flash all workflow links to active status!
    setLinks(prev => prev.map(l => ({ ...l, active: true })));
    
    // Simulate progression logs on each node
    const timestampStr = new Date().toISOString().split('T')[1].slice(0, 12);
    
    setLogs(prev => [
      {
        id: Date.now() + 1,
        ts: timestampStr,
        type: 'TOKEN_WAVE',
        msg: 'Initiated multi-agent dependency network traversal... NIM node firing.'
      },
      ...prev.slice(0, 25)
    ]);

    // After 2.5s turn off links or cascade completion
    setTimeout(() => {
      setLinks(prev => prev.map((l, idx) => {
        // activate actions completion at the end of path execution pipeline
        if (idx >= 3) {
          return { ...l, active: true };
        }
        return l;
      }));
    }, 1500);
  };

  // Handler: Engage Overclock on AI Agent
  const handleToggleOverclock = (agentId: string) => {
    setAgents(prev => prev.map(agent => {
      if (agent.id === agentId) {
        const isOverclocked = agent.gpuUsage >= 90;
        const targetGPU = isOverclocked ? 68 : 98; // restore or boost
        const targetTokens = isOverclocked ? agent.tokensPerSec / 1.8 : agent.tokensPerSec * 1.8;
        
        const timestampStr = new Date().toISOString().split('T')[1].slice(0, 12);
        setLogs(l => [{
          id: Date.now(),
          ts: timestampStr,
          type: 'OVERCLOCK',
          msg: `${agent.name} power envelope aligned to: ${isOverclocked ? '700W SXM' : 'EIGHT-CLUSTER BOOST'}`
        }, ...l.slice(0, 30)]);

        return {
          ...agent,
          gpuUsage: Math.floor(targetGPU),
          tokensPerSec: Math.floor(targetTokens)
        };
      }
      return agent;
    }));
  };

  // Handler: General internal terminal logs append helper
  const handleAddNewManualLog = (msg: string, type: string) => {
    const timestampStr = new Date().toISOString().split('T')[1].slice(0, 12);
    setLogs(l => [{
      id: Date.now(),
      ts: timestampStr,
      type: type.toUpperCase(),
      msg
    }, ...l.slice(0, 30)]);
  };

  // Render dedicated auth pages separately so they appear as full pages
  if (activeTab === 'signin') {
    return <SignIn onSignIn={handleSignIn} onSwitchToSignUp={() => setActiveTab('signup')} />;
  }

  if (activeTab === 'signup') {
    return <SignUp onSignUp={handleSignUp} onSwitchToSignIn={() => setActiveTab('signin')} />;
  }

  return (
    <div 
      id="flowtrex-dashboard"
      className="min-h-screen bg-[#060606] text-[#e8e7e7] flex flex-col md:flex-row font-sans selection:bg-[#e7000b] selection:text-[#060606]"
    >
      {/* 1. Sidebar Nav */}
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        mobileOpen={mobileOpen} 
        setMobileOpen={setMobileOpen} 
      />

      {/* 2. Main Content Frame */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Header Bar */}
        <Header activeAgentsCount={1420} userEmail={userEmail} setActiveTab={setActiveTab} onSignOut={handleSignOut} />

        {/* Dynamic Inner Tab Router Container */}
        <main ref={mainRef} className="p-4 sm:p-6 space-y-6 flex-1 max-w-[1700px] w-full mx-auto">
          {activeTab === 'agents' && (
            <div className="space-y-6">
              {/* Top Row: Central Canvas (B) & Connections matrix (A) */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-5 items-stretch">
                <div className="xl:col-span-8 flex flex-col">
                  <ProcessCanvas 
                    nodes={nodes} 
                    links={links} 
                    agents={agents} 
                    onTriggerToken={handleTriggerTokenWave}
                    onModifyNodeStatus={handleModifyNodeStatus}
                    onModifyNodePriority={handleModifyNodePriority}
                  />
                </div>
                <div className="xl:col-span-4 flex flex-col">
                  <IntegrationMatrix 
                    connectors={connectors} 
                    onToggleStatus={handleToggleConnectorStatus} 
                    onAddStream={handleAddConnector}
                  />
                </div>
              </div>

              {/* Middle Row: Massive Interactive Telemetry metrics with Recharts area chart */}
              <div>
                <InfrastructureTelemetry 
                  telemetryData={telemetryData} 
                  activeAgentsCount={1420}
                />
              </div>

              {/* Bottom Row: Core Schedulers (Agents) oversee and the Live Direct Console */}
              <div>
                <AgentMatrixView 
                  agents={agents} 
                  onToggleStatus={(id) => {
                    setAgents(prev => prev.map(a => a.id === id ? { ...a, status: a.status === 'running' ? 'idle' : 'running' } : a));
                  }}
                  onOverclock={handleToggleOverclock}
                  logs={logs}
                  onAddLog={handleAddNewManualLog}
                />
              </div>
            </div>
          )}

          {activeTab === 'integrations' && (
            <div className="space-y-6 animate-fadeIn">
              {/* Full view Integration matrix expanded with custom options */}
              <div className="p-4 bg-neutral-950/60 border border-neutral-900/60 rounded-lg font-mono text-[10px] uppercase text-neutral-500 tracking-wider">
                PORTAL ROOT: INTEGRATION HUB MANAGER -- OPERATING AT THE AEREAL NETWORK LAYER
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
                <div className="lg:col-span-2">
                  <IntegrationMatrix 
                    connectors={connectors} 
                    onToggleStatus={handleToggleConnectorStatus} 
                    onAddStream={handleAddConnector}
                  />
                </div>

                <div className="bg-[#0a0a0a] border border-[#e7000b]/10 rounded-lg p-5 relative">
                  <div className="absolute inset-0 telemetry-grid opacity-[0.25] pointer-events-none rounded-lg"></div>
                  
                  <div className="relative z-10 flex items-center gap-1.5 border-b border-[#121212] pb-3 mb-4">
                    <Database className="h-4 w-4 text-[#e7000b]" />
                    <h3 className="font-display font-semibold text-xs tracking-wider uppercase text-neutral-200">
                      INTEGRATION SCHEDULER AGENTS
                    </h3>
                  </div>

                  <div className="relative z-10 space-y-4 font-mono text-[11px] text-neutral-400">
                    <p className="normal-case leading-relaxed">
                      Every connector displayed acts as a highly optimized network VM path. Active nodes dynamically bind transactions and route payloads through the NVIDIA NIM compliance nodes for deep analysis.
                    </p>

                    <div className="bg-black/40 border border-neutral-900/60 p-3.5 space-y-3 rounded-lg">
                      <div className="text-[10px] text-[#e7000b] font-bold uppercase">SLA Threshold Safeguards</div>
                      
                      <div className="flex justify-between">
                        <span>Max ERP Queue Depth:</span>
                        <span className="text-[#e8e7e7] font-semibold">120 ms</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Database Sync Pacing:</span>
                        <span className="text-emerald-500 font-bold">1ms Realtime-WAL</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Aerial spectral drift:</span>
                        <span className="text-[#e8e7e7]">{"< 0.02 ppm"}</span>
                      </div>
                    </div>

                    <div className="p-3 bg-neutral-950/40 border border-neutral-900/60 rounded-lg flex items-center gap-2">
                      <div className="h-2 w-2 rounded-full bg-emerald-500 animate-ping"></div>
                      <span className="text-[10px] uppercase text-emerald-500 font-semibold">
                        STREAM ALLOCATION BALANCED: RESILIENT
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'analytics' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-4 bg-neutral-950/60 border border-neutral-900/60 rounded-lg font-mono text-[10px] uppercase text-neutral-500 tracking-wider">
                PORTAL ROOT: SYSTEM TELEMETRY LOGGER -- 5-SECOND POLLING CYCLE ACTIVE
              </div>

              <InfrastructureTelemetry 
                telemetryData={telemetryData} 
                activeAgentsCount={1420}
              />
              
              <div className="bg-[#0a0a0a] border border-[#e7000b]/10 p-5 rounded-lg">
                <div className="flex items-center gap-1.5 mb-3">
                  <Activity className="h-4 w-4 text-[#e7000b]" />
                  <span className="font-display font-bold text-xs uppercase text-neutral-200">HISTORICAL EVENTS STREAM ({logs.length} ACTIVE)</span>
                </div>

                <div className="bg-black/40 border border-neutral-900 p-4 font-mono text-[11px] space-y-2.5 max-h-[300px] overflow-y-auto rounded-lg">
                  {logs.map((log) => (
                    <div key={log.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-1 border-b border-neutral-900/30 pb-2">
                      <div className="flex items-start gap-1.5">
                        <span className="text-[#e7000b] shrink-0 font-bold">[{log.ts}]</span>
                        <span className="px-1.5 py-0.2 bg-[#120001] border border-[#e7000b]/20 text-[#e7000b] text-[9px] uppercase font-bold shrink-0 mt-0.5 rounded-md">
                          {log.type}
                        </span>
                        <span className="text-[#e8e7e7] ml-2 normal-case leading-relaxed">{log.msg}</span>
                      </div>
                      <span className="text-[9px] text-neutral-600 uppercase shrink-0">H100 Core Node Verified</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'compute' && (
            <div className="space-y-6 animate-fadeIn">
              <div className="p-4 bg-neutral-950/60 border border-neutral-900/60 rounded-lg font-mono text-[10px] uppercase text-neutral-500 tracking-wider">
                PORTAL ROOT: CLUSTER HARDWARE CORES TUNER
              </div>

              <ControlPanel 
                agents={agents} 
                telemetryData={telemetryData} 
                onOverclockToggle={handleToggleOverclock}
              />
            </div>
          )}
        </main>

        {/* Global Footer Command Ribbon */}
        <footer className="border-t border-[#121212] bg-[#060606] px-6 py-3 font-mono text-[10px] text-neutral-500 flex flex-col sm:flex-row sm:items-center justify-between gap-2 z-10">
          <div>
            <span>SYSTEM SIGNATURE hash:</span>
            <span className="text-neutral-400 font-semibold ml-1 selection:bg-neutral-800">0x8B...7FA2</span>
          </div>
          <div>
            <span>AUTONOMOUS PIPELINE FRAMEWORK v2.48 © {new Date().getFullYear()} FLOWTREX.ONE</span>
          </div>
          <div>
            <span className="text-neutral-400 hover:text-[#e7000b] transition-colors cursor-pointer">
              [DISCHARGE TELEMETRY CORES EXPORT]
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
