import express from "express";
import path from "path";
import fs from "fs";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy-initialized Gemini client
let aiClient: GoogleGenAI | null = null;

function getGeminiClient(): GoogleGenAI {
  if (aiClient) return aiClient;
  
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    throw new Error(
      "GEMINI_API_KEY is not set or has a placeholder value. Please set up your GEMINI_API_KEY in the Secrets panel."
    );
  }

  aiClient = new GoogleGenAI({
    apiKey: apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
  return aiClient;
}

// HD Royalty-Free Loops mapped by keywords for real-time asset hydration
const MEDIA_CATALOGUE = [
  {
    id: "finance",
    keywords: ["finance", "chart", "market", "money", "stock", "business", "data", "percent", "economics", "trade", "investment", "tencent"],
    url: "https://assets.mixkit.co/videos/preview/mixkit-financial-charts-and-data-on-screens-41585-large.mp4"
  },
  {
    id: "tech_circuit",
    keywords: ["ai", "tech", "technology", "circuit", "silicon", "hardware", "glowing", "computer", "machine", "internet", "app"],
    url: "https://assets.mixkit.co/videos/preview/mixkit-circuit-board-with-glowing-blue-light-41579-large.mp4"
  },
  {
    id: "tech_matrix",
    keywords: ["digital", "cyberpunk", "connection", "lines", "neural", "network", "matrix", "hacking", "cyber", "data", "web"],
    url: "https://assets.mixkit.co/videos/preview/mixkit-abstract-glowing-digital-connection-lines-41584-large.mp4"
  },
  {
    id: "cyberpunk_city",
    keywords: ["city", "street", "neon", "traffic", "night", "building", "tokyo", "china", "shenzhen", "beijing", "timelapse", "road", "cars"],
    url: "https://assets.mixkit.co/videos/preview/mixkit-cyberpunk-neon-city-street-at-night-40298-large.mp4"
  },
  {
    id: "space",
    keywords: ["space", "universe", "star", "galaxy", "cosmos", "future", "sci-fi", "flying", "rocket", "orbit"],
    url: "https://assets.mixkit.co/videos/preview/mixkit-flying-through-stars-in-space-41586-large.mp4"
  },
  {
    id: "ocean_waves",
    keywords: ["nature", "ocean", "sea", "waves", "beach", "water", "earth", "aerial", "relaxing", "island"],
    url: "https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-waves-crashing-on-shore-34444-large.mp4"
  },
  {
    id: "abstract_glow",
    keywords: ["abstract", "particles", "glow", "energy", "background", "loop", "motion", "light", "waves"],
    url: "https://assets.mixkit.co/videos/preview/mixkit-glowing-particles-background-loop-41589-large.mp4"
  }
];

function findStockVideo(query: string): string {
  const lowercaseQuery = query.toLowerCase();
  for (const item of MEDIA_CATALOGUE) {
    if (item.keywords.some(kw => lowercaseQuery.includes(kw))) {
      return item.url;
    }
  }
  // Return random default if none matched
  return MEDIA_CATALOGUE[Math.floor(Math.random() * MEDIA_CATALOGUE.length)].url;
}

// ---------------- API Routes ----------------

// API: Generate Script via Gemini 3.5 Flash
app.post("/api/generate-script", async (req, res) => {
  try {
    const { topic, pacing = "fast", duration = 30 } = req.body;
    if (!topic) {
      return res.status(400).json({ error: "Topic is required" });
    }

    const client = getGeminiClient();
    
    const cutDuration = pacing === "fast" ? 1.8 : 3.0;
    const clipCount = Math.ceil(duration / cutDuration);

    const systemPrompt = `You are Flexor AI, an ultra-fast viral short-form video generator (for TikTok, Reels, Shorts).
Generate an engaging, high-retention script on the topic provided.
You must output a single JSON object matching the requested schema.
The video total duration must be approximately ${duration} seconds.
Provide exactly ${clipCount} clips/scenes, each lasting exactly ${cutDuration} seconds.
The clip timing should be sequential, starting at 0.0 seconds and ending at ${duration} seconds.
Also, break down the voiceover text into an array of subtitle words with precise sequential timestamp ranges (matching 0.0 to ${duration} seconds).
Each clip should have a highly contextual 'visualSearchQuery' to search vertical stock videos (e.g., "cyberpunk neon skyscrapers in rain", "financial chart rising rapidly", "cybernetic glowing brain connections").`;

    const userPrompt = `Topic: "${topic}"
Pacing mode: ${pacing} (${cutDuration}s per clip)
Target total duration: ${duration}s
Number of clips to generate: ${clipCount}`;

    console.log(`[Gemini API] Requesting script generation for "${topic}" (${duration}s, ${pacing} pacing)`);

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: userPrompt,
      config: {
        systemInstruction: systemPrompt,
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: {
              type: Type.STRING,
              description: "Catchy hook or viral title for the short-form video."
            },
            voiceoverText: {
              type: Type.STRING,
              description: "The complete, continuous voiceover text for the narrator."
            },
            clips: {
              type: Type.ARRAY,
              description: "The visual cuts and scenes sequence.",
              items: {
                type: Type.OBJECT,
                properties: {
                  clipIndex: { type: Type.INTEGER },
                  startTime: { type: Type.NUMBER, description: "Start time in seconds." },
                  endTime: { type: Type.NUMBER, description: "End time in seconds." },
                  visualSearchQuery: { type: Type.STRING, description: "Highly specific search terms for stock video media." },
                  captionText: { type: Type.STRING, description: "Bold, punchy visual subtitle overlay for this scene." }
                },
                required: ["clipIndex", "startTime", "endTime", "visualSearchQuery", "captionText"]
              }
            },
            subtitles: {
              type: Type.ARRAY,
              description: "Word-by-word timestamps synchronizing subtitles with voiceover.",
              items: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING },
                  start: { type: Type.NUMBER },
                  end: { type: Type.NUMBER }
                },
                required: ["word", "start", "end"]
              }
            }
          },
          required: ["title", "voiceoverText", "clips", "subtitles"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("Empty response from Gemini API");
    }

    const parsedData = JSON.parse(text);

    // Hydrate clips with high-fidelity stock video URLs based on search query
    parsedData.clips = parsedData.clips.map((clip: any) => ({
      ...clip,
      videoUrl: findStockVideo(clip.visualSearchQuery),
      status: "FETCHED"
    }));

    res.json(parsedData);
  } catch (error: any) {
    console.error("[Gemini API Error]:", error);
    res.status(500).json({
      error: error.message || "Failed to generate AI script",
      details: "Ensure GEMINI_API_KEY is configured in the Settings > Secrets panel."
    });
  }
});

// API: Search/Commit Media fallback simulator
app.post("/api/fetch-stock-asset", (req, res) => {
  const { query } = req.body;
  if (!query) {
    return res.status(400).json({ error: "Query is required" });
  }
  const videoUrl = findStockVideo(query);
  res.json({
    query,
    videoUrl,
    provider: "Mixkit CDN (Fallback to GitLab LFS Sync)",
    resolution: "1080x1920 (HD Vertical Mode)",
    committedToLFS: true,
    fileSizeMB: (Math.random() * 4 + 2).toFixed(2),
    commitHash: "gl_lfs_" + Math.random().toString(16).substring(2, 10)
  });
});

// ---------------- Full-stack Serving & Vite Setup ----------------

async function bootstrap() {
  if (process.env.NODE_ENV !== "production") {
    console.log("[Flexor Server] Integrating Vite Dev Middleware...");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    console.log("[Flexor Server] Production mode. Serving built client assets...");
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`[Flexor Full-stack] Server running on http://localhost:${PORT}`);
  });
}

bootstrap();
