import React from "react";
import { useFlexor } from "../context/FlexorContext";
import { Video, Coins, Cpu, Layers, Trash2, Calendar, Play, PlusCircle } from "lucide-react";

interface DashboardProps {
  onNavigate: (tab: string) => void;
}

export const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  const { projects, activeProject, setActiveProject, deleteProject, credits, scrapeJobs } = useFlexor();

  const pendingScrapesCount = scrapeJobs.filter(j => j.status !== "DONE").length;

  return (
    <div className="space-y-6" id="dashboard-container">
      {/* Top Welcome Banner */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between p-6 bg-[#0D0D11] border border-slate-800/50 rounded-2xl relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-96 h-96 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-emerald-500/5 rounded-full blur-3xl pointer-events-none" />
        
        <div className="space-y-1 relative z-10">
          <h1 className="text-3xl font-sans font-bold tracking-tight text-white">
            Welcome to <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-emerald-400">Flexor Suite</span>
          </h1>
          <p className="text-slate-400 max-w-xl text-sm leading-relaxed">
            Fast-paced cuts, captions, stock clips, and heavy phonk overlays. Powering high-retention viral videos for Reels, TikToks, and Shorts.
          </p>
        </div>

        <button
          onClick={() => onNavigate("generator")}
          className="mt-4 md:mt-0 px-5 py-3 bg-cyan-500 hover:bg-cyan-600 active:bg-cyan-700 text-slate-950 text-sm font-semibold rounded-xl flex items-center gap-2 transition-all shadow-lg shadow-cyan-500/10 active:scale-[0.98] relative z-10"
          id="btn-quick-generate"
        >
          <PlusCircle className="w-4 h-4" />
          Generate New Script
        </button>
      </div>

      {/* Grid of Stats Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Card 1 */}
        <div className="p-5 bg-[#0D0D11]/90 border border-slate-800/50 rounded-2xl flex items-center gap-4 hover:border-cyan-500/20 transition-all duration-300">
          <div className="p-3 bg-cyan-500/10 text-cyan-400 rounded-xl">
            <Video className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Convex DB Projects</div>
            <div className="text-2xl font-mono font-bold text-white mt-0.5">{projects.length}</div>
          </div>
        </div>

        {/* Card 2 */}
        <div className="p-5 bg-[#0D0D11]/90 border border-slate-800/50 rounded-2xl flex items-center gap-4 hover:border-emerald-500/20 transition-all duration-300">
          <div className="p-3 bg-emerald-500/10 text-emerald-400 rounded-xl">
            <Coins className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Neon Postgres Credits</div>
            <div className="text-2xl font-mono font-bold text-white mt-0.5">{credits.creditsRemaining}</div>
          </div>
        </div>

        {/* Card 3 */}
        <div className="p-5 bg-[#0D0D11]/90 border border-slate-800/50 rounded-2xl flex items-center gap-4 hover:border-purple-500/20 transition-all duration-300">
          <div className="p-3 bg-purple-500/10 text-purple-400 rounded-xl">
            <Layers className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Render Engine Scale</div>
            <div className="text-2xl font-mono font-bold text-white mt-0.5">1080x1920</div>
          </div>
        </div>

        {/* Card 4 */}
        <div className="p-5 bg-[#0D0D11]/90 border border-slate-800/50 rounded-2xl flex items-center gap-4 hover:border-amber-500/20 transition-all duration-300">
          <div className="p-3 bg-amber-500/10 text-amber-400 rounded-xl">
            <Cpu className="w-6 h-6" />
          </div>
          <div>
            <div className="text-xs text-slate-500 font-medium">Active Scraper Jobs</div>
            <div className="text-2xl font-mono font-bold text-white mt-0.5">
              {pendingScrapesCount > 0 ? `${pendingScrapesCount} Running` : "Idle"}
            </div>
          </div>
        </div>
      </div>

      {/* Active Video Projects in Convex DB */}
      <div className="bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6 space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-sans font-semibold text-white">Your Workspace Timeline</h2>
            <p className="text-xs text-slate-500">Managed in real-time by Convex backend queues</p>
          </div>
          <span className="text-[10px] font-mono px-2 py-1 bg-slate-900 text-slate-400 border border-slate-800 rounded-md">
            CONVEX SCHEMA: ACTIVE
          </span>
        </div>

        {projects.length === 0 ? (
          <div className="p-10 text-center border border-dashed border-slate-800/50 rounded-xl text-slate-500 text-sm space-y-2">
            <div>No dynamic projects generated yet.</div>
            <button
              onClick={() => onNavigate("generator")}
              className="text-cyan-400 hover:underline text-xs font-semibold"
            >
              Start generating your first viral script &rarr;
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {projects.map((proj) => {
              const isActive = activeProject?.id === proj.id;
              return (
                <div
                  key={proj.id}
                  onClick={() => setActiveProject(proj)}
                  className={`p-5 rounded-xl border transition-all cursor-pointer relative group flex flex-col justify-between h-48 ${
                    isActive
                      ? "bg-[#16161E] border-cyan-500/30 shadow-lg shadow-cyan-950/10"
                      : "bg-[#16161E]/40 border-slate-800/50 hover:border-slate-700/50 hover:bg-[#16161E]/80"
                  }`}
                  id={`proj-card-${proj.id}`}
                >
                  {/* Top segment */}
                  <div className="space-y-2">
                    <div className="flex items-start justify-between">
                      <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-900 text-slate-300 rounded border border-slate-800 uppercase">
                        {proj.pacing} cuts ({proj.duration}s)
                      </span>
                      <div className="flex items-center gap-2">
                        {isActive && (
                          <span className="flex h-2 w-2 relative">
                            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
                            <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-500"></span>
                          </span>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            deleteProject(proj.id);
                          }}
                          className="text-slate-500 hover:text-red-400 p-1 rounded hover:bg-slate-900 transition-colors"
                          title="Delete Project"
                          id={`delete-project-${proj.id}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    <h3 className="text-base font-sans font-semibold text-white line-clamp-1 group-hover:text-cyan-300 transition-colors">
                      {proj.title}
                    </h3>
                    <p className="text-xs text-slate-400 line-clamp-2 italic">
                      "{proj.voiceoverText}"
                    </p>
                  </div>

                  {/* Bottom segment */}
                  <div className="flex items-center justify-between pt-3 border-t border-slate-800/40 text-slate-500 text-xs mt-3">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-slate-600" />
                      {new Date(proj.createdAt).toLocaleDateString()}
                    </span>

                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        setActiveProject(proj);
                        onNavigate("timeline");
                      }}
                      className="px-3 py-1.5 bg-slate-900 border border-slate-800 text-slate-200 text-xs font-semibold rounded-lg flex items-center gap-1 group-hover:bg-cyan-500 group-hover:text-slate-950 group-hover:border-transparent transition-all"
                    >
                      <Play className="w-3 h-3 fill-current text-slate-400 group-hover:text-slate-950" />
                      Edit Timeline
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
