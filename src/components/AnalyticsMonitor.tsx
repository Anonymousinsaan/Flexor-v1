import React, { useState } from "react";
import { useFlexor } from "../context/FlexorContext";
import { BarChart3, Coins, Database, ShieldAlert, CheckCircle, PlusCircle, ArrowUpRight } from "lucide-react";

export const AnalyticsMonitor: React.FC = () => {
  const { credits, addCredits, analyticsLogs, projects } = useFlexor();
  const [promoCode, setPromoCode] = useState("");
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoCode.trim().toUpperCase() === "NEON2026") {
      addCredits(100);
      setPromoFeedback("Successfully synchronized with Neon Postgres! +100 credits loaded.");
      setPromoCode("");
    } else {
      setPromoFeedback("Invalid promotional or credentials code.");
    }
    setTimeout(() => setPromoFeedback(null), 4000);
  };

  // Simulated metrics for SVG visual charting
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const exportVolume = [4, 7, 3, 8, 5, 12, projects.length + 6];
  const maxVolume = Math.max(...exportVolume);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="analytics-monitor-root">
      
      {/* 1. Left Grid - Neon Stats & Billing Controls (5 columns) */}
      <div className="lg:col-span-5 space-y-6">
        
        {/* Neon Postgres Connection Status Card */}
        <div className="p-5 bg-[#0D0D11] border border-slate-800/50 rounded-2xl relative overflow-hidden space-y-4">
          <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/5 rounded-full blur-2xl pointer-events-none" />
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Database className="w-5 h-5 text-emerald-400" />
              <span className="text-xs font-mono font-bold text-slate-400 uppercase">Neon Postgres DB Client</span>
            </div>
            <span className="text-[10px] font-mono bg-emerald-950/40 text-emerald-400 border border-emerald-900/40 px-2 py-0.5 rounded-md">
              CONNECTED
            </span>
          </div>

          <div className="space-y-1">
            <div className="text-xs text-slate-500 font-medium">Credits Remaining</div>
            <div className="text-4xl font-mono font-bold text-white flex items-baseline gap-2">
              {credits.creditsRemaining}
              <span className="text-xs text-emerald-400 font-semibold flex items-center">
                <ArrowUpRight className="w-3.5 h-3.5" />
                Active
              </span>
            </div>
          </div>

          {/* Prompt buy credits code */}
          <form onSubmit={handleApplyPromo} className="space-y-2 pt-2 border-t border-slate-800/30">
            <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase">
              Claim Billing Credit Code
            </label>
            <div className="flex gap-2">
              <input
                type="text"
                placeholder="e.g. NEON2026"
                value={promoCode}
                onChange={(e) => setPromoCode(e.target.value)}
                className="flex-1 bg-[#16161E] border border-slate-800/50 rounded-lg px-3 py-1.5 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-emerald-500/50 transition-colors uppercase font-mono"
              />
              <button
                type="submit"
                className="px-3.5 py-1.5 bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-slate-950 text-xs font-bold rounded-lg flex items-center gap-1 transition-all"
              >
                Sync
              </button>
            </div>
            {promoFeedback && (
              <p className={`text-[10px] font-semibold ${promoFeedback.includes("+100") ? "text-emerald-400" : "text-red-400"}`}>
                {promoFeedback}
              </p>
            )}
          </form>
        </div>

        {/* Video Exports Metric Card */}
        <div className="p-5 bg-[#0D0D11] border border-slate-800/50 rounded-2xl space-y-4">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4.5 h-4.5 text-cyan-400" />
            <h3 className="text-sm font-semibold text-white">Daily Viral Exports Volume</h3>
          </div>

          {/* SVG Bar Chart */}
          <div className="h-44 flex items-end justify-between gap-2 pt-6 px-2">
            {exportVolume.map((val, idx) => {
              const heightPct = Math.max(12, (val / maxVolume) * 100);
              return (
                <div key={idx} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                  <div className="relative w-full">
                    {/* Hover Tooltip */}
                    <span className="absolute -top-7 left-1/2 -translate-x-1/2 bg-[#16161E] text-cyan-400 text-[10px] font-mono font-bold px-1.5 py-0.5 rounded border border-slate-800/50 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                      {val} clips
                    </span>
                    {/* Bar */}
                    <div
                      className="w-full rounded-t-md bg-gradient-to-t from-cyan-600/60 to-cyan-400 transition-all group-hover:from-cyan-500 group-hover:to-cyan-300 shadow-md shadow-cyan-950/20"
                      style={{ height: `${heightPct}px` }}
                    />
                  </div>
                  <span className="text-[10px] font-mono text-slate-500 group-hover:text-slate-300">
                    {days[idx]}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

      </div>

      {/* 2. Right Grid - Realtime Neon Cold Storage Log Stream (7 columns) */}
      <div className="lg:col-span-7 space-y-6">
        <div className="bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6 space-y-4 h-[440px] flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800/30 pb-3">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Database className="w-4.5 h-4.5 text-emerald-400" />
                Postgres Telemetry Stream
              </h3>
              <p className="text-xs text-slate-500">Real-time cold-storage transaction logs from Neon DB</p>
            </div>
            <span className="text-[10px] font-mono bg-[#16161E] text-slate-400 px-2 py-0.5 rounded border border-slate-800/50">
              SCHEMA: LOGS_COLD
            </span>
          </div>

          {/* Logs table list */}
          <div className="flex-1 overflow-y-auto custom-scrollbar my-4 space-y-2.5">
            {analyticsLogs.map((log) => (
              <div
                key={log.id}
                className="p-3 bg-[#16161E]/40 border border-slate-800/50 rounded-xl flex items-start justify-between gap-4 hover:border-slate-800/80 transition-colors"
              >
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono font-black text-cyan-400 uppercase tracking-wider bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800/50">
                      {log.action}
                    </span>
                    <span className="text-[10px] font-mono text-slate-600">
                      {new Date(log.timestamp).toLocaleTimeString()}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300 leading-normal">
                    {log.details}
                  </p>
                </div>

                <div className="text-right shrink-0">
                  {log.creditsUsed > 0 ? (
                    <span className="text-[10px] font-mono font-bold text-amber-400 bg-amber-950/20 px-1.5 py-0.5 rounded border border-amber-900/40">
                      -{log.creditsUsed} Credits
                    </span>
                  ) : (
                    <span className="text-[10px] font-mono font-bold text-slate-500 bg-slate-900 px-1.5 py-0.5 rounded border border-slate-800/50">
                      0 Credits
                    </span>
                  )}
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-between items-center text-[10px] font-mono text-slate-500 pt-2 border-t border-slate-800/30">
            <span>Server Container connection pool: 8/10</span>
            <span className="text-emerald-400 flex items-center gap-1 font-bold">
              <CheckCircle className="w-3.5 h-3.5" />
              POSTGRES_SYNC_HEALTHY
            </span>
          </div>
        </div>
      </div>
    </div>
  );
};
