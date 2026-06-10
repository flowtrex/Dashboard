import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Radio, 
  Cpu, 
  Layers, 
  Activity, 
  Database,
  Menu,
  X,
  Zap,
  ChevronRight
} from 'lucide-react';
import { ActiveTab } from '../types';

interface SidebarProps {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  mobileOpen: boolean;
  setMobileOpen: (open: boolean) => void;
}

export default function Sidebar({ activeTab, setActiveTab, mobileOpen, setMobileOpen }: SidebarProps) {
  const menuItems = [
    { id: 'agents' as ActiveTab, name: 'Agent Matrix', icon: Cpu, desc: 'Core node controller' },
    { id: 'integrations' as ActiveTab, name: 'Integration Hub', icon: Database, desc: 'Service connectors' },
    { id: 'analytics' as ActiveTab, name: 'Pipeline Analytics', icon: Activity, desc: 'Real-time throughput' },
    { id: 'compute' as ActiveTab, name: 'Compute Allocation', icon: Layers, desc: 'GPU cluster tuning' },
  ];

  return (
    <>
      {/* Mobile Header Menu Button */}
      <div className="md:hidden fixed top-4 left-4 z-50">
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="p-2 border border-[#e7000b]/20 rounded-lg bg-[#0a0a0a] text-[#e8e7e7] focus:outline-none shadow-lg shadow-[#e7000b]/5"
          id="mobile-menu-btn"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Desktop Sidebar (Permanent Column) */}
      <div 
        id="desktop-sidebar-container"
        className="hidden md:flex flex-col w-72 h-screen border-r border-[#121212] bg-[#060606] text-[#e8e7e7] shrink-0 sticky top-0"
      >
        <div className="p-6 border-b border-[#121212] flex items-center justify-between">
          <img src="/images/logo.svg" alt="FlowTrex Logo" className="h-20 mx-auto mb-6" />
        </div>

        <div className="flex-1 px-4 py-8 space-y-2">
          <div className="px-2 mb-4">
            <span className="text-[10px] font-mono tracking-widest text-neutral-600 font-bold uppercase">
              Operational Scope
            </span>
          </div>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const isActive = activeTab === item.id;
              const IconComp = item.icon;

              return (
                <button
                   key={item.id}
                   onClick={() => setActiveTab(item.id)}
                   id={`nav-item-${item.id}`}
                   className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-300 relative text-left group ${
                     isActive 
                       ? 'bg-gradient-to-r from-[#1c0103]/60 to-[#0a0a0a] border border-[#e7000b]/20 text-[#e8e7e7]' 
                       : 'hover:bg-[#0a0a0a] hover:text-[#e8e7e7] text-neutral-400 border border-transparent'
                   }`}
                >
                  <div className="flex items-center gap-3">
                    <IconComp className={`h-4.5 w-4.5 shrink-0 transition-colors ${isActive ? 'text-[#e7000b]' : 'text-neutral-500 group-hover:text-neutral-200'}`} />
                    <div>
                      <div className="font-sans font-medium text-sm tracking-tight">{item.name}</div>
                      <div className="text-[10px] font-mono text-neutral-500 font-normal mt-0.5">{item.desc}</div>
                    </div>
                  </div>
                  <ChevronRight className={`h-4 w-4 opacity-0 group-hover:opacity-100 transition-all text-[#e7000b]/70 ${isActive ? 'opacity-100 text-[#e7000b] translate-x-1' : ''}`} />
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer Meta */}
        <div className="p-6 border-t border-[#121212] bg-[#0a0a0a]/40 font-mono text-[10px]">
          <div className="flex justify-between text-neutral-500 mb-1.5">
            <span>Uptime:</span>
            <span className="text-neutral-300 font-medium">99.9997%</span>
          </div>
          <div className="flex justify-between text-neutral-500 mb-1.5">
            <span>Server:</span>
            <span className="text-neutral-300 font-medium">NVIDIA DGX-H100</span>
          </div>
          <div className="flex justify-between text-neutral-500">
            <span>Deployment:</span>
            <span className="text-emerald-500 font-bold flex items-center gap-1">
              <span className="h-1 w-1 bg-emerald-500 rounded-full inline-block animate-ping"></span>
              SECURE
            </span>
          </div>
        </div>
      </div>

      {/* Mobile Slide-out Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.6 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileOpen(false)}
              className="md:hidden fixed inset-0 z-40 bg-black/80"
              id="mobile-drawer-backdrop"
            />
            {/* Panel */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="md:hidden fixed top-0 bottom-0 left-0 w-80 z-45 bg-[#0a0a0a] border-r border-[#e7000b]/20 flex flex-col p-6 text-[#e8e7e7]"
              id="mobile-drawer-panel"
            >
              <img src="/images/logo.svg" alt="FlowTrex Logo" className="h-20 mx-auto mb-6" />

              <div className="flex-1 py-8 space-y-1">
                <div className="px-2 mb-4">
                  <span className="text-[10px] font-mono tracking-widest text-[#525252] font-bold uppercase">
                    Control Portals
                  </span>
                </div>
                <nav className="space-y-2">
                  {menuItems.map((item) => {
                    const isActive = activeTab === item.id;
                    const IconComp = item.icon;

                    return (
                      <button
                        key={item.id}
                        onClick={() => {
                          setActiveTab(item.id);
                          setMobileOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-4 py-3 rounded-lg transition-all duration-200 relative text-left ${
                          isActive 
                            ? 'bg-gradient-to-r from-[#1c0103]/60 to-[#0a0a0a] border border-[#e7000b]/20 text-[#e8e7e7]' 
                            : 'hover:bg-[#121212] text-[#a3a3a3]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <IconComp className={`h-5 w-5 ${isActive ? 'text-[#e7000b]' : 'text-neutral-500'}`} />
                          <div>
                            <div className="font-sans font-medium text-sm">{item.name}</div>
                            <div className="text-[10px] font-mono text-neutral-500 mt-0.5">{item.desc}</div>
                          </div>
                        </div>
                        <ChevronRight className={`h-4 w-4 text-[#e7000b] ${isActive ? 'opacity-100' : 'opacity-30'}`} />
                      </button>
                    );
                  })}
                </nav>
              </div>

              <div className="p-4 border-t border-[#121212] font-mono text-[10px] space-y-1 text-neutral-500">
                <div className="flex justify-between">
                  <span>Engine:</span>
                  <span className="text-neutral-300">Aerial SDK Edge</span>
                </div>
                <div className="flex justify-between">
                  <span>Secure link:</span>
                  <span className="text-emerald-500">ONLINE</span>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
