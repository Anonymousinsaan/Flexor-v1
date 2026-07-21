import React, { useState } from "react";
import { useFlexor } from "../context/FlexorContext";
import { Search, Film, GitBranch, Terminal, HardDrive, Play, PlusCircle, CheckCircle, Eye } from "lucide-react";

export const MediaLibrary: React.FC = () => {
  const { logAnalyticsAction } = useFlexor();
  const [searchQuery, setSearchQuery] = useState("");
  const [activeMediaUrl, setActiveMediaUrl] = useState<string | null>(null);

  const [simulatedGitLogs, setSimulatedGitLogs] = useState([
    { commit: "gl_lfs_c8f2b3e", desc: "Commit asset 'circuit_board_blue_loop.mp4' into GitLab LFS repository", size: "3.42 MB", date: "2026-07-20T19:40:00Z" },
    { commit: "gl_lfs_fa021cb", desc: "Committed asset 'tokyo_drift_neon_night.mp4' to origin/cdn-assets", size: "5.11 MB", date: "2026-07-20T20:00:00Z" }
  ]);

  const STOCK_LIBRARY = [
    { title: "Financial Charts & Market Data", category: "finance", url: "https://assets.mixkit.co/videos/preview/mixkit-financial-charts-and-data-on-screens-41585-large.mp4" },
    { title: "Silicon Board Glowing Blue Loops", category: "hardware", url: "https://assets.mixkit.co/videos/preview/mixkit-circuit-board-with-glowing-blue-light-41579-large.mp4" },
    { title: "Cyberpunk Tokyo Street Neon Timelapse", category: "tokyo", url: "https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-40298-large.mp4" },
    { title: "Abstract Glowing Digital Connexions", category: "network", url: "https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-digital-connection-lines-41584-large.mp4" },
    { title: "Deep Space Stars Travel Loop", category: "cosmos", url: "https://assets.mixkit.co/videos/preview/mixkit-flying-through-stars-in-space-41586-large.mp4" },
    { title: "Relaxing Aerial Shore Wave Swells", category: "nature", url: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-waves-crashing-on-shore-34444-large.mp4" },
    { title: "Glowing Light Speed Particles Abstract", category: "abstract", url: "https://assets.mixkit.co/videos/preview/mixkit-glowing-particles-background-loop-41589-large.mp4" }
  ];

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    logAnalyticsAction("MEDIA_SEARCH", `Searched asset repository for: "${searchQuery}"`, 0);
  };

  const handleCommitAsset = (title: string, url: string) => {
    const newCommit = {
      commit: "gl_lfs_" + Math.random().toString(16).substring(2, 9),
      desc: `Commit asset '${title.toLowerCase().replace(/\s+/g, "_")}.mp4' into GitLab LFS repository`,
      size: (Math.random() * 4 + 2).toFixed(2) + " MB",
      date: new Date().toISOString()
    };
    setSimulatedGitLogs(prev => [newCommit, ...prev]);
    logAnalyticsAction("LFS_COMMIT", `Manually committed asset to GitLab repository: ${title}`, 1);
  };

  const filteredLibrary = STOCK_LIBRARY.filter(item =>
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
    item.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="media-library-root">
      
      {/* Search & Stock Grid (8 columns) */}
      <div className="lg:col-span-8 space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-sans font-bold text-white flex items-center gap-2">
              <Film className="w-5 h-5 text-cyan-400" />
              HD Vertical Stock Library
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Royalty-free backdrop footage mapped into timeline channels
            </p>
          </div>

          <form onSubmit={handleSearch} className="relative w-full sm:w-72">
            <input
              type="text"
              placeholder="Search assets (e.g. tech, neon)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#16161E] border border-slate-800/50 rounded-xl pl-10 pr-4 py-2 text-xs text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
            <Search className="w-4 h-4 text-slate-600 absolute left-3.5 top-1/2 -translate-y-1/2" />
          </form>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {filteredLibrary.map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#16161E]/40 border border-slate-800/50 rounded-2xl flex flex-col justify-between h-48 hover:border-slate-700/50 transition-all relative overflow-hidden group"
            >
              {/* Mini Video hover background */}
              <div className="absolute inset-0 bg-[#08080C] opacity-20 pointer-events-none group-hover:opacity-40 transition-opacity" />

              <div className="relative z-10 space-y-2">
                <span className="text-[10px] font-mono px-2 py-0.5 bg-slate-900 text-slate-300 rounded-md uppercase border border-slate-800/50">
                  {item.category}
                </span>
                <h3 className="text-sm font-semibold text-white group-hover:text-cyan-300 transition-colors">
                  {item.title}
                </h3>
              </div>

              <div className="flex items-center gap-2 pt-4 border-t border-slate-800/30 relative z-10">
                <button
                  onClick={() => setActiveMediaUrl(item.url)}
                  className="px-3 py-1.5 bg-[#16161E] hover:bg-slate-800 text-slate-300 text-[11px] font-semibold rounded-lg flex items-center gap-1 border border-slate-800/50"
                >
                  <Play className="w-3 h-3 fill-current text-slate-400" />
                  Preview File
                </button>
                <button
                  onClick={() => handleCommitAsset(item.title, item.url)}
                  className="px-3 py-1.5 bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-400 text-[11px] font-bold rounded-lg flex items-center gap-1 border border-cyan-500/20"
                >
                  <PlusCircle className="w-3 h-3" />
                  Commit to GitLab
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GitLab LFS Pipeline Monitor (4 columns) */}
      <div className="lg:col-span-4 space-y-6">
        
        {/* Quick player preview side */}
        {activeMediaUrl && (
          <div className="bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-4 space-y-3">
            <h4 className="text-xs font-bold text-white flex items-center gap-1.5">
              <Eye className="w-4 h-4 text-cyan-400" />
              Source Video Player
            </h4>
            <div className="relative aspect-[9/16] w-full max-h-[220px] bg-slate-900 rounded-xl overflow-hidden">
              <video src={activeMediaUrl} controls autoplay loop className="w-full h-full object-cover" />
            </div>
            <button
              onClick={() => setActiveMediaUrl(null)}
              className="w-full text-center py-1 bg-[#16161E] text-slate-400 hover:text-white rounded-lg text-[10px] font-mono border border-slate-800/50"
            >
              Close Player
            </button>
          </div>
        )}

        <div className="bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-5 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-xs font-bold text-white flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-purple-400" />
              GitLab LFS Push Pipeline
            </h3>
            <span className="text-[9px] font-mono bg-purple-950/30 text-purple-400 border border-purple-900/60 px-1.5 py-0.5 rounded">
              AUTO-SYNC
            </span>
          </div>

          <div className="space-y-3 max-h-[300px] overflow-y-auto custom-scrollbar">
            {simulatedGitLogs.map((log) => (
              <div key={log.commit} className="p-3 bg-[#16161E] rounded-xl border border-slate-800/50 space-y-1.5 text-xs font-mono">
                <div className="flex items-center justify-between text-slate-500 text-[10px]">
                  <span className="text-purple-400 font-bold">{log.commit}</span>
                  <span>{new Date(log.date).toLocaleTimeString()}</span>
                </div>
                <p className="text-slate-300 text-[11px] leading-relaxed">
                  {log.desc}
                </p>
                <div className="flex items-center justify-between text-[10px] text-slate-500 pt-1 border-t border-slate-800/40">
                  <span>Size: {log.size}</span>
                  <span className="text-emerald-400 flex items-center gap-0.5 font-bold">
                    <CheckCircle className="w-3 h-3" />
                    LFS_COMMITTED
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
};
