import React, { useState } from "react";
import { useFlexor } from "../context/FlexorContext";
import { Sparkles, Play, Flame, HelpCircle, ArrowRight, Loader2, RefreshCw, Layers } from "lucide-react";

interface OmniRouteGeneratorProps {
  onNavigate: (tab: string) => void;
}

const PRESETS = [
  { title: "Tencent: China's Everything App", topic: "Tencent company, WeChat dominance, gaming empire, and digital fortress in China" },
  { title: "The Dark Truth of Fast Fashion", topic: "The environmental impact, low-cost labor, and rapid micro-trend cycles of fast fashion giants" },
  { title: "How SpaceX Conquered Orbit", topic: "Falcon 9 reusable boosters, Starship development, and driving payload costs down 90%" },
  { title: "Why Phonk Beats Went Viral", topic: "Phonk music history, Memphis rap roots, TikTok algorithms, drift culture car edits, and high-energy bass" }
];

export const OmniRouteGenerator: React.FC<OmniRouteGeneratorProps> = ({ onNavigate }) => {
  const { createProject, isGeneratingScript, generationError, activeProject } = useFlexor();

  const [topic, setTopic] = useState("");
  const [title, setTitle] = useState("");
  const [pacing, setPacing] = useState<"fast" | "medium">("fast");
  const [duration, setDuration] = useState<number>(30);
  const [activeStep, setActiveStep] = useState<number>(0);

  // Simulated detailed sub-steps for visual polish
  const [stepMessage, setStepMessage] = useState("");

  const runTimedLoadingSteps = () => {
    const steps = [
      "Contacting OmniRoute API Gateway (http://localhost:20128)...",
      "Analyzing viral narrative high-retention cues...",
      "Generating voiceover segments (estimating syllables)...",
      "Decomposing narrative into fast-paced intervals...",
      "Mapping timestamps for subtitles and word queues...",
      "Formulating high-impact stock queries for each cut..."
    ];
    let index = 0;
    setStepMessage(steps[0]);
    const interval = setInterval(() => {
      index++;
      if (index < steps.length) {
        setStepMessage(steps[index]);
      } else {
        clearInterval(interval);
      }
    }, 2800);
    return interval;
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!topic.trim()) return;

    const interval = runTimedLoadingSteps();

    try {
      await createProject(title, topic, pacing, duration);
      clearInterval(interval);
      // Navigate to timeline on success
      onNavigate("timeline");
    } catch (err) {
      clearInterval(interval);
    }
  };

  const applyPreset = (preset: typeof PRESETS[0]) => {
    setTitle(preset.title);
    setTopic(preset.topic);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="script-generator-root">
      
      {/* Configuration Form Column */}
      <div className="lg:col-span-5 bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6 space-y-6">
        <div>
          <h2 className="text-xl font-sans font-bold text-white flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-cyan-400" />
            OmniRoute Script Generator
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Generate high-speed high-retention video scripts via AI Studio Server Gateway
          </p>
        </div>

        <form onSubmit={handleGenerate} className="space-y-4">
          
          {/* Preset Buttons */}
          <div>
            <label className="text-xs font-semibold text-slate-400 block mb-2">Viral Presets</label>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => applyPreset(p)}
                  className="px-2.5 py-1 bg-[#16161E]/80 hover:bg-[#16161E] text-slate-300 text-[11px] rounded-lg border border-slate-800/60 transition-colors"
                >
                  {p.title.split(":")[0]}
                </button>
              ))}
            </div>
          </div>

          {/* Optional Video Title */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 block">Project Title (Optional)</label>
            <input
              type="text"
              placeholder="e.g., Tencent: China's Super App"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full bg-[#16161E]/40 border border-slate-800/60 rounded-xl px-4 py-2.5 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
              id="input-title"
            />
          </div>

          {/* Prompt/Topic Box */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-400 block">Describe the Topic / Viral Subject</label>
            <textarea
              rows={4}
              required
              placeholder="e.g., Describe Tencent's rise, WeChat payment systems, gaming dominance, and why it became an essential app in everyday China..."
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className="w-full bg-[#16161E]/40 border border-slate-800/60 rounded-xl px-4 py-3 text-sm text-slate-200 placeholder-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors resize-none"
              id="input-topic"
            />
          </div>

          {/* Cut Speed / Pacing */}
          <div className="grid grid-cols-2 gap-3">
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 block">Video Cut Pacing</label>
              <div className="flex bg-[#16161E]/60 rounded-xl p-1 border border-slate-800/50">
                <button
                  type="button"
                  onClick={() => setPacing("fast")}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
                    pacing === "fast"
                      ? "bg-cyan-500 text-slate-950"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Flame className="w-3.5 h-3.5" />
                  Fast (1.8s)
                </button>
                <button
                  type="button"
                  onClick={() => setPacing("medium")}
                  className={`flex-1 py-2 text-xs font-semibold rounded-lg flex items-center justify-center gap-1.5 transition-colors ${
                    pacing === "medium"
                      ? "bg-cyan-500 text-slate-950"
                      : "text-slate-400 hover:text-slate-200"
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  Mid (3.0s)
                </button>
              </div>
            </div>

            {/* Target Duration */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-slate-400 block">Video Length</label>
              <div className="flex bg-[#16161E]/60 rounded-xl p-1 border border-slate-800/50">
                {[15, 30, 60].map((d) => (
                  <button
                    key={d}
                    type="button"
                    onClick={() => setDuration(d)}
                    className={`flex-1 py-2 text-xs font-mono font-bold rounded-lg transition-colors ${
                      duration === d
                        ? "bg-slate-800/55 text-cyan-400 border border-slate-700/60"
                        : "text-slate-500 hover:text-slate-300"
                    }`}
                  >
                    {d}s
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Trigger */}
          <button
            type="submit"
            disabled={isGeneratingScript}
            className={`w-full py-3 px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-all ${
              isGeneratingScript
                ? "bg-[#16161E]/60 text-slate-500 cursor-not-allowed border border-slate-800/50"
                : "bg-cyan-500 hover:bg-cyan-600 text-slate-950 shadow-lg shadow-cyan-500/10 active:scale-[0.98]"
            }`}
            id="btn-trigger-generation"
          >
            {isGeneratingScript ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin text-cyan-400" />
                Generating with Gemini...
              </>
            ) : (
              <>
                Generate Structured JSON
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>

        {/* Error segment */}
        {generationError && (
          <div className="p-3.5 bg-red-950/20 border border-red-900/40 text-red-300 rounded-xl text-xs space-y-1">
            <p className="font-semibold">Generation Interrupted:</p>
            <p className="opacity-90">{generationError}</p>
          </div>
        )}
      </div>

      {/* Script Visualizer Output Column */}
      <div className="lg:col-span-7 space-y-6">
        
        {/* Generative Loading Screen */}
        {isGeneratingScript ? (
          <div className="bg-[#0D0D11]/90 border border-slate-800/50 p-8 rounded-2xl h-[480px] flex flex-col items-center justify-center space-y-6 text-center shadow-2xl relative overflow-hidden">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none animate-pulse" />
            <div className="relative">
              <Loader2 className="w-12 h-12 text-cyan-400 animate-spin" />
              <div className="absolute inset-0 bg-cyan-400/20 blur-xl rounded-full" />
            </div>

            <div className="space-y-2 relative z-10">
              <h3 className="text-lg font-sans font-bold text-white tracking-tight animate-pulse">
                OmniRoute Orchestrator Pipeline
              </h3>
              <p className="text-xs text-cyan-400 font-mono tracking-widest uppercase">
                STATUS: GENERATING STRUCTURED SCHEMA
              </p>
            </div>

            <div className="p-4 bg-[#16161E]/80 border border-slate-800/50 rounded-xl w-full max-w-md font-mono text-xs text-slate-400 text-left min-h-[50px] transition-all">
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 rounded-full bg-cyan-500 animate-ping" />
                <span className="text-slate-500 text-[10px]">CURRENT JOB LOG:</span>
              </div>
              <p className="text-slate-300">{stepMessage || "Connecting..."}</p>
            </div>
          </div>
        ) : activeProject ? (
          <div className="bg-[#0D0D11] border border-slate-800/50 rounded-2xl p-6 space-y-5 h-[480px] overflow-y-auto custom-scrollbar">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest">
                  Active Script Template
                </span>
                <h3 className="text-xl font-sans font-bold text-white mt-0.5">
                  {activeProject.title}
                </h3>
              </div>
              <button
                onClick={() => onNavigate("timeline")}
                className="px-3.5 py-1.5 bg-[#16161E] hover:bg-slate-800 text-slate-200 text-xs font-semibold rounded-lg flex items-center gap-1 border border-slate-800/50 transition-colors"
              >
                Open Timeline Editor
              </button>
            </div>

            {/* Voiceover Segment */}
            <div className="space-y-1.5 bg-[#16161E]/80 p-4 rounded-xl border border-slate-800/50">
              <label className="text-[10px] font-mono font-bold text-slate-500 tracking-wider block uppercase">
                AI Narrative Voiceover Text
              </label>
              <p className="text-sm text-slate-300 leading-relaxed italic">
                "{activeProject.voiceoverText}"
              </p>
            </div>

            {/* Clips breakdown */}
            <div className="space-y-3">
              <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
                Video Clips Sequencer ({activeProject.clips.length} Intervals)
              </h4>
              <div className="space-y-2.5">
                {activeProject.clips.map((clip) => (
                  <div
                    key={clip.clipIndex}
                    className="p-3 bg-[#16161E]/40 border border-slate-800/40 rounded-xl flex items-center justify-between gap-4 hover:border-slate-800/80 transition-colors"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-7 rounded bg-[#16161E] flex items-center justify-center font-mono text-xs font-bold text-slate-400 border border-slate-800/60">
                        #{clip.clipIndex + 1}
                      </div>
                      <div className="space-y-0.5">
                        <span className="text-xs text-slate-400 font-semibold block">
                          Query: <span className="text-cyan-400 font-mono text-[11px]">{clip.visualSearchQuery}</span>
                        </span>
                        <span className="text-[11px] text-slate-500 line-clamp-1 italic">
                          Caption: "{clip.captionText}"
                        </span>
                      </div>
                    </div>

                    <div className="text-right">
                      <span className="text-[11px] font-mono text-slate-500 block">
                        {clip.startTime.toFixed(1)}s - {clip.endTime.toFixed(1)}s
                      </span>
                      <span className="text-[10px] font-mono font-bold px-1.5 py-0.5 bg-emerald-950/30 text-emerald-400 rounded border border-emerald-900/40">
                        {clip.status}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        ) : (
          <div className="bg-[#0D0D11]/50 border border-slate-800/50 p-12 rounded-2xl h-[480px] flex flex-col items-center justify-center text-center space-y-4">
            <HelpCircle className="w-12 h-12 text-slate-700" />
            <div className="space-y-1 max-w-md">
              <h3 className="text-base font-sans font-semibold text-slate-300">
                Script Output Panel
              </h3>
              <p className="text-xs text-slate-500 leading-normal">
                Define your viral topic on the left and configure pacing settings. The output video script blueprint will appear here before being hydrated into clips.
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
