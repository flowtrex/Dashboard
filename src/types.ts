export type ActiveTab = 'agents' | 'integrations' | 'analytics' | 'compute' | 'signin' | 'signup';

export interface AIAgent {
  id: string;
  name: string;
  role: string;
  status: 'idle' | 'running' | 'waiting' | 'failed';
  currentTask: string;
  gpuUsage: number;
  memoryUsage: number;
  tokensPerSec: number;
  lastActive: string;
}

export interface Connector {
  id: string;
  name: string;
  category: 'CRM' | 'ERP' | 'DB' | 'Cloud Infra' | 'API';
  status: 'active' | 'idle' | 'error';
  latencyMs: number;
  throughputKb: number;
  iconName: string;
}

export interface TelemetryPoint {
  timestamp: string;
  gpuUtil: number;
  throughput: number;
  activeAgents: number;
  queueDepth: number;
}

export interface WorkflowNode {
  id: string;
  name: string;
  type: 'trigger' | 'agent' | 'nim' | 'action';
  status: 'active' | 'idle' | 'waiting' | 'success';
  x: number;
  y: number;
  progress: number;
  priority: 'Critical' | 'Standard' | 'Background';
}

export interface WorkflowLink {
  source: string;
  target: string;
  active: boolean;
}
