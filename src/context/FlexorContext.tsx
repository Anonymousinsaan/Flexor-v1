import React, { createContext, useContext, useState, useEffect } from "react";
import { Project, ScrapeJob, UserCredits, AnalyticsLog, AudioTrack, TimelineClip } from "../types";

interface FlexorContextType {
  // PocketBase Auth state
  user: { id: string; email: string; name: string; avatarUrl: string } | null;
  isAuthenticated: boolean;
  loginMock: (email: string) => void;
  logoutMock: () => void;

  // Convex DB real-time collections
  projects: Project[];
  activeProject: Project | null;
  setActiveProject: (p: Project | null) => void;
  createProject: (title: string, topic: string, pacing: "fast" | "medium", duration: number) => Promise<Project>;
  updateProjectClips: (projectId: string, clips: TimelineClip[]) => void;
  deleteProject: (projectId: string) => void;

  // Convex scraper jobs
  scrapeJobs: ScrapeJob[];
  triggerScrapeJob: (projectId: string, clipIndex: number, query: string) => Promise<void>;

  // Neon Postgres Analytics & Credits
  credits: UserCredits;
  deductCredits: (amount: number) => void;
  addCredits: (amount: number) => void;
  analyticsLogs: AnalyticsLog[];
  logAnalyticsAction: (action: string, details: string, creditsUsed: number) => void;

  // Audio settings
  availableTracks: AudioTrack[];
  selectedAudioTrack: AudioTrack | null;
  setSelectedAudioTrack: (t: AudioTrack | null) => void;
  audioVolume: number;
  setAudioVolume: (v: number) => void;

  // Global Overlay Configuration
  watermark: string;
  setWatermark: (w: string) => void;
  lowerThirdText: string;
  setLowerThirdText: (t: string) => void;
  activeVideoFilter: "none" | "cyberpunk" | "high-contrast" | "vintage-bw" | "vhs-static";
  setActiveVideoFilter: (f: "none" | "cyberpunk" | "high-contrast" | "vintage-bw" | "vhs-static") => void;

  // Background state indicators
  isGeneratingScript: boolean;
  setIsGeneratingScript: (b: boolean) => void;
  generationError: string | null;
  setGenerationError: (s: string | null) => void;
}

const FlexorContext = createContext<FlexorContextType | undefined>(undefined);

// Static Phonk / Synth tracks
const TRACKS_CATALOG: AudioTrack[] = [
  { id: "phonk_1", name: "Tokyo Drift Phonk (High Energy)", genre: "Phonk", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: 372 },
  { id: "phonk_2", name: "Cyberpunk Phonk Fury", genre: "Phonk", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: 423 },
  { id: "synth_1", name: "Dark Synthwave Outrun", genre: "Synthwave", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: 302 },
  { id: "synth_2", name: "Obsidian Night Drive", genre: "Synthwave", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: 345 }
];

