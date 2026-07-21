export interface TimelineClip {
  clipIndex: number;
  startTime: number;
  endTime: number;
  visualSearchQuery: string;
  captionText: string;
  videoUrl: string;
  status: "PENDING" | "FETCHED";
}

export interface SubtitleWord {
  word: string;
  start: number;
  end: number;
}

export interface Project {
  id: string;
  userId: string;
  title: string;
  voiceoverText: string;
  clips: TimelineClip[];
  subtitles: SubtitleWord[];
  status: "DRAFT" | "SCRAPING" | "READY" | "EXPORTING";
  createdAt: string;
  duration: number;
  pacing: "fast" | "medium";
}

export interface ScrapeJob {
  id: string;
  projectId: string;
  query: string;
  clipIndex: number;
  status: "QUEUED" | "PROCESSING" | "DONE";
  url?: string;
  timestamp: string;
}

export interface UserCredits {
  userId: string;
  creditsRemaining: number;
  totalVideosExported: number;
}

export interface AnalyticsLog {
  id: string;
  action: string;
  details: string;
  creditsUsed: number;
  timestamp: string;
}

export interface AudioTrack {
  id: string;
  name: string;
  genre: string;
  url: string;
  duration: number;
}
