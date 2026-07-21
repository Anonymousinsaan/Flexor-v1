import React, { useState } from "react";
import { FlexorProvider, useFlexor } from "./context/FlexorContext";
import { Dashboard } from "./components/Dashboard";
import { OmniRouteGenerator } from "./components/OmniRouteGenerator";
import { TimelineEditor } from "./components/TimelineEditor";
import { MediaLibrary } from "./components/MediaLibrary";
import { AnalyticsMonitor } from "./components/AnalyticsMonitor";
import { DatabaseExplorer } from "./components/DatabaseExplorer";
import { Settings } from "./components/Settings";

import {
  Video,
  Sparkles,
  Scissors,
  Film,
  BarChart3,
  Database,
  Settings as SettingsIcon,
  Coins,
  Key,
  Shield,
  Menu,
  X,
  LogOut,
  User,
  Activity
} from "lucide-react";

const NavigationRail: React.FC<{ activeTab: string; setActiveTab: (tab: string) => void }> = ({
  activeTab,
  setActiveTab
}) => {
  const { logout, user, credits } = useFlexor();

  const MENU_ITEMS = [
    { id: "workspace", label: "Workspace Dashboard", icon: Video },
    { id: "generator", label: "Script Generator", icon: Sparkles },
    { id: "timeline", label: "Timeline Editor", icon: Scissors },
    { id: "media", label: "Media Library", icon: Film },
    { id: "analytics", label: "Analytics (Neon)", icon: BarChart3 },
    { id: "database", label: "Database Schema", icon: Database },
    { id: "settings", label: "Settings", icon: SettingsIcon }
  ];

  return (
    <div className="flex flex-col h-full justify-between p-4" id="sidebar-navigation">
      {/* Brand Label */}
      <div className="space-y-6">
        <div className="flex items-center gap-2.5 px-2">
          <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-400 to-emerald-400 flex items-center justify-center shadow-lg shadow-cyan-950/40 relative">
            <span className="text-slate-950 text-lg font-black tracking-tighter">F</span>
            <div className="absolute -inset-1 bg-cyan-400/25 blur-md rounded-xl -z-10" />
          </div>
          <div>
            <span className="text-base font-sans font-black tracking-tight text-white block">
              FLEXOR <span className="text-cyan-400">SUITE</span>
            </span>
            <span className="text-[10px] text-slate-500 font-mono tracking-widest uppercase block">
              VIRAL EDITS
            </span>
          </div>
        </div>

        {/* Credit Tracker Chip */}
        <div className="p-3 bg-[#16161E] rounded-xl border border-slate-800/50 flex items-center justify-between text-xs font-mono">
          <div className="flex items-center gap-1.5 text-slate-400">
            <Coins className="w-3.5 h-3.5 text-amber-400" />
            <span>CREDITS:</span>
          </div>
          <span className="font-bold text-white text-right">
            {credits.creditsRemaining}
          </span>
        </div>

        {/* Menu Items */}
        <nav className="space-y-1">
          {MENU_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full py-2 px-3 rounded-lg text-xs font-medium flex items-center gap-3 transition-colors ${
                  isActive
                    ? "bg-slate-800/40 text-cyan-400 border border-cyan-500/20 shadow-[0_0_8px_rgba(6,182,212,0.05)]"
                    : "text-slate-400 hover:text-white hover:bg-slate-800/20"
                }`}
                id={`tab-link-${item.id}`}
              >
                <Icon className={`w-4 h-4 shrink-0 ${isActive ? "text-cyan-400" : "text-slate-500"}`} />
                {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Profile summary & Logout */}
      {user && (
        <div className="space-y-3 pt-4 border-t border-slate-800/50">
          <div className="flex items-center gap-2.5 px-2">
            <img src={user.avatarUrl} alt="Avatar" className="w-8 h-8 rounded-full border border-slate-800" />
            <div className="min-w-0 flex-1">
              <span className="text-xs font-semibold text-slate-200 block truncate">
                {user.name}
              </span>
              <span className="text-[10px] text-slate-500 font-mono block truncate">
                {user.email}
              </span>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full py-2 px-3 rounded-xl text-[11px] font-semibold text-slate-500 hover:text-red-400 hover:bg-red-500/5 transition-all flex items-center gap-2"
          >
            <LogOut className="w-3.5 h-3.5" />
            Terminate Session
          </button>
        </div>
      )}
    </div>
  );
};

const PlatformContent: React.FC = () => {
  const { isAuthenticated, login, register } = useFlexor();
  const [activeTab, setActiveTab] = useState<string>("workspace");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState<boolean>(false);
  const [authEmail, setAuthEmail] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!authEmail.trim()) return;
    await login(authEmail, "password");
  };

  // If logged out, render standard PocketBase Auth login emulator screen
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#060608] flex items-center justify-center p-4" id="auth-gateway">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.05),transparent_50%)]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_bottom_left,rgba(16,185,129,0.05),transparent_50%)]" />
        
        <div className="relative w-full max-w-md bg-slate-900/40 border border-slate-800 rounded-3xl p-8 space-y-6 backdrop-blur-md shadow-2xl">
          <div className="text-center space-y-2">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-400 to-emerald-400 flex items-center justify-center shadow-lg shadow-cyan-950/40 mx-auto relative mb-2">
              <span className="text-slate-950 text-xl font-black">F</span>
              <div className="absolute -inset-1 bg-cyan-400/25 blur-md rounded-2xl -z-10" />
            </div>
            <h1 className="text-2xl font-sans font-black tracking-tight text-white">
              FLEXOR <span className="text-cyan-400">AUTH GATEWAY</span>
            </h1>
            <p className="text-xs text-slate-500">
              Verify credentials against emulated PocketBase Auth container
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5 text-xs">
              <label className="text-slate-400 font-medium">PocketBase Account Email</label>
              <input
                type="email"
                required
                placeholder="e.g. ayush4ru@gmail.com"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
                className="w-full bg-slate-950 border border-slate-850 rounded-xl px-4 py-3 text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                id="auth-input-email"
              />
            </div>

            <button
              type="submit"
              className="w-full py-3 px-4 bg-cyan-500 hover:bg-cyan-600 active:bg-cyan-700 text-slate-950 font-bold text-sm rounded-xl transition-all shadow-md active:scale-95 flex items-center justify-center gap-1.5"
            >
              <Shield className="w-4 h-4" />
              Verify Session
            </button>
          </form>

          <div className="text-center text-[10px] font-mono text-slate-600 border-t border-slate-850 pt-4">
            PocketBase container instance running on port 8090
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#08080C] text-slate-300 flex flex-col md:flex-row relative overflow-x-hidden">
      
      {/* Background Ambience highlights */}
      <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-cyan-500/5 rounded-full blur-[120px] pointer-events-none -z-10" />
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-emerald-500/3.5 rounded-full blur-[120px] pointer-events-none -z-10" />

      {/* Desktop sidebar rail */}
      <aside className="hidden md:block w-64 bg-[#0D0D11] border-r border-slate-800/50 shrink-0 h-screen sticky top-0">
        <NavigationRail activeTab={activeTab} setActiveTab={setActiveTab} />
      </aside>

      {/* Mobile Header Bar */}
      <header className="md:hidden flex items-center justify-between px-4 py-3 bg-[#0D0D11] border-b border-slate-800/50 z-30 sticky top-0">
        <div className="flex items-center gap-2">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-cyan-400 to-emerald-400 flex items-center justify-center">
            <span className="text-slate-950 text-sm font-black">F</span>
          </div>
          <span className="text-xs font-black text-white">
            FLEXOR <span className="text-cyan-400">SUITE</span>
          </span>
        </div>

        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-1.5 hover:bg-slate-900 rounded-lg text-slate-400 hover:text-white transition-colors"
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </header>

      {/* Mobile Navigation Dropdown drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-x-0 top-[53px] bg-[#0D0D11]/95 border-b border-slate-800/50 z-40 p-4 transition-all animate-fade-in">
          <NavigationRail
            activeTab={activeTab}
            setActiveTab={(tab) => {
              setActiveTab(tab);
              setIsMobileMenuOpen(false);
            }}
          />
        </div>
      )}

      {/* Master Main viewport area */}
      <main className="flex-1 p-4 sm:p-6 lg:p-8 overflow-y-auto max-w-7xl mx-auto w-full space-y-6">
        
        {/* Render selected active sub-workspace component */}
        {activeTab === "workspace" && <Dashboard onNavigate={(tab) => setActiveTab(tab)} />}
        {activeTab === "generator" && <OmniRouteGenerator onNavigate={(tab) => setActiveTab(tab)} />}
        {activeTab === "timeline" && <TimelineEditor />}
        {activeTab === "media" && <MediaLibrary />}
        {activeTab === "analytics" && <AnalyticsMonitor />}
        {activeTab === "database" && <DatabaseExplorer />}
        {activeTab === "settings" && <Settings />}

      </main>
    </div>
  );
};

export default function App() {
  return (
    <FlexorProvider>
      <PlatformContent />
    </FlexorProvider>
  );
}
