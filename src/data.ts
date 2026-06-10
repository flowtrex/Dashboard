import { AIAgent, Connector, TelemetryPoint, WorkflowNode, WorkflowLink } from './types';

export const INITIAL_AGENTS: AIAgent[] = [
  {
    id: 'agent-1',
    name: 'Orchestrator Prime',
    role: 'Root Coordinator',
    status: 'running',
    currentTask: 'Routing SAP transaction tokens to NIM microservices',
    gpuUsage: 78,
    memoryUsage: 89,
    tokensPerSec: 1420,
    lastActive: 'Just now'
  },
  {
    id: 'agent-2',
    name: 'NVIDIA NIM Analyzer',
    role: 'LLM Reasoning Node',
    status: 'running',
    currentTask: 'Generating compliance checks on financial payloads',
    gpuUsage: 94,
    memoryUsage: 92,
    tokensPerSec: 3250,
    lastActive: 'Just now'
  },
  {
    id: 'agent-3',
    name: 'Aerial-RF-Optimizer',
    role: '5G Telemetry Agent',
    status: 'running',
    currentTask: 'Optimizing RAN scheduling parameters (Aerial SDK)',
    gpuUsage: 82,
    memoryUsage: 65,
    tokensPerSec: 940,
    lastActive: '5s ago'
  },
  {
    id: 'agent-4',
    name: 'ERP Data Miner',
    role: 'Structure Extractor',
    status: 'idle',
    currentTask: 'Awaiting webhook trigger from Oracle ERP',
    gpuUsage: 0,
    memoryUsage: 34,
    tokensPerSec: 0,
    lastActive: '2m ago'
  },
  {
    id: 'agent-5',
    name: 'CyberSec Sentinel',
    role: 'Autonomous Guard',
    status: 'waiting',
    currentTask: 'Inspecting SSL handshake telemetry anomalies',
    gpuUsage: 12,
    memoryUsage: 45,
    tokensPerSec: 420,
    lastActive: '12s ago'
  },
  {
    id: 'agent-6',
    name: 'Database Syncer',
    role: 'Postgres replication',
    status: 'running',
    currentTask: 'Syncing write-ahead logs to Cloud SQL database',
    gpuUsage: 45,
    memoryUsage: 58,
    tokensPerSec: 720,
    lastActive: 'Just now'
  }
];

export const INITIAL_CONNECTORS: Connector[] = [
  { id: 'c-1', name: 'Salesforce CRM', category: 'CRM', status: 'active', latencyMs: 24, throughputKb: 240, iconName: 'Users' },
  { id: 'c-2', name: 'SAP S/4HANA', category: 'ERP', status: 'active', latencyMs: 42, throughputKb: 1890, iconName: 'BarChart3' },
  { id: 'c-3', name: 'PostgreSQL DB', category: 'DB', status: 'active', latencyMs: 4, throughputKb: 4500, iconName: 'Database' },
  { id: 'c-4', name: 'NVIDIA NIM Cluster', category: 'Cloud Infra', status: 'active', latencyMs: 8, throughputKb: 12400, iconName: 'Cpu' },
  { id: 'c-5', name: 'AWS S3 Storage', category: 'Cloud Infra', status: 'active', latencyMs: 16, throughputKb: 6200, iconName: 'Cloud' },
  { id: 'c-6', name: 'Slack Stream API', category: 'API', status: 'idle', latencyMs: 0, throughputKb: 0, iconName: 'MessageSquare' },
  { id: 'c-7', name: 'Oracle ERP Cloud', category: 'ERP', status: 'error', latencyMs: 145, throughputKb: 0, iconName: 'FileSpreadsheet' },
  { id: 'c-8', name: 'Aerial SDK Service', category: 'API', status: 'active', latencyMs: 2, throughputKb: 15400, iconName: 'Wifi' }
];

export const INITIAL_NODES: WorkflowNode[] = [
  { id: 'node-trigger', name: 'SAP ERP Trigger', type: 'trigger', status: 'success', x: 80, y: 150, progress: 100, priority: 'Standard' },
  { id: 'node-orchestrator', name: 'Orchestrator Prime', type: 'agent', status: 'active', x: 260, y: 150, progress: 65, priority: 'Critical' },
  { id: 'node-nim-inference', name: 'NVIDIA NIM (Llama-3-70B)', type: 'nim', status: 'active', x: 460, y: 80, progress: 85, priority: 'Critical' },
  { id: 'node-aerial-telemetry', name: 'Aerial SDK RF Edge', type: 'nim', status: 'active', x: 460, y: 220, progress: 40, priority: 'Standard' },
  { id: 'node-action-publish', name: 'AWS Cloud Sync', type: 'action', status: 'idle', x: 670, y: 150, progress: 0, priority: 'Background' }
];

export const INITIAL_LINKS: WorkflowLink[] = [
  { source: 'node-trigger', target: 'node-orchestrator', active: true },
  { source: 'node-orchestrator', target: 'node-nim-inference', active: true },
  { source: 'node-orchestrator', target: 'node-aerial-telemetry', active: true },
  { source: 'node-nim-inference', target: 'node-action-publish', active: false },
  { source: 'node-aerial-telemetry', target: 'node-action-publish', active: false }
];

export const INITIAL_TELEMETRY: TelemetryPoint[] = [
  { timestamp: '04:00', gpuUtil: 68, throughput: 11200, activeAgents: 1220, queueDepth: 8 },
  { timestamp: '04:05', gpuUtil: 72, throughput: 11800, activeAgents: 1250, queueDepth: 12 },
  { timestamp: '04:10', gpuUtil: 84, throughput: 12400, activeAgents: 1280, queueDepth: 15 },
  { timestamp: '04:15', gpuUtil: 79, throughput: 12100, activeAgents: 1310, queueDepth: 10 },
  { timestamp: '04:20', gpuUtil: 91, throughput: 13900, activeAgents: 1350, queueDepth: 22 },
  { timestamp: '04:25', gpuUtil: 95, throughput: 14800, activeAgents: 1390, queueDepth: 25 },
  { timestamp: '04:30', gpuUtil: 89, throughput: 14100, activeAgents: 1410, queueDepth: 18 },
  { timestamp: '04:35', gpuUtil: 93, throughput: 15100, activeAgents: 1420, queueDepth: 14 }
];

export const TELESCOPIC_LOGS = [
  { id: 1, ts: '04:40:12.103', type: 'SYSTEM', msg: 'Core scheduling thread warm-boot complete on sub-nodes.' },
  { id: 2, ts: '04:40:14.241', type: 'ORCHESTRATION', msg: 'Dispatched SAP Transaction Bundle ID #94812 to NIM Cluster.' },
  { id: 3, ts: '04:40:15.902', type: 'NVIDIA NIM', msg: 'Warm inference token pool allocated successfully [Latency: 8ms].' },
  { id: 4, ts: '04:40:17.004', type: 'AERIAL SDK', msg: 'Demodulated high-throughput RAN scheduler stream for 32 active UEs.' },
  { id: 5, ts: '04:40:19.452', type: 'ROUTING', msg: 'Token serialization complete. Target: S3 Cluster Bucket. (35.2 MB/s)' },
  { id: 6, ts: '04:40:21.011', type: 'STABILIZER', msg: 'System resonance check optimal. Sync state: Greenfield.' }
];
