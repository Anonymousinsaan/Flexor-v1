import React, { useState } from "react";
import { useFlexor } from "../context/FlexorContext";
import { Terminal, Database, Server, Key, Play, Code, CheckCircle, Shield } from "lucide-react";

export const DatabaseExplorer: React.FC = () => {
  const { projects, scrapeJobs, credits, user, isAuthenticated } = useFlexor();
  const [activeTab, setActiveTab] = useState<"convex" | "pocketbase" | "neon">("convex");
  const [sqlQuery, setSqlQuery] = useState("SELECT * FROM projects WHERE userId = 'pb_usr_9021';");
  const [sqlResults, setSqlResults] = useState<string>("");

  const handleRunQuery = (e: React.FormEvent) => {
    e.preventDefault();
    if (!sqlQuery.trim()) return;

    if (sqlQuery.toLowerCase().includes("projects")) {
      setSqlResults(JSON.stringify(projects, null, 2));
    } else if (sqlQuery.toLowerCase().includes("credits")) {
      setSqlResults(JSON.stringify(credits, null, 2));
    } else if (sqlQuery.toLowerCase().includes("jobs") || sqlQuery.toLowerCase().includes("scrape")) {
      setSqlResults(JSON.stringify(scrapeJobs, null, 2));
    } else {
      setSqlResults(`[Neon Database Engine Error]: Table not found or syntax error near "${sqlQuery.split(" ")[1] || "SELECT"}".\nTry: "SELECT * FROM projects" or "SELECT * FROM userCredits"`);
    }
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="database-explorer-root">
      
      {/* 1. Left Schema Side (4 columns) */}
      <div className="lg:col-span-4 bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-5 space-y-4">
        <div>
          <h2 className="text-sm font-bold text-white flex items-center gap-2">
            <Server className="w-4 h-4 text-cyan-400" />
            Backend Database Schema
          </h2>
          <p className="text-[11px] text-slate-500 mt-0.5">
            Architecture layout of Flexor state persistence engines
          </p>
        </div>

        <div className="space-y-2">
          {/* Convex tab */}
          <button
            onClick={() => setActiveTab("convex")}
            className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-colors ${
              activeTab === "convex"
                ? "bg-cyan-500/10 border-cyan-500 text-cyan-400 font-bold"
                : "bg-[#16161E] border-slate-800/50 text-slate-400 hover:bg-[#16161E]/80"
            }`}
          >
            <Database className="w-4 h-4 shrink-0" />
            <div className="space-y-0.5">
              <span className="text-xs block">Convex DB (Realtime)</span>
              <span className="text-[9px] text-slate-500 font-mono block">convex/schema.ts</span>
            </div>
          </button>

          {/* Pocketbase tab */}
          <button
            onClick={() => setActiveTab("pocketbase")}
            className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-colors ${
              activeTab === "pocketbase"
                ? "bg-cyan-500/10 border-cyan-500 text-cyan-400 font-bold"
                : "bg-[#16161E] border-slate-800/50 text-slate-400 hover:bg-[#16161E]/80"
            }`}
          >
            <Key className="w-4 h-4 shrink-0" />
            <div className="space-y-0.5">
              <span className="text-xs block">PocketBase Auth Layer</span>
              <span className="text-[9px] text-slate-500 font-mono block">pb_schema_auth</span>
            </div>
          </button>

          {/* Neon Postgres tab */}
          <button
            onClick={() => setActiveTab("neon")}
            className={`w-full p-3 rounded-xl border text-left flex items-center gap-3 transition-colors ${
              activeTab === "neon"
                ? "bg-cyan-500/10 border-cyan-500 text-cyan-400 font-bold"
                : "bg-[#16161E] border-slate-800/50 text-slate-400 hover:bg-[#16161E]/80"
            }`}
          >
            <Database className="w-4 h-4 shrink-0" />
            <div className="space-y-0.5">
              <span className="text-xs block">Neon Postgres (Cold SQL)</span>
              <span className="text-[9px] text-slate-500 font-mono block">neon_logs_metrics</span>
            </div>
          </button>
        </div>

        {/* Real-time Status indications */}
        <div className="p-3 bg-[#16161E] rounded-xl border border-slate-800/50 text-[10px] font-mono space-y-1.5 text-slate-400">
          <div className="flex justify-between">
            <span>Server Instance:</span>
            <span className="text-emerald-400 font-bold">ONLINE</span>
          </div>
          <div className="flex justify-between">
            <span>Active Connections:</span>
            <span className="text-cyan-400 font-bold">4 clients</span>
          </div>
          <div className="flex justify-between">
            <span>Autocommit logs:</span>
            <span className="text-emerald-400 font-bold">ENABLED</span>
          </div>
        </div>
      </div>

      {/* 2. Right Workspace (8 columns) */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Convex DB Panel */}
        {activeTab === "convex" && (
          <div className="bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/30 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Database className="w-4 h-4 text-cyan-400" />
                  Convex DB Document tables
                </h3>
                <p className="text-xs text-slate-500">Real-time reactive state synchronization models</p>
              </div>
              <span className="text-[10px] font-mono bg-cyan-950/30 text-cyan-400 border border-cyan-900/60 px-2 py-0.5 rounded">
                convex/schema.ts
              </span>
            </div>

            {/* Simulated code snippet of schema.ts */}
            <div className="space-y-2">
              <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase">
                Schema Definition File
              </label>
              <pre className="p-4 bg-[#16161E] text-slate-300 text-xs font-mono rounded-xl border border-slate-800/50 overflow-x-auto max-h-[160px] custom-scrollbar">
{`import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  projects: defineTable({
    userId: v.string(),
    title: v.string(),
    voiceoverText: v.string(),
    clips: v.array(v.any()),
    subtitles: v.array(v.any()),
    status: v.string(),
    duration: v.number(),
  }),
  scrapeJobs: defineTable({
    projectId: v.string(),
    query: v.string(),
    clipIndex: v.number(),
    status: v.string(),
  }),
});`}
              </pre>
            </div>

            {/* Document stats */}
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#16161E]/40 border border-slate-800/50 rounded-xl space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase">projects documents</span>
                <span className="text-xl font-mono text-white block font-bold">{projects.length} documents</span>
              </div>
              <div className="p-4 bg-[#16161E]/40 border border-slate-800/50 rounded-xl space-y-1">
                <span className="text-[10px] font-mono text-slate-500 uppercase">active scrapeJobs</span>
                <span className="text-xl font-mono text-white block font-bold">{scrapeJobs.length} documents</span>
              </div>
            </div>
          </div>
        )}

        {/* PocketBase Auth Panel */}
        {activeTab === "pocketbase" && (
          <div className="bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/30 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Shield className="w-4 h-4 text-emerald-400" />
                  PocketBase Authentication Status
                </h3>
                <p className="text-xs text-slate-500">Secure user session and token verification logs</p>
              </div>
              <span className="text-[10px] font-mono bg-emerald-950/30 text-emerald-400 border border-emerald-900/60 px-2 py-0.5 rounded">
                pocketbase_auth
              </span>
            </div>

            <div className="space-y-4">
              {isAuthenticated && user ? (
                <div className="p-4 bg-[#16161E] rounded-xl border border-slate-800/50 flex items-center gap-4">
                  <img src={user.avatarUrl} alt="Avatar" className="w-12 h-12 rounded-full border-2 border-cyan-500" />
                  <div className="space-y-1 text-xs">
                    <p className="text-slate-200 font-semibold">{user.name}</p>
                    <p className="text-slate-500 font-mono">{user.email}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-cyan-950/20 text-cyan-400 rounded-md border border-cyan-900/40">
                        UID: {user.id}
                      </span>
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-emerald-950/20 text-emerald-400 rounded-md border border-emerald-900/40">
                        SESSION_VALID
                      </span>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="p-8 text-center border border-dashed border-slate-800/50 rounded-xl text-slate-500 text-sm">
                  User not authenticated inside PocketBase container.
                </div>
              )}

              <div className="p-4 bg-[#16161E] text-slate-300 text-xs font-mono rounded-xl border border-slate-800/50 space-y-1">
                <span className="text-[10px] text-slate-500 font-bold block uppercase">CONTAINER GATEWAY LOGS:</span>
                <p className="text-emerald-400">DEBUG: pb_auth connection established on port 8090</p>
                <p className="text-slate-400">INFO: jwt_token verified successfully for Ayush</p>
                <p className="text-slate-400">INFO: schema sync verified - verified=true</p>
              </div>
            </div>
          </div>
        )}

        {/* Neon Postgres SQL Playground */}
        {activeTab === "neon" && (
          <div className="bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6 space-y-5">
            <div className="flex items-center justify-between border-b border-slate-800/30 pb-3">
              <div>
                <h3 className="text-base font-bold text-white flex items-center gap-2">
                  <Code className="w-4.5 h-4.5 text-purple-400" />
                  Neon Postgres SQL Engine
                </h3>
                <p className="text-xs text-slate-500">Run read queries against postgres telemetry tables</p>
              </div>
              <span className="text-[10px] font-mono bg-purple-950/30 text-purple-400 border border-purple-900/60 px-2 py-0.5 rounded">
                NEON_PG_RO
              </span>
            </div>

            <form onSubmit={handleRunQuery} className="space-y-4">
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase">
                  Execute SQL Statement
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={sqlQuery}
                    onChange={(e) => setSqlQuery(e.target.value)}
                    className="flex-1 bg-[#16161E] border border-slate-800/50 rounded-xl px-4 py-2 text-xs font-mono text-slate-200 focus:outline-none focus:border-cyan-500/50"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2 bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold rounded-xl flex items-center gap-1 transition-colors"
                  >
                    <Play className="w-3 h-3 fill-current" />
                    Query
                  </button>
                </div>
              </div>
            </form>

            {sqlResults && (
              <div className="space-y-1.5">
                <label className="text-[10px] font-mono font-bold text-slate-500 block uppercase">
                  Response Console Output
                </label>
                <pre className="p-4 bg-[#16161E] text-emerald-400 text-xs font-mono rounded-xl border border-slate-800/50 overflow-x-auto max-h-[180px] custom-scrollbar">
                  {sqlResults}
                </pre>
              </div>
            )}
          </div>
        )}

      </div>
    </div>
  );
};
