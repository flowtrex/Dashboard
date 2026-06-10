import React from 'react';
import { 
  ShieldCheck, 
  Activity, 
  User, 
  Terminal, 
  Server,
  Bell
} from 'lucide-react';
import { ActiveTab } from '../types';

interface HeaderProps {
  userEmail?: string | null;
  activeAgentsCount?: number;
  setActiveTab?: (tab: ActiveTab) => void;
  onSignOut?: () => void;
}

export default function Header({ userEmail, activeAgentsCount = 1420, setActiveTab, onSignOut }: HeaderProps) {
  const formattedEmail = (userEmail || 'guest').split('@')[0].toUpperCase();

  return (
    <header 
      id="global-command-header"
      className="border-b border-[#121212] bg-[#060606] px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 sticky top-0 z-30"
    >
      {/* Platform Scope & Status */}
      <div className="flex items-center gap-3.5 pl-10 md:pl-0">
        <div className="flex items-center gap-2">
          {/* Animated Glowing Heartbeat Indicator */}
          <div className="relative flex items-center justify-center h-2.5 w-2.5">
            <span className="absolute inline-flex h-full w-full rounded-full bg-[#e7000b] opacity-75 animate-ping"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#e70e17] pulse-glow"></span>
          </div>
          <span className="text-[11px] font-mono tracking-widest text-[#a3a3a3]">
            SYSTEM:
          </span>
          <span className="text-[11px] font-mono font-bold tracking-wider text-emerald-500 flex items-center gap-1">
            OPERATIONAL
          </span>
        </div>
        <div className="hidden sm:inline-block h-3 w-[1px] bg-neutral-800"></div>
        <div className="hidden sm:flex items-center gap-1.5 font-mono text-[11px] text-neutral-500">
          <Server className="h-3 w-3 text-[#e7000b]/60" />
          <span>H100 Node #A4-01</span>
        </div>
      </div>

      {/* Global Telemetry Metrics & Architect Profile */}
      <div className="flex items-center flex-wrap gap-4 sm:gap-6 ml-auto">
        {/* Dynamic Telemetry Metric */}
        <div className="flex items-center gap-2 border-r border-[#121212] pr-4 sm:pr-6">
          <Terminal className="h-4 w-4 text-[#e7000b]/80" />
          <div>
            <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider leading-none">Active Flows</div>
            <div className="text-sm font-display font-bold text-[#e8e7e7] leading-tight">
              {activeAgentsCount.toLocaleString()}
            </div>
          </div>
        </div>

        {/* Sync Status Badge */}
        <div className="hidden lg:flex items-center gap-2 bg-[#0a0a0a]/80 border border-[#e7000b]/15 rounded-lg px-2.5 py-1.4 text-[10px] font-mono text-neutral-300">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
          <span>SECURE PROTOCOL V1.28</span>
        </div>

        {/* User Architect profile */}
        <div className="flex items-center gap-3">
          {userEmail && (
            <>
              <div 
                id="architect-badge"
                className="flex items-center gap-2.5 bg-neutral-950 px-3 py-1.5 rounded-lg border border-neutral-900"
              >
                <div className="h-6 w-6 rounded-full bg-[radial-gradient(circle_at_center,#e7000b_0%,transparent_100%)] border border-[#e7000b]/40 flex items-center justify-center">
                  <User className="h-3.5 w-3.5 text-[#e8e7e7]" />
                </div>
                <div className="text-right">
                  <div className="text-[9px] font-mono text-neutral-500 leading-none">ARCHITECT</div>
                  <div 
                    className="text-xs font-semibold text-[#e8e7e7] tracking-tight hover:text-[#e7000b] transition-colors cursor-pointer"
                    title={userEmail}
                  >
                    {formattedEmail}
                  </div>
                </div>
              </div>

              <button
                onClick={onSignOut}
                className="px-3 py-1 rounded-md border border-neutral-800 text-sm font-semibold text-neutral-300 hover:text-[#e7000b] transition-colors"
              >
                Sign out
              </button>
            </>
          )}

          <button className="p-2 bg-[#0a0a0a]/80 hover:bg-neutral-900 border border-neutral-800 rounded-lg text-[#a3a3a3] hover:text-[#e7000b] transition-colors relative">
            <Bell className="h-4 w-4" />
            <span className="absolute top-1.5 right-1.5 h-1.5 w-1.5 bg-[#e7000b] rounded-full"></span>
          </button>
        </div>
      </div>
    </header>
  );
}
