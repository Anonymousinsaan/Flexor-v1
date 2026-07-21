import React, { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { Project, ScrapeJob, UserCredits, AnalyticsLog, AudioTrack, TimelineClip } from "../types";
import { authenticateWithEmail, registerUser, logoutPocketBase, isAuthenticatedPocketBase, getCurrentPocketBaseUser, PocketBaseUser } from "../services/pocketbase";

export interface FlexorContextType {
  user: PocketBaseUser | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (email: string, password: string, name: string) => Promise<void>;
  logout: () => Promise<void>;

  projects: Project[];
  activeProject: Project | null;
  setActiveProject: (p: Project | null) => void;
  createProject: (title: string, topic: string, pacing: "fast" | "medium", duration: number) => Promise<Project>;
  updateProjectClips: (projectId: string, clips: TimelineClip[]) => Promise<void>;
  deleteProject: (projectId: string) => Promise<void>;

  scrapeJobs: ScrapeJob[];
  triggerScrapeJob: (projectId: string, clipIndex: number, query: string) => Promise<void>;

  credits: UserCredits;
  deductCredits: (amount: number) => Promise<void>;
  addCredits: (amount: number) => Promise<void>;
  analyticsLogs: AnalyticsLog[];
  logAnalyticsAction: (action: string, details: string, creditsUsed: number) => Promise<void>;

  availableTracks: AudioTrack[];
  selectedAudioTrack: AudioTrack | null;
  setSelectedAudioTrack: (t: AudioTrack | null) => void;
  audioVolume: number;
  setAudioVolume: (v: number) => void;

  watermark: string;
  setWatermark: (w: string) => void;
  lowerThirdText: string;
  setLowerThirdText: (t: string) => void;
  activeVideoFilter: "none" | "cyberpunk" | "high-contrast" | "vintage-bw" | "vhs-static";
  setActiveVideoFilter: (f: "none" | "cyberpunk" | "high-contrast" | "vintage-bw" | "vhs-static") => void;

  isGeneratingScript: boolean;
  setIsGeneratingScript: (b: boolean) => void;
  generationError: string | null;
  setGenerationError: (s: string | null) => void;
}

const FlexorContext = createContext<FlexorContextType | undefined>(undefined);

const TRACKS_CATALOG: AudioTrack[] = [
  { id: "phonk_1", name: "Tokyo Drift Phonk (High Energy)", genre: "Phonk", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3", duration: 372 },
  { id: "phonk_2", name: "Cyberpunk Phonk Fury", genre: "Phonk", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3", duration: 423 },
  { id: "synth_1", name: "Dark Synthwave Outrun", genre: "Synthwave", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3", duration: 302 },
  { id: "synth_2", name: "Obsidian Night Drive", genre: "Synthwave", url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3", duration: 345 },
];

export const FlexorProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<PocketBaseUser | null>(null);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [projects, setProjects] = useState<Project[]>([]);
  const [activeProject, setActiveProject] = useState<Project | null>(null);
  const [scrapeJobs, setScrapeJobs] = useState<ScrapeJob[]>([]);
  const [credits, setCredits] = useState<UserCredits>({ userId: "", creditsRemaining: 0, totalVideosExported: 0 });
  const [analyticsLogs, setAnalyticsLogs] = useState<AnalyticsLog[]>([]);
  const [selectedAudioTrack, setSelectedAudioTrack] = useState<AudioTrack | null>(TRACKS_CATALOG[0]);
  const [audioVolume, setAudioVolume] = useState<number>(0.5);
  const [watermark, setWatermark] = useState<string>("@flexor.ai");
  const [lowerThirdText, setLowerThirdText] = useState<string>("Billion Dollar Empires");
  const [activeVideoFilter, setActiveVideoFilter] = useState<"none" | "cyberpunk" | "high-contrast" | "vintage-bw" | "vhs-static">("cyberpunk");
  const [isGeneratingScript, setIsGeneratingScript] = useState<boolean>(false);
  const [generationError, setGenerationError] = useState<string | null>(null);

  // Initialize auth state
  useEffect(() => {
    const initAuth = async () => {
      try {
        if (isAuthenticatedPocketBase()) {
          const user = getCurrentPocketBaseUser();
          if (user) {
            setUser(user);
            setIsAuthenticated(true);
            await loadUserData(user.id);
          }
        }
      } catch (err) {
        console.error("[Auth Init] Failed:", err);
      }
    };
    initAuth();
  }, []);

  const safeJsonParse = async (response: Response) => {
    const contentType = response.headers.get("content-type") || "";
    if (!contentType.includes("application/json") && !contentType.includes("application/json;")) {
      const text = await response.text();
      const snippet = text.substring(0, 100);
      throw new Error(
        `Backend API server is not running or unreachable. ` +
        `Expected JSON but got HTML (starts with: "${snippet.trim()}"). ` +
        `Make sure the Express dev server is started with "bun run dev".`
      );
    }
    return response.json();
  };

  const loadUserData = async (userId: string) => {
    try {
      const [projectsRes, creditsRes, logsRes] = await Promise.all([
        fetch(`/api/projects?userId=${userId}`).then((r) => safeJsonParse(r)),
        fetch(`/api/credits?userId=${userId}`).then((r) => safeJsonParse(r)),
        fetch(`/api/analytics/logs?userId=${userId}`).then((r) => safeJsonParse(r)),
      ]);
      setProjects(projectsRes || []);
      setCredits(creditsRes || { userId, creditsRemaining: 0, totalVideosExported: 0 });
      setAnalyticsLogs(logsRes || []);
    } catch (err) {
      console.error("[Data Load] Failed:", err);
    }
  };

  const login = async (email: string, password: string) => {
    const user = await authenticateWithEmail(email, password);
    setUser(user);
    setIsAuthenticated(true);
    await loadUserData(user.id);
  };

  const register = async (email: string, password: string, name: string) => {
    const user = await registerUser(email, password, name);
    setUser(user);
    setIsAuthenticated(true);
    await loadUserData(user.id);
  };

  const logout = async () => {
    await logoutPocketBase();
    setUser(null);
    setIsAuthenticated(false);
    setProjects([]);
    setActiveProject(null);
    setCredits({ userId: "", creditsRemaining: 0, totalVideosExported: 0 });
    setAnalyticsLogs([]);
  };

  const createProject = async (title: string, topic: string, pacing: "fast" | "medium", duration: number): Promise<Project> => {
    setIsGeneratingScript(true);
    setGenerationError(null);

    try {
      const response = await fetch("/api/generate-script", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ topic, pacing, duration, userId: user?.id }),
      });

      if (!response.ok) {
        const contentType = response.headers.get("content-type") || "";
        if (contentType.includes("application/json")) {
          const errData = await response.json();
          throw new Error(errData.error || "Failed to generate script");
        } else {
          const text = await response.text();
          const snippet = text.substring(0, 100);
          throw new Error(
            `Backend API server is not running or unreachable. ` +
            `Expected JSON error but got HTML (starts with: "${snippet.trim()}"). ` +
            `Make sure the Express dev server is started with "bun run dev".`
          );
        }
      }

      const rawJson = await safeJsonParse(response);

      const newProj: Project = {
        id: rawJson.id,
        userId: user?.id || "pb_usr_anonymous",
        title: title || rawJson.title || "Untitled Viral Short",
        voiceoverText: rawJson.voiceoverText,
        clips: rawJson.clips,
        subtitles: rawJson.subtitles,
        status: rawJson.status || "READY",
        createdAt: new Date(rawJson.createdAt).toISOString(),
        duration,
        pacing,
      };

      setProjects((prev) => [newProj, ...prev]);
      setActiveProject(newProj);

      // Refresh credits and logs
      await loadUserData(user?.id || "pb_usr_9021");

      setIsGeneratingScript(false);
      return newProj;
    } catch (err: any) {
      console.error(err);
      setGenerationError(err.message || "Unknown error occurred.");
      setIsGeneratingScript(false);
      throw err;
    }
  };

  const updateProjectClips = async (projectId: string, clips: TimelineClip[]) => {
    setProjects((prev) => prev.map((p) => (p.id === projectId ? { ...p, clips } : p)));
    if (activeProject?.id === projectId) {
      setActiveProject((prev) => (prev ? { ...prev, clips } : null));
    }

    try {
      await fetch(`/api/projects/${projectId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ clips }),
      });
    } catch (err) {
      console.error("[Project Update] Failed:", err);
    }
  };

  const deleteProject = async (projectId: string) => {
    setProjects((prev) => prev.filter((p) => p.id !== projectId));
    if (activeProject?.id === projectId) {
      setActiveProject(null);
    }

    try {
      await fetch(`/api/projects/${projectId}`, { method: "DELETE" });
    } catch (err) {
      console.error("[Project Delete] Failed:", err);
    }
  };

  const triggerScrapeJob = async (projectId: string, clipIndex: number, query: string) => {
    const job: ScrapeJob = {
      id: "job_" + Math.random().toString(36).substring(2, 9),
      projectId,
      query,
      clipIndex,
      status: "QUEUED",
      timestamp: new Date().toISOString(),
    };

    setScrapeJobs((prev) => [job, ...prev]);

    setTimeout(() => {
      setScrapeJobs((prev) => prev.map((j) => (j.id === job.id ? { ...j, status: "PROCESSING" } : j)));
    }, 1500);

    setTimeout(async () => {
      try {
        const response = await fetch("/api/fetch-stock-asset", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ query }),
        });
        const data = await response.json();

        setProjects((prev) =>
          prev.map((p) => {
            if (p.id === projectId) {
              const updatedClips = p.clips.map((c) =>
                c.clipIndex === clipIndex ? { ...c, videoUrl: data.url, status: "FETCHED" as const } : c
              );
              return { ...p, clips: updatedClips };
            }
            return p;
          })
        );

        setScrapeJobs((prev) => prev.map((j) => (j.id === job.id ? { ...j, status: "DONE" as const, url: data.url } : j)));

        if (activeProject?.id === projectId) {
          setActiveProject((prev) => {
            if (!prev) return null;
            const updatedClips = prev.clips.map((c) =>
              c.clipIndex === clipIndex ? { ...c, videoUrl: data.url, status: "FETCHED" as const } : c
            );
            return { ...prev, clips: updatedClips };
          });
        }

        await loadUserData(user?.id || "pb_usr_9021");
      } catch (err) {
        console.error("Scraper job failed:", err);
      }
    }, 4000);
  };

  const deductCredits = async (amount: number) => {
    setCredits((prev) => ({
      ...prev,
      creditsRemaining: Math.max(0, prev.creditsRemaining - amount),
    }));

    try {
      await fetch("/api/credits/deduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user?.id, amount }),
      });
    } catch (err) {
      console.error("[Credit Deduct] Failed:", err);
    }
  };

  const addCredits = async (amount: number) => {
    setCredits((prev) => ({
      ...prev,
      creditsRemaining: prev.creditsRemaining + amount,
    }));

    try {
      await fetch("/api/credits/deduct", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ userId: user?.id, amount: -amount }),
      });
    } catch (err) {
      console.error("[Credit Add] Failed:", err);
    }
  };

  const logAnalyticsAction = async (action: string, details: string, creditsUsed: number) => {
    const newLog: AnalyticsLog = {
      id: "log_" + Math.random().toString(36).substring(2, 9),
      action,
      details,
      creditsUsed,
      timestamp: new Date().toISOString(),
    };

    setAnalyticsLogs((prev) => [newLog, ...prev]);

    try {
      await fetch("/api/analytics/logs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId: user?.id || "pb_usr_9021",
          action,
          details,
          creditsUsed,
        }),
      });
    } catch (err) {
      console.error("[Analytics Log] Failed:", err);
    }
  };

  return (
    <FlexorContext.Provider
      value={{
        user,
        isAuthenticated,
        login,
        register,
        logout,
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
        setGenerationError,
      }}
    >
      {children}
    </FlexorContext.Provider>
  );
};

export const useFlexor = (): FlexorContextType => {
  const context = useContext(FlexorContext);
  if (!context) throw new Error("useFlexor must be used within a FlexorProvider");
  return context;
};