export const FlexorProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // PocketBase Auth emulation
  const [user, setUser] = useState<{ id: string; email: string; name: string; avatarUrl: string } | null>({
    id: "pb_usr_9021",
    email: "ayush4ru@gmail.com",
    name: "Ayush",
    avatarUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=150"
  });
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(true);

  // Convex DB emulated tables
  const [projects, setProjects] = useState<Project[]>([
    {
      id: "proj_01",
      userId: "pb_usr_9021",
      title: "Tencent: China's Everything App",
      voiceoverText: "Tencent rules everything in China. From WeChat payments to gaming, they've built a multi-trillion dollar digital fortress that dictates daily life.",
      clips: [
        {
          clipIndex: 0,
          startTime: 0,
          endTime: 2,
          visualSearchQuery: "shenzhen skyscraper night street neon",
          captionText: "Tencent rules everything in China",
          videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-40298-large.mp4",
          status: "FETCHED"
        },
        {
          clipIndex: 1,
          startTime: 2,
          endTime: 4,
          visualSearchQuery: "financial stock market charts rising",
          captionText: "From WeChat payments to gaming empire",
          videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-financial-charts-and-data-on-screens-41585-large.mp4",
          status: "FETCHED"
        },
        {
          clipIndex: 2,
          startTime: 4,
          endTime: 6,
          visualSearchQuery: "neural network glowing connections",
          captionText: "A multi-trillion dollar digital fortress",
          videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-digital-connection-lines-41584-large.mp4",
          status: "FETCHED"
        }
      ],
      subtitles: [
        { word: "Tencent", start: 0, end: 0.5 },
        { word: "rules", start: 0.5, end: 1.0 },
        { word: "everything", start: 1.0, end: 1.5 },
        { word: "in", start: 1.5, end: 1.8 },
        { word: "China.", start: 1.8, end: 2.0 },
        { word: "From", start: 2.0, end: 2.4 },
        { word: "WeChat", start: 2.4, end: 2.8 },
        { word: "payments", start: 2.8, end: 3.2 },
        { word: "to", start: 3.2, end: 3.5 },
        { word: "gaming", start: 3.5, end: 4.0 },
        { word: "they've", start: 4.0, end: 4.4 },
        { word: "built", start: 4.4, end: 4.8 },
        { word: "a", start: 4.8, end: 5.0 },
        { word: "digital", start: 5.0, end: 5.3 },
        { word: "fortress", start: 5.3, end: 5.7 },
        { word: "of", start: 5.7, end: 5.9 },
        { word: "power.", start: 5.9, end: 6.0 }
      ],
      status: "READY",
      createdAt: "2026-07-20T19:30:00Z",
      duration: 6,
      pacing: "fast"
    },
    {
      id: "proj_02",
      userId: "pb_usr_9021",
      title: "The AI Revolution of 2026",
      voiceoverText: "AI is moving at supersonic speeds. What used to take years of complex development now happens in minutes inside local containers.",
      clips: [
        {
          clipIndex: 0,
          startTime: 0,
          endTime: 3,
          visualSearchQuery: "circuit board glowing blue speed microchip",
          captionText: "AI is moving at supersonic speeds",
          videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-circuit-board-with-glowing-blue-light-41579-large.mp4",
          status: "FETCHED"
        },
        {
          clipIndex: 1,
          startTime: 3,
          endTime: 6,
          visualSearchQuery: "universe flying fast through cosmos stars",
          captionText: "What used to take years now takes minutes",
          videoUrl: "https://assets.mixkit.co/videos/preview/mixkit-flying-through-stars-in-space-41586-large.mp4",
          status: "FETCHED"
        }
      ],
      subtitles: [
        { word: "AI", start: 0, end: 0.6 },
        { word: "is", start: 0.6, end: 1.0 },
        { word: "moving", start: 1.0, end: 1.5 },
        { word: "at", start: 1.5, end: 1.8 },
        { word: "supersonic", start: 1.8, end: 2.4 },
        { word: "speeds.", start: 2.4, end: 3.0 },
        { word: "What", start: 3.0, end: 3.5 },
        { word: "used", start: 3.5, end: 4.0 },
        { word: "to", start: 4.0, end: 4.3 },
        { word: "take", start: 4.3, end: 4.6 },
        { word: "years", start: 4.6, end: 5.0 },
        { word: "takes", start: 5.0, end: 5.4 },
        { word: "minutes.", start: 5.4, end: 6.0 }
      ],
      status: "READY",
      createdAt: "2026-07-20T20:15:00Z",
      duration: 6,
      pacing: "medium"
    }
  ]);

  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [scrapeJobs, setScrapeJobs] = useState<ScrapeJob[]>([]);

  // Neon Postgres user metrics table
  const [credits, setCredits] = useState<UserCredits>({
    userId: "pb_usr_9021",
    creditsRemaining: 450,
    totalVideosExported: 18
  });

  const [analyticsLogs, setAnalyticsLogs] = useState<AnalyticsLog[]>([
    { id: "log_01", action: "USER_AUTH", details: "PocketBase verified user Ayush session active", creditsUsed: 0, timestamp: "2026-07-20T21:00:00Z" },
    { id: "log_02", action: "CONVEX_INIT", details: "Convex schema bound with projects & jobs tables", creditsUsed: 0, timestamp: "2026-07-20T21:01:00Z" },
    { id: "log_03", action: "SCRIPT_GEN", details: "Generated OmniRoute JSON Script for 'Tencent: China's Everything App'", creditsUsed: 10, timestamp: "2026-07-20T21:02:00Z" }
  ]);

  // Audio configurations
  const [selectedAudioTrack, setSelectedAudioTrack] = useState<AudioTrack | null>(TRACKS_CATALOG[0]);
  const [audioVolume, setAudioVolume] = useState<number>(0.5);

  // Overlay assets
  const [watermark, setWatermark] = useState<string>("@flexor.ai");
  const [lowerThirdText, setLowerThirdText] = useState<string>("Billion Dollar Empires");
  const [activeVideoFilter, setActiveVideoFilter] = useState<"none" | "cyberpunk" | "high-contrast" | "vintage-bw" | "vhs-static">("cyberpunk");

  // Loading states
  const [isGeneratingScript, setIsGeneratingScript] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  useEffect(() => {
    if (projects.length > 0 && !activeProject) {
      setActiveProject(projects[0]);
    }
  }, [projects]);

  // PocketBase handlers
  const loginMock = (email: string) => {
    const name = email.split("@")[0];
    setUser({
      id: "pb_usr_9021",
      email,
      name: name.charAt(0).toUpperCase() + name.slice(1),
      avatarUrl: `https://api.dicebear.com/7.x/identicon/svg?seed=${name}`
    });
    setIsAuthenticated(true);
    logAnalyticsAction("USER_LOGIN", `Logged in via PocketBase Auth: ${email}`, 0);
  };

  const logoutMock = () => {
    setUser(null);
    setIsAuthenticated(false);
    logAnalyticsAction("USER_LOGOUT", "PocketBase session terminated", 0);
  };

  // Convex actions
  const createProject = async (title: string, topic: string, pacing: "fast" | "medium", duration: number): Promise<Project> => {
    setIsGeneratingScript(true);
    setGenerationError(null);
    logAnalyticsAction("OMNIROUTE_REQ", `Requesting AI Script from OmniRoute fallback for topic: ${topic}`, 10);

    try {
      const response = await fetch("/api/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, pacing, duration }),
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || "Failed to generate script");
      }

      const rawJson = await response.json();

      const newProj: Project = {
        id: "proj_" + Math.random().toString(36).substring(2, 9),
        userId: user?.id || "pb_usr_anonymous",
        title: title || rawJson.title || "Untitled Viral Short",
        voiceoverText: rawJson.voiceoverText,
        clips: rawJson.clips,
        subtitles: rawJson.subtitles,
        status: "READY",
        createdAt: new Date().toISOString(),
        duration: duration,
        pacing: pacing
      };

      setProjects(prev => [newProj, ...prev]);
      setActiveProject(newProj);
      deductCredits(10);
      logAnalyticsAction("PROJECT_CREATED", `Convex DB committed project: ${newProj.title}`, 0);
      setIsGeneratingScript(false);
      return newProj;
    } catch (err: any) {
      console.error(err);
      setGenerationError(err.message || "Unknown error occurred.");
      setIsGeneratingScript(false);
      throw err;
    }
  };

  const updateProjectClips = (projectId: string, clips: TimelineClip[]) => {
    setProjects(prev => prev.map(p => {
      if (p.id === projectId) {
        return { ...p, clips };
      }
      return p;
    }));
    if (activeProject?.id === projectId) {
      setActiveProject(prev => prev ? { ...prev, clips } : null);
    }
    logAnalyticsAction("TIMELINE_EDIT", `Convex DB updated track states for project ${projectId}`, 0);
  };

  const deleteProject = (projectId: string) => {
    setProjects(prev => prev.filter(p => p.id !== projectId));
    if (activeProject?.id === projectId) {
      setActiveProject(null);
    }
    logAnalyticsAction("PROJECT_DELETE", `Removed project ${projectId} from Convex DB`, 0);
  };

  // Convex Scraper queue simulator
  const triggerScrapeJob = async (projectId: string, clipIndex: number, query: string) => {
    const job: ScrapeJob = {
      id: "job_" + Math.random().toString(36).substring(2, 9),
      projectId,
      query,
      clipIndex,
      status: "QUEUED",
      timestamp: new Date().toISOString()
    };

    setScrapeJobs(prev => [job, ...prev]);
    logAnalyticsAction("SCRAPE_QUEUE", `Enqueuing scraper job for "${query}" clip #${clipIndex}`, 0);

    // Simulate transition status (QUEUED -> PROCESSING -> DONE)
    setTimeout(() => {
      setScrapeJobs(prev => prev.map(j => j.id === job.id ? { ...j, status: "PROCESSING" } : j));
    }, 1500);

    setTimeout(async () => {
      try {
        const response = await fetch("/api/fetch-stock-asset", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query })
        });
        const data = await response.json();

        setProjects(prev => prev.map(p => {
          if (p.id === projectId) {
            const updatedClips = p.clips.map(c => {
              if (c.clipIndex === clipIndex) {
                return { ...c, videoUrl: data.videoUrl, status: "FETCHED" as const };
              }
              return c;
            });
            return { ...p, clips: updatedClips };
          }
          return p;
        }));

        setScrapeJobs(prev => prev.map(j => j.id === job.id ? { ...j, status: "DONE" as const, url: data.videoUrl } : j));

        if (activeProject?.id === projectId) {
          setActiveProject(prev => {
            if (!prev) return null;
            const updatedClips = prev.clips.map(c => {
              if (c.clipIndex === clipIndex) {
                return { ...c, videoUrl: data.videoUrl, status: "FETCHED" as const };
              }
              return c;
            });
            return { ...prev, clips: updatedClips };
          });
        }

        logAnalyticsAction("SCRAPE_DONE", `Media resolved: Committed stock MP4 directly to GitLab LFS Pipeline`, 2);
        deductCredits(2);
      } catch (err) {
        console.error("Scraper job failed:", err);
      }
    }, 4000);
  };

  // Credit controller
  const deductCredits = (amount: number) => {
    setCredits(prev => ({
      ...prev,
      creditsRemaining: Math.max(0, prev.creditsRemaining - amount)
    }));
  };

  const addCredits = (amount: number) => {
    setCredits(prev => ({
      ...prev,
      creditsRemaining: prev.creditsRemaining + amount
    }));
    logAnalyticsAction("CREDIT_BOOST", `Added ${amount} promotional video credits`, 0);
  };

  const logAnalyticsAction = (action: string, details: string, creditsUsed: number) => {
    const newLog: AnalyticsLog = {
      id: "log_" + Math.random().toString(36).substring(2, 9),
      action,
      details,
      creditsUsed,
      timestamp: new Date().toISOString()
    };
    setAnalyticsLogs(prev => [newLog, ...prev]);
  };

  return (
    <FlexorContext.Provider value={{
      user,
      isAuthenticated,
      loginMock,
      logoutMock,
      projects,
      activeProject,
      setActiveProject,
      createProject,
      updateProjectClips,
      deleteProject,
      scrapeJobs,
      triggerScrapeJob,
      credits,
      deductCredits,
      addCredits,
      analyticsLogs,
      logAnalyticsAction,
      availableTracks: TRACKS_CATALOG,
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
      isGeneratingScript,
      setIsGeneratingScript,
      generationError,
      setGenerationError
    }}>
      {children}
    </FlexorContext.Provider>
  );
};

export const useFlexor = () => {
  const context = useContext(FlexorContext);
  if (!context) throw new Error("useFlexor must be used within a FlexorProvider");
  return context;
};
