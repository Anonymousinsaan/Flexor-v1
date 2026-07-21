import React, { useState } from "react";
import { useFlexor } from "../context/FlexorContext";
import { Settings as SettingsIcon, Shield, GitBranch, Key, Sliders, CheckCircle } from "lucide-react";

export const Settings: React.FC = () => {
  const {
    watermark,
    setWatermark,
    lowerThirdText,
    setLowerThirdText,
    logAnalyticsAction
  } = useFlexor();

  // Settings mock states
  const [pbUrl, setPbUrl] = useState("https://pocketbase.flexor.io");
  const [gitRepo, setGitRepo] = useState("gitlab.com/flexor-creatives/lfs-cdn");
  const [gitBranch, setGitBranch] = useState("main");
  const [saveFeedback, setSaveFeedback] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaveFeedback(true);
    logAnalyticsAction("SETTINGS_SAVE", "Updated GitLab LFS pathways and PocketBase Auth endpoints", 0);
    setTimeout(() => setSaveFeedback(false), 3000);
  };

  return (
    <div className="max-w-2xl mx-auto bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6 space-y-6" id="settings-root">
      <div>
        <h2 className="text-xl font-sans font-bold text-white flex items-center gap-2">
          <SettingsIcon className="w-5 h-5 text-cyan-400" />
          Flexor Platform Settings
        </h2>
        <p className="text-xs text-slate-500 mt-0.5">
          Configure API endpoints, GitLab storage repositories, and default overlay styles
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-5">
        
        {/* Section 1: Default Branding Overlay */}
        <div className="space-y-4 p-4 bg-[#16161E]/40 rounded-xl border border-slate-800/50">
          <h3 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-2">
            <Sliders className="w-4 h-4 text-cyan-400" />
            Core Video Branding Overlays
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
            <div className="space-y-1.5">
              <label className="text-slate-400 font-medium">Default Watermark Text</label>
              <input
                type="text"
                value={watermark}
                onChange={(e) => setWatermark(e.target.value)}
                className="w-full bg-[#16161E] border border-slate-800/50 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-slate-400 font-medium">Default Lower Third Category</label>
              <input
                type="text"
                value={lowerThirdText}
                onChange={(e) => setLowerThirdText(e.target.value)}
                className="w-full bg-[#16161E] border border-slate-800/50 rounded-lg px-3 py-2 text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
          </div>
        </div>

        {/* Section 2: PocketBase Endpoint Configuration */}
        <div className="space-y-4 p-4 bg-[#16161E]/40 rounded-xl border border-slate-800/50">
          <h3 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-2">
            <Key className="w-4 h-4 text-emerald-400" />
            PocketBase Auth Configuration
          </h3>
          
          <div className="space-y-1.5 text-xs">
            <label className="text-slate-400 font-medium">PocketBase Authentication Server IP/Domain</label>
            <input
              type="text"
              value={pbUrl}
              onChange={(e) => setPbUrl(e.target.value)}
              className="w-full bg-[#16161E] border border-slate-800/50 rounded-lg px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
            <p className="text-[10px] text-slate-500">
              Session mapping coordinates user tokens against the pocketbase container
            </p>
          </div>
        </div>

        {/* Section 3: GitLab LFS Pipelines */}
        <div className="space-y-4 p-4 bg-[#16161E]/40 rounded-xl border border-slate-800/50">
          <h3 className="text-xs font-bold text-slate-300 uppercase flex items-center gap-2">
            <GitBranch className="w-4 h-4 text-purple-400" />
            GitLab LFS Storage Repository CDN
          </h3>
          
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs">
            <div className="sm:col-span-2 space-y-1.5">
              <label className="text-slate-400 font-medium">GitLab Repository Path</label>
              <input
                type="text"
                value={gitRepo}
                onChange={(e) => setGitRepo(e.target.value)}
                className="w-full bg-[#16161E] border border-slate-800/50 rounded-lg px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
            
            <div className="space-y-1.5">
              <label className="text-slate-400 font-medium">CDN Target Branch</label>
              <input
                type="text"
                value={gitBranch}
                onChange={(e) => setGitBranch(e.target.value)}
                className="w-full bg-[#16161E] border border-slate-800/50 rounded-lg px-3 py-2 text-slate-200 font-mono focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between pt-3 border-t border-slate-800/30">
          {saveFeedback ? (
            <span className="text-xs font-semibold text-emerald-400 flex items-center gap-1">
              <CheckCircle className="w-4 h-4" />
              Settings Saved Successfully!
            </span>
          ) : (
            <span className="text-[11px] text-slate-500 font-mono">
              Flexor Core Suite: v1.0.4-beta
            </span>
          )}

          <button
            type="submit"
            className="px-5 py-2.5 bg-cyan-500 hover:bg-cyan-600 active:bg-cyan-700 text-slate-950 text-xs font-bold rounded-xl shadow-md transition-all active:scale-[0.98]"
          >
            Commit Settings
          </button>
        </div>

      </form>
    </div>
  );
};
