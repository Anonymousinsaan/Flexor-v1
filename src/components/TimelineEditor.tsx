import React, { useState, useEffect, useRef } from "react";
import { useFlexor } from "../context/FlexorContext";
import { TimelineClip, SubtitleWord } from "../types";
import {
  Play,
  Pause,
  Volume2,
  VolumeX,
  Sparkles,
  Scissors,
  Sliders,
  Maximize2,
  RotateCcw,
  Download,
  Film,
  Music,
  Type as FontIcon,
  RefreshCw,
  Clock,
  ChevronRight,
  Monitor,
  Eye,
  CheckCircle,
  AlertCircle
} from "lucide-react";

export const TimelineEditor: React.FC = () => {
  const {
    activeProject,
    updateProjectClips,
    triggerScrapeJob,
    availableTracks,
    selectedAudioTrack,
    setSelectedAudioTrack,
    audioVolume,
    setAudioVolume,
    watermark,
    setWatermark,
    lowerThirdText,
    setLowerThirdText,
    activeVideoFilter,
    setActiveVideoFilter,
    logAnalyticsAction
  } = useFlexor();

  // Playback State
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [activeClipIndex, setActiveClipIndex] = useState<number>(0);
  
  // Audio Controller
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(false);
  
  // Element references for sync
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const videoRefs = useRef<{ [key: number]: HTMLVideoElement | null }>({});
  const requestRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(0);

  // Exporter simulation
  const [isExporting, setIsExporting] = useState<boolean>(false);
  const [exportProgress, setExportProgress] = useState<number>(0);
  const [exportStep, setExportStep] = useState<string>("");
  const [showExportModal, setShowExportModal] = useState<boolean>(false);
  const [exportedUrl, setExportedUrl] = useState<string | null>(null);

  if (!activeProject) {
    return (
      <div className="p-12 text-center bg-slate-950/20 border border-slate-800 rounded-2xl text-slate-400 space-y-4">
        <Film className="w-12 h-12 text-slate-700 mx-auto" />
        <h3 className="text-base font-semibold text-slate-300">No active timeline project</h3>
        <p className="text-xs text-slate-500 max-w-sm mx-auto">
          Please select an existing project from the workspace dashboard or generate a new structured AI script.
        </p>
      </div>
    );
  }

  const duration = activeProject.duration || 6.0;

  // Track active clip based on current timestamp
  useEffect(() => {
    const matched = activeProject.clips.findIndex(
      (c) => currentTime >= c.startTime && currentTime <= c.endTime
    );
    if (matched !== -1 && matched !== activeClipIndex) {
      setActiveClipIndex(matched);
    }
  }, [currentTime, activeProject, activeClipIndex]);

  // Synchronize playing states
  useEffect(() => {
    if (isPlaying) {
      // Play current video
      const activeVid = videoRefs.current[activeClipIndex];
      if (activeVid) {
        // Adjust video time relative to clip start
        const relativeTime = currentTime - activeProject.clips[activeClipIndex].startTime;
        activeVid.currentTime = Math.max(0, relativeTime);
        activeVid.play().catch(() => {});
      }

      // Play background synth beat
      if (audioRef.current && selectedAudioTrack) {
        audioRef.current.volume = isAudioMuted ? 0 : audioVolume;
        audioRef.current.play().catch(() => {});
      }

      lastTimeRef.current = performance.now();
      const tick = () => {
        const now = performance.now();
        const delta = (now - lastTimeRef.current) / 1000;
        lastTimeRef.current = now;

        setCurrentTime((prev) => {
          const nextVal = prev + delta;
          if (nextVal >= duration) {
            setIsPlaying(false);
            return 0; // loop or stop
          }
          return nextVal;
        });

        requestRef.current = requestAnimationFrame(tick);
      };
      requestRef.current = requestAnimationFrame(tick);
    } else {
      // Pause active video
      const activeVid = videoRefs.current[activeClipIndex];
      if (activeVid) {
        activeVid.pause();
      }
      // Pause background beat
      if (audioRef.current) {
        audioRef.current.pause();
      }
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    }

    return () => {
      if (requestRef.current) {
        cancelAnimationFrame(requestRef.current);
      }
    };
  }, [isPlaying, activeClipIndex, selectedAudioTrack, audioVolume, isAudioMuted, duration]);

  // Watch for current active clip changing during playback
  useEffect(() => {
    if (isPlaying) {
      // Pause all other videos
      Object.keys(videoRefs.current).forEach((idxStr) => {
        const idx = Number(idxStr);
        if (idx !== activeClipIndex) {
          videoRefs.current[idx]?.pause();
        }
      });

      // Play active one
      const activeVid = videoRefs.current[activeClipIndex];
      if (activeVid) {
        const relativeTime = currentTime - activeProject.clips[activeClipIndex].startTime;
        activeVid.currentTime = Math.max(0, relativeTime);
        activeVid.play().catch(() => {});
      }
    }
  }, [activeClipIndex]);

  // Handle manual seeker change
  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = parseFloat(e.target.value);
    setCurrentTime(val);

    // Synchronize video playback frame immediately
    const matchedIdx = activeProject.clips.findIndex(
      (c) => val >= c.startTime && val <= c.endTime
    );
    if (matchedIdx !== -1) {
      setActiveClipIndex(matchedIdx);
      const activeVid = videoRefs.current[matchedIdx];
      if (activeVid) {
        activeVid.currentTime = Math.max(0, val - activeProject.clips[matchedIdx].startTime);
      }
    }
  };

  const handleTrackMuteToggle = () => {
    setIsAudioMuted(!isAudioMuted);
    if (audioRef.current) {
      audioRef.current.muted = !isAudioMuted;
    }
  };

  // Subtitle synchronization
  const getActiveWords = (): SubtitleWord[] => {
    return activeProject.subtitles.filter(
      (w) => currentTime >= w.start && currentTime <= w.end
    );
  };

  const activeWords = getActiveWords();

  // One-Click Render Simulator
  const handleExport = () => {
    setShowExportModal(true);
    setIsExporting(true);
    setExportProgress(0);
    setExportedUrl(null);
    logAnalyticsAction("EXPORT_START", `Initializing FFmpeg.wasm client GPU bundle for ${activeProject.title}`, 20);

    const steps = [
      { prg: 10, text: "Compiling HTML5 Canvas video streams..." },
      { prg: 25, text: "Linking voiceover audio with dark synthbeat overlays..." },
      { prg: 45, text: "Rasterizing dynamic high-impact yellow captions (30fps)..." },
      { prg: 65, text: "Applying Tactical Glass colour grading matrices..." },
      { prg: 85, text: "Rendering 1080x1920 portrait format containers..." },
      { prg: 100, text: "Finished! MP4 package fully compressed." }
    ];

    let currentStepIdx = 0;
    const interval = setInterval(() => {
      if (currentStepIdx < steps.length) {
        setExportProgress(steps[currentStepIdx].prg);
        setExportStep(steps[currentStepIdx].text);
        currentStepIdx++;
      } else {
        clearInterval(interval);
        setIsExporting(false);
        // Use the active clip's stock MP4 as a real downloadable test file
        setExportedUrl(activeProject.clips[0]?.videoUrl || "https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-40298-large.mp4");
        logAnalyticsAction("EXPORT_SUCCESS", `Composed finished MP4 for ${activeProject.title} using client GPU`, 0);
      }
    }, 1800);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6" id="editor-workspace">
      
      {/* 1. Left Smartphone Preview Column (9:16 Aspect) */}
      <div className="lg:col-span-4 flex flex-col items-center">
        
        {/* Phone Case Frame */}
        <div className="relative w-[285px] h-[505px] bg-[#09090D] rounded-[42px] p-2.5 border-4 border-slate-800/80 shadow-[0_0_50px_rgba(0,0,0,0.8)] overflow-hidden flex items-center justify-center">
          
          {/* Notch indicator */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-28 h-4.5 bg-black rounded-full z-40 flex items-center justify-center">
            <div className="w-2.5 h-2.5 rounded-full bg-slate-900 border border-slate-800" />
          </div>

          {/* Core Screen Stage */}
          <div className="relative w-full h-full bg-[#0D0D11] rounded-[32px] overflow-hidden group">
            
            {/* Embedded Multi-video container */}
            {activeProject.clips.map((clip, idx) => {
              const isActive = idx === activeClipIndex;
              return (
                <video
                  key={clip.clipIndex}
                  ref={(el) => {
                    videoRefs.current[clip.clipIndex] = el;
                  }}
                  src={clip.videoUrl}
                  loop
                  muted
                  playsInline
                  className={`absolute inset-0 w-full h-full object-cover select-none pointer-events-none transition-opacity duration-300 ${
                    isActive ? "opacity-100 z-10" : "opacity-0 z-0"
                  } ${
                    activeVideoFilter === "cyberpunk"
                      ? "hue-rotate-60 brightness-90 saturate-120"
                      : activeVideoFilter === "high-contrast"
                      ? "contrast-150 saturate-150 brightness-110"
                      : activeVideoFilter === "vintage-bw"
                      ? "grayscale contrast-125"
                      : activeVideoFilter === "vhs-static"
                      ? "sepia brightness-75 contrast-90 animate-pulse"
                      : ""
                  }`}
                />
              );
            })}

            {/* Simulated VHS Static scanlines overlay if selected */}
            {activeVideoFilter === "vhs-static" && (
              <div className="absolute inset-0 bg-[radial-gradient(transparent_40%,rgba(0,0,0,0.4))] bg-[linear-gradient(rgba(18,16,16,0)_50%,rgba(0,0,0,0.25)_50%),linear-gradient(90deg,rgba(255,0,0,0.06),rgba(0,255,0,0.02),rgba(0,0,255,0.06))] bg-[length:100%_4px,3px_100%] pointer-events-none z-20 opacity-40 animate-pulse" />
            )}

            {/* Overlays Canvas layer */}
            <div className="absolute inset-0 z-20 flex flex-col justify-between p-5 pointer-events-none">
              
              {/* Top Watermark */}
              <div className="flex justify-between items-center mt-6">
                <span className="text-[10px] font-mono font-bold text-white/80 bg-slate-950/70 border border-white/10 px-2 py-0.5 rounded-md tracking-wider uppercase">
                  {watermark || "@flexor.ai"}
                </span>
                <span className="text-[9px] font-mono text-cyan-400 bg-slate-950/70 px-1.5 py-0.5 rounded border border-cyan-500/20">
                  1080x1920
                </span>
              </div>

              {/* Center Caption / Synced High-impact subtitles */}
              <div className="flex flex-col items-center text-center px-2 space-y-2 mb-16">
                
                {/* Simulated Lower-Third Accent */}
                {lowerThirdText && (
                  <div className="bg-gradient-to-r from-transparent via-cyan-950/90 to-transparent border-y border-cyan-500/30 py-1 px-4 w-full">
                    <span className="text-[10px] font-mono font-bold tracking-widest text-cyan-400 uppercase">
                      {lowerThirdText}
                    </span>
                  </div>
                )}

                {/* Subtitle Words Panel */}
                <div className="min-h-[50px] flex items-center justify-center flex-wrap gap-2 pt-2">
                  {activeWords.length > 0 ? (
                    activeWords.map((w, idx) => (
                      <span
                        key={idx}
                        className="text-2xl font-sans font-black uppercase text-yellow-400 tracking-tight drop-shadow-[0_2px_5px_rgba(0,0,0,0.9)] animate-bounce"
                        style={{
                          textShadow: "-2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000, 2px 2px 0 #000, 0 3px 6px rgba(0,0,0,0.8)"
                        }}
                      >
                        {w.word}
                      </span>
                    ))
                  ) : (
                    // Fallback to active clip captionText if no exact subtitle aligns
                    <span
                      className="text-base font-sans font-extrabold uppercase text-white px-2 text-center"
                      style={{
                        textShadow: "-1.5px -1.5px 0 #000, 1.5px -1.5px 0 #000, -1.5px 1.5px 0 #000, 1.5px 1.5px 0 #000"
                      }}
                    >
                      {activeProject.clips[activeClipIndex]?.captionText}
                    </span>
                  )}
                </div>
              </div>
            </div>

            {/* Video Loading/Scraping placeholder */}
            {activeProject.clips[activeClipIndex]?.status === "PENDING" && (
              <div className="absolute inset-0 bg-slate-950/90 z-30 flex flex-col items-center justify-center p-6 text-center space-y-4">
                <RefreshCw className="w-8 h-8 text-cyan-400 animate-spin" />
                <div className="space-y-1">
                  <h4 className="text-xs font-semibold text-slate-200">Resolving Stock Media...</h4>
                  <p className="text-[10px] text-slate-500 font-mono">ENQUEUED ON CONVEX PIPELINE</p>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Playback Mini Controls */}
        <div className="flex items-center gap-4 mt-4 bg-slate-900/60 border border-slate-800/80 px-4 py-2.5 rounded-2xl w-full max-w-[285px] justify-between">
          <button
            onClick={() => {
              setCurrentTime(0);
              setActiveClipIndex(0);
            }}
            className="text-slate-400 hover:text-white p-1 rounded transition-colors"
            title="Reset Seeker"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            onClick={() => setIsPlaying(!isPlaying)}
            className="w-10 h-10 rounded-full bg-cyan-400 hover:bg-cyan-500 text-slate-950 flex items-center justify-center font-bold transition-all shadow-md active:scale-95"
            id="btn-play-pause"
          >
            {isPlaying ? <Pause className="w-4 h-4 fill-current" /> : <Play className="w-4 h-4 fill-current ml-0.5" />}
          </button>

          <span className="text-[11px] font-mono text-slate-400 font-bold">
            {currentTime.toFixed(1)}s / {duration.toFixed(1)}s
          </span>
        </div>
      </div>

      {/* 2. Right Multi-Track & Overlays Workspace Panel */}
      <div className="lg:col-span-8 space-y-6">
        
        {/* Dynamic Overlays Console & Audio Picker */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          
          {/* Overlays Customizer */}
          <div className="p-5 bg-[#0D0D11] border border-slate-800/50 rounded-2xl space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              Tactical Video Overlays
            </h3>

            <div className="space-y-3 text-xs">
              
              {/* Watermark input */}
              <div className="space-y-1">
                <label className="text-slate-400 font-medium block">Brand Watermark overlay</label>
                <input
                  type="text"
                  value={watermark}
                  onChange={(e) => setWatermark(e.target.value)}
                  className="w-full bg-[#16161E] border border-slate-800/50 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-colors"
                  placeholder="e.g., @economic.ethist"
                />
              </div>

              {/* Lower Third input */}
              <div className="space-y-1">
                <label className="text-slate-400 font-medium block">Lower-Third category overlay</label>
                <input
                  type="text"
                  value={lowerThirdText}
                  onChange={(e) => setLowerThirdText(e.target.value)}
                  className="w-full bg-[#16161E] border border-slate-800/50 rounded-lg px-3 py-1.5 text-slate-200 focus:outline-none focus:border-cyan-500/50 transition-colors"
                  placeholder="e.g., Billion Dollar Empires"
                />
              </div>

              {/* Colour Grading / Visual filter selector */}
              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium block">GPU Grading Matrix</label>
                <div className="grid grid-cols-5 gap-1">
                  {(["none", "cyberpunk", "high-contrast", "vintage-bw", "vhs-static"] as const).map((filter) => (
                    <button
                      key={filter}
                      onClick={() => setActiveVideoFilter(filter)}
                      className={`py-1 text-[9px] font-mono uppercase rounded-md border transition-all ${
                        activeVideoFilter === filter
                          ? "bg-cyan-500/10 border-cyan-500 text-cyan-400 font-bold"
                          : "bg-[#16161E] border-slate-800/50 text-slate-500 hover:text-slate-300"
                      }`}
                    >
                      {filter.replace("-", " ")}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Audio Tracks catalog */}
          <div className="p-5 bg-[#0D0D11] border border-slate-800/50 rounded-2xl space-y-4">
            <h3 className="text-sm font-semibold text-white flex items-center gap-2">
              <Music className="w-4 h-4 text-emerald-400" />
              Dynamic Audio Overlays (Dark Phonk)
            </h3>

            {/* HTML5 audio element */}
            {selectedAudioTrack && (
              <audio
                ref={audioRef}
                src={selectedAudioTrack.url}
                loop
                id="html5-audio-overlay"
              />
            )}

            <div className="space-y-3 text-xs">
              <div className="space-y-1.5">
                <label className="text-slate-400 font-medium block">Select Phonk/Synth Track</label>
                <div className="space-y-1.5 max-h-[100px] overflow-y-auto custom-scrollbar">
                  {availableTracks.map((track) => (
                    <button
                      key={track.id}
                      onClick={() => {
                        setSelectedAudioTrack(track);
                        logAnalyticsAction("AUDIO_CHANGE", `Linked background audio track: ${track.name}`, 0);
                      }}
                      className={`w-full p-2 rounded-lg border text-left flex justify-between items-center transition-colors ${
                        selectedAudioTrack?.id === track.id
                          ? "bg-[#16161E] border-emerald-500/30 text-emerald-400"
                          : "bg-[#16161E]/40 border-slate-800/50 text-slate-400 hover:bg-[#16161E]"
                      }`}
                    >
                      <span className="font-semibold truncate max-w-[170px]">{track.name}</span>
                      <span className="text-[9px] font-mono bg-[#16161E]/80 px-1.5 py-0.5 rounded text-slate-500 border border-slate-800/50">
                        {track.genre}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Audio Volume Controls */}
              <div className="flex items-center gap-3">
                <button
                  onClick={handleTrackMuteToggle}
                  className="p-1.5 bg-[#16161E] hover:bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800/50 rounded-lg transition-colors"
                >
                  {isAudioMuted ? <VolumeX className="w-4 h-4 text-red-400" /> : <Volume2 className="w-4 h-4" />}
                </button>
                <div className="flex-1 flex items-center gap-2">
                  <span className="text-[10px] text-slate-500">VOL</span>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={audioVolume}
                    onChange={(e) => {
                      const v = parseFloat(e.target.value);
                      setAudioVolume(v);
                      if (audioRef.current) {
                        audioRef.current.volume = isAudioMuted ? 0 : v;
                      }
                    }}
                    className="flex-1 h-1 bg-[#16161E] rounded-lg appearance-none cursor-pointer accent-cyan-400"
                  />
                  <span className="text-[10px] font-mono text-slate-400">
                    {Math.round(audioVolume * 100)}%
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 3. High-Fidelity Multi-Track Timeline Editor Stage */}
        <div className="p-6 bg-[#0D0D11] border border-slate-800/50 rounded-2xl space-y-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2">
            <div>
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Scissors className="w-4.5 h-4.5 text-cyan-400" />
                Multi-Track Timeline Controller
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">
                Adjust cut lengths, trigger scraper asset jobs, and verify synced subtitle tracks
              </p>
            </div>

            {/* One-Click Export Trigger */}
            <button
              onClick={handleExport}
              className="px-4 py-2 bg-gradient-to-r from-cyan-400 to-emerald-400 hover:from-cyan-500 hover:to-emerald-500 text-slate-950 text-xs font-bold rounded-xl flex items-center gap-1.5 transition-all shadow-md active:scale-95"
              id="btn-gpu-export"
            >
              <Download className="w-4 h-4 fill-current" />
              One-Click Export (MP4)
            </button>
          </div>

          {/* Master seeker track */}
          <div className="space-y-2">
            <div className="flex justify-between items-center">
              <span className="text-[10px] font-mono text-cyan-400">0.0s</span>
              <span className="text-xs font-mono font-bold text-white bg-[#16161E] px-2 py-0.5 rounded border border-slate-800/50">
                Seeker: {currentTime.toFixed(2)}s
              </span>
              <span className="text-[10px] font-mono text-slate-500">{duration.toFixed(1)}s</span>
            </div>
            <input
              type="range"
              min="0"
              max={duration}
              step="0.05"
              value={currentTime}
              onChange={handleSeek}
              className="w-full h-1.5 bg-[#16161E] rounded-lg appearance-none cursor-pointer accent-cyan-400"
            />
          </div>

          {/* The Tracks blocks stack */}
          <div className="space-y-4">
            
            {/* Track 1: Video Cuts */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <Film className="w-3.5 h-3.5 text-cyan-400" />
                Track 1: Video Clips (Cuts)
              </div>
              <div className="grid grid-cols-12 gap-2 bg-[#16161E]/40 p-2.5 rounded-xl border border-slate-800/50">
                {activeProject.clips.map((clip, index) => {
                  const isActive = index === activeClipIndex;
                  const clipPctWidth = Math.round(((clip.endTime - clip.startTime) / duration) * 100);
                  
                  return (
                    <div
                      key={clip.clipIndex}
                      onClick={() => {
                        setCurrentTime(clip.startTime);
                        setActiveClipIndex(index);
                      }}
                      className={`p-3 rounded-lg border transition-all cursor-pointer relative group flex flex-col justify-between h-20 col-span-4 ${
                        isActive
                          ? "bg-cyan-500/10 border-cyan-500"
                          : "bg-[#16161E] border-slate-800/50 hover:border-slate-700/50"
                      }`}
                    >
                      <div className="flex justify-between items-start">
                        <span className="text-[10px] font-mono font-bold text-slate-400">
                          Cut #{clip.clipIndex + 1}
                        </span>
                        <span className="text-[9px] font-mono text-slate-500">
                          {(clip.endTime - clip.startTime).toFixed(1)}s
                        </span>
                      </div>

                      <div className="truncate text-[10px] text-cyan-300 font-mono">
                        {clip.visualSearchQuery}
                      </div>

                      {/* Scrape asset again or preview */}
                      <div className="absolute right-2 bottom-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            triggerScrapeJob(activeProject.id, clip.clipIndex, clip.visualSearchQuery);
                          }}
                          className="p-1 bg-[#16161E] hover:bg-slate-800 text-cyan-400 rounded hover:border hover:border-cyan-500/20 text-[9px] flex items-center gap-0.5 font-mono"
                          title="Scrape and commit directly to GitLab LFS"
                        >
                          <RefreshCw className="w-2.5 h-2.5 animate-spin-hover" />
                          RE-SCRAPE
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Track 2: Audio Beats & Voiceover Overlay */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <Music className="w-3.5 h-3.5 text-emerald-400" />
                Track 2: Voiceover + Background Audio Track
              </div>
              <div className="bg-[#16161E]/40 p-3 rounded-xl border border-slate-800/50 flex items-center justify-between text-xs gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 flex items-center justify-center">
                    <Music className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="font-semibold text-slate-200 block">
                      {selectedAudioTrack ? selectedAudioTrack.name : "Muted"}
                    </span>
                    <span className="text-[10px] text-slate-500">
                      Synchronized master audio mixing loop
                    </span>
                  </div>
                </div>

                <div className="text-right">
                  <span className="text-[10px] font-mono text-slate-400 block">
                    VOL: {Math.round(audioVolume * 100)}%
                  </span>
                  <span className="text-[10px] text-emerald-400 bg-emerald-950/20 border border-emerald-900/40 px-1.5 py-0.5 rounded">
                    ACTIVE OVERLAY
                  </span>
                </div>
              </div>
            </div>

            {/* Track 3: Subtitle word sequences */}
            <div className="space-y-1.5">
              <div className="flex items-center gap-2 text-xs font-bold text-slate-400">
                <FontIcon className="w-3.5 h-3.5 text-yellow-400" />
                Track 3: Synced Captions (Subtitles Timeline)
              </div>
              <div className="bg-[#16161E]/40 p-3 rounded-xl border border-slate-800/50">
                {/* Horizontal scrollable subtitles segment */}
                <div className="flex gap-1.5 overflow-x-auto py-1 custom-scrollbar max-w-full">
                  {activeProject.subtitles.map((sub, idx) => {
                    const isActive = currentTime >= sub.start && currentTime <= sub.end;
                    return (
                      <div
                        key={idx}
                        onClick={() => setCurrentTime(sub.start)}
                        className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold border transition-colors cursor-pointer shrink-0 ${
                          isActive
                            ? "bg-yellow-400/20 border-yellow-400 text-yellow-300"
                            : "bg-[#16161E] border-slate-800/50 text-slate-400 hover:border-slate-700/50"
                        }`}
                      >
                        <span className="block">{sub.word}</span>
                        <span className="text-[8px] text-slate-500 font-normal">
                          {sub.start.toFixed(1)}s
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      {/* Exporter modal */}
      {showExportModal && (
        <div className="fixed inset-0 bg-black/80 backdrop-blur-md flex items-center justify-center z-50 p-4">
          <div className="bg-[#0D0D11] border border-slate-800/50 rounded-3xl p-6 w-full max-w-md space-y-6 relative overflow-hidden shadow-2xl">
            <div className="absolute top-0 right-0 w-64 h-64 bg-cyan-500/5 rounded-full blur-3xl pointer-events-none" />
            
            <div className="text-center space-y-2">
              <h3 className="text-lg font-sans font-bold text-white">
                {isExporting ? "Compiling Video Package" : "Export Completed"}
              </h3>
              <p className="text-xs text-slate-400">
                {isExporting ? "Processing layout frames on browser WebGL" : "Your high-retention video is ready for viral distribution"}
              </p>
            </div>

            {/* Progress segment */}
            <div className="space-y-4">
              <div className="relative">
                <div className="h-2 bg-[#16161E] rounded-full overflow-hidden border border-slate-800/20">
                  <div
                    className="h-full bg-gradient-to-r from-cyan-400 to-emerald-400 transition-all duration-300"
                    style={{ width: `${exportProgress}%` }}
                  />
                </div>
                <span className="absolute right-0 -top-6 text-xs font-mono font-bold text-cyan-400">
                  {exportProgress}%
                </span>
              </div>

              <div className="p-3 bg-[#16161E] rounded-xl border border-slate-800/50 flex items-start gap-2.5">
                {isExporting ? (
                  <RefreshCw className="w-4 h-4 text-cyan-400 animate-spin shrink-0 mt-0.5" />
                ) : (
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                )}
                <div className="space-y-0.5">
                  <span className="text-[11px] font-mono font-bold text-slate-400 block uppercase">
                    Status: {isExporting ? "RENDER_PIPELINE_RUNNING" : "RENDER_SUCCESS"}
                  </span>
                  <p className="text-xs text-slate-300">{exportStep || "Standing by..."}</p>
                </div>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3">
              <button
                onClick={() => {
                  setShowExportModal(false);
                  setIsPlaying(false);
                }}
                className="flex-1 py-2.5 bg-[#16161E] hover:bg-slate-800 text-slate-300 text-xs font-semibold rounded-xl border border-slate-800/50 transition-colors"
              >
                Close Editor
              </button>
              
              {!isExporting && exportedUrl && (
                <a
                  href={exportedUrl}
                  download={`${activeProject.title.replace(/\s+/g, "_")}_flexor.mp4`}
                  className="flex-1 py-2.5 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-950 text-xs font-bold rounded-xl flex items-center justify-center gap-1 shadow-md hover:scale-[1.01] active:scale-95 transition-all text-center"
                >
                  <Download className="w-3.5 h-3.5 fill-current" />
                  Download MP4
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
