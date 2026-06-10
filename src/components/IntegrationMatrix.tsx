import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import * as Icons from 'lucide-react';
import { Connector } from '../types';

interface IntegrationMatrixProps {
  connectors: Connector[];
  onToggleStatus: (id: string) => void;
  onAddStream: (connector: Partial<Connector>) => void;
}

export default function IntegrationMatrix({ connectors, onToggleStatus, onAddStream }: IntegrationMatrixProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [showAddNew, setShowAddNew] = useState(false);
  const [newName, setNewName] = useState('');
  const [newCat, setNewCat] = useState<'CRM' | 'ERP' | 'DB' | 'Cloud Infra' | 'API'>('API');

  const categories = ['ALL', 'CRM', 'ERP', 'DB', 'Cloud Infra', 'API'];

  const filteredConnectors = selectedCategory === 'ALL' 
    ? connectors 
    : connectors.filter(c => c.category === selectedCategory);

  // Helper to render lucide icon dynamically
  const renderIcon = (iconName: string) => {
    const IconComponent = (Icons as any)[iconName] || Icons.Radio;
    return <IconComponent className="h-4 w-4 text-[#e8e7e7]" />;
  };

  const handleAddNewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim()) return;

    // determine icon based on category
    let icon = 'Radio';
    if (newCat === 'CRM') icon = 'Users';
    else if (newCat === 'ERP') icon = 'BarChart3';
    else if (newCat === 'DB') icon = 'Database';
    else if (newCat === 'Cloud Infra') icon = 'Cloud';

    onAddStream({
      name: newName,
      category: newCat,
      status: 'active',
      latencyMs: Math.floor(Math.random() * 50) + 2,
      throughputKb: Math.floor(Math.random() * 2000) + 500,
      iconName: icon
    });

    setNewName('');
    setShowAddNew(false);
  };

  return (
    <div 
      id="widget-integration-matrix" 
      className="bg-[#0a0a0a] border border-[#e7000b]/10 glow-border rounded-lg p-5 relative overflow-hidden h-full flex flex-col"
    >
      {/* Background Matrix Grids */}
      <div className="absolute inset-0 telemetry-grid opacity-[0.4] pointer-events-none"></div>

      {/* Header telemetry tag */}
      <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5 border-b border-[#121212] pb-3">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-1.5 w-1.5 bg-[#e7000b] rounded-full animate-pulse"></span>
            <h2 className="font-display font-semibold text-sm tracking-wider uppercase text-[#e8e7e7]">
              INTEGRATION MATRIX
            </h2>
          </div>
          <p className="text-[10px] font-mono text-neutral-500 mt-0.5">AUTONOMOUS CONNECTOR GRID</p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex items-center flex-wrap gap-1 bg-black/40 border border-neutral-900 p-0.5 rounded-lg">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-2 py-0.5 rounded-md text-[9px] font-mono tracking-tighter transition-all duration-200 ${
                selectedCategory === cat
                  ? 'bg-[#e7000b] text-[#e8e7e7] font-semibold'
                  : 'text-neutral-500 hover:text-[#e8e7e7] hover:bg-neutral-950'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="relative z-10 space-y-3 flex-1 flex flex-col justify-between">
        {/* Connector Badge Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          <AnimatePresence mode="popLayout">
            {filteredConnectors.map((connector) => {
              const isStreaming = connector.status === 'active';
              const isError = connector.status === 'error';

              return (
                <motion.div
                  key={connector.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.2 }}
                  onClick={() => onToggleStatus(connector.id)}
                  className={`p-3 border rounded-lg transition-all duration-300 relative group cursor-pointer ${
                    isStreaming 
                      ? 'bg-neutral-950 border-[#e7000b]/20 hover:border-[#e7000b]' 
                      : isError 
                        ? 'bg-[#180001] border-red-900/40' 
                        : 'bg-[#060606] border-neutral-900 hover:border-neutral-800'
                  }`}
                  id={`connector-node-${connector.id}`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-2.5">
                      {/* Ring indicator showing real-time stream active states */}
                      <div className="relative">
                        {isStreaming && (
                          <span className="absolute -inset-1.5 rounded-full border border-[#e7000b] opacity-40 animate-ping"></span>
                        )}
                        <div className={`h-8 w-8 rounded-lg flex items-center justify-center border transition-all ${
                          isStreaming 
                            ? 'bg-[#0f0203] border-[#e7000b]/40' 
                            : isError 
                              ? 'bg-[#3b0002] border-red-500/20' 
                              : 'bg-[#121212] border-neutral-800'
                        }`}>
                          {renderIcon(connector.iconName)}
                        </div>
                        {/* Little absolute status indicator */}
                        <span className={`absolute -bottom-0.5 -right-0.5 h-2 w-2 rounded-full border border-black ${
                          isStreaming 
                            ? 'bg-emerald-500' 
                            : isError 
                              ? 'bg-[#e7000b] animate-pulse' 
                              : 'bg-neutral-600'
                        }`} />
                      </div>

                      <div>
                        <div className="text-xs font-semibold text-[#e8e7e7] group-hover:text-[#e7000b] transition-colors leading-tight">
                          {connector.name}
                        </div>
                        <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-wide mt-0.5">
                          {connector.category}
                        </div>
                      </div>
                    </div>

                    <div className="text-right font-mono text-[9px]">
                      {isStreaming ? (
                        <>
                          <div className="text-[#e7000b] font-semibold">{connector.latencyMs}ms</div>
                          <div className="text-neutral-400 mt-0.5">{connector.throughputKb >= 1000 ? `${(connector.throughputKb/1000).toFixed(1)}MB/s` : `${connector.throughputKb}kb/s`}</div>
                        </>
                      ) : isError ? (
                        <div className="text-[#e7000b] font-bold uppercase tracking-wider animate-pulse">FAULT</div>
                      ) : (
                        <div className="text-neutral-600 font-medium">OFFLINE</div>
                      )}
                    </div>
                  </div>

                  {/* Interactive toggle hint overlay */}
                  <div className="absolute inset-x-0 bottom-0 text-[8px] font-mono text-[#e7000b] text-center bg-black/85 py-0.5 opacity-0 group-hover:opacity-100 transition-opacity uppercase tracking-widest rounded-b-lg">
                    Click to Toggle State
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Quick action: Create a connector */}
        <div>
          {showAddNew ? (
            <form onSubmit={handleAddNewSubmit} className="bg-neutral-950 p-3 border border-neutral-900 rounded-lg mt-2 space-y-3">
              <div className="text-[10px] font-mono text-[#e7000b] uppercase tracking-wider font-bold">Initialize Connector Node</div>
              <div className="space-y-1.5">
                <label className="block text-[9px] font-mono text-neutral-400">CONNECTOR NAME</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Postgres Warehouse"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-[#060606] text-xs text-[#e8e7e7] border border-neutral-800 focus:border-[#e7000b] focus:outline-none p-2 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="block text-[9px] font-mono text-neutral-400 mb-1">CATEGORY</label>
                  <select
                    value={newCat}
                    onChange={(e: any) => setNewCat(e.target.value)}
                    className="w-full bg-[#060606] text-[10px] text-[#e8e7e7] border border-neutral-800 focus:border-[#e7000b] focus:outline-none p-1.5 rounded-lg"
                  >
                    <option value="API">API</option>
                    <option value="CRM">CRM</option>
                    <option value="ERP">ERP</option>
                    <option value="DB">DB</option>
                    <option value="Cloud Infra">Cloud Infra</option>
                  </select>
                </div>

                <div className="flex items-end gap-1.5">
                  <button
                    type="submit"
                    className="flex-1 bg-[#e7000b] hover:bg-red-700 text-xs text-white p-1.5 cursor-pointer font-bold transition-all rounded-lg"
                  >
                    INIT
                  </button>
                  <button
                    type="button"
                    onClick={() => setShowAddNew(false)}
                    className="bg-neutral-900 hover:bg-neutral-800 border border-neutral-800 text-[10px] text-neutral-400 p-1.5 transition-all rounded-lg"
                  >
                    CANCEL
                  </button>
                </div>
              </div>
            </form>
          ) : (
            <button
              onClick={() => setShowAddNew(true)}
              className="w-full mt-1.5 bg-neutral-950 hover:bg-neutral-900 py-3 text-center text-[10px] font-mono text-neutral-400 tracking-wider hover:text-[#e7000b] border border-dashed border-neutral-800 hover:border-[#e7000b]/40 transition-all rounded-lg uppercase cursor-pointer"
            >
              + Provision Connected Pipeline Badging
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
