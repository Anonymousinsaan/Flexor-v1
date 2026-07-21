# Flexor Suite — AI-Powered Viral Video Creator

<p align="center">
  <strong>F</strong>LEXOR <strong>SUITE</strong> — VIRAL EDITS<br/>
  <em>Fast-paced cuts, captions, stock clips, and heavy phonk overlays.</em>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-19-61DAFB?logo=react" alt="React" />
  <img src="https://img.shields.io/badge/TypeScript-5.8-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/Vite-6-646CFF?logo=vite" alt="Vite" />
  <img src="https://img.shields.io/badge/Tailwind_CSS-4-06B6D4?logo=tailwindcss" alt="Tailwind CSS" />
  <img src="https://img.shields.io/badge/Node.js-Express-339933?logo=node.js" alt="Node.js" />
  <img src="https://img.shields.io/badge/Gemini-AI-Google-4285F4" alt="Gemini AI" />
</p>

---

## 🎬 What is Flexor Suite?

Flexor Suite is a full-stack web application for creating **high-retention viral short-form videos** optimized for TikTok, Instagram Reels, and YouTube Shorts. It uses AI to generate structured video scripts with clips, voiceover text, and word-by-word subtitles — then hydrates each scene with curated stock footage.

### Key Features

| Feature | Description |
|---------|-------------|
| 🤖 **AI Script Generation** | Generate complete video scripts via Google Gemini AI — clips, captions, voiceover, and subtitles |
| 🎬 **Timeline Editor** | Drag-and-drop clip arrangement with real-time preview and caption overlays |
| 📚 **Media Library** | Curated phonk/synthwave audio tracks and stock video assets |
| 🔐 **PocketBase Auth** | Secure user authentication with email/password registration |
| 🗄️ **Convex Backend** | Real-time database for projects, jobs, credits, and analytics |
| 📊 **Analytics Dashboard** | Track user actions, credits, and system health via Neon PostgreSQL |
| 🎨 **Cyberpunk UI** | Dark, immersive interface with particle effects and gradient accents |
| 🔍 **Stock Video Fetching** | Multi-source stock footage from Pixabay, Pexels, and Mixkit CDN |
| 💰 **Credit System** | Usage-based credit tracking for script generation and media fetching |

---

## 🏗️ Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | React 19, TypeScript 5.8, Vite 6, Tailwind CSS 4, Framer Motion |
| **Backend** | Node.js, Express 4, esbuild (bundling) |
| **Database** | Convex (real-time), Neon PostgreSQL (analytics) |
| **Auth** | PocketBase |
| **AI** | Google Gemini 3.5 Flash |
| **Stock Media** | Pixabay API, Pexels API, Mixkit CDN |
| **Storage** | GitLab LFS (asset commits) |

---

## 🚀 Quick Start

### Prerequisites

- **Node.js** ≥ 18
- **Bun** (recommended) or npm
- **Git**

### Installation

```bash
# Clone the repository
git clone https://github.com/Anonymousinsaan/Flexor-v1.git
cd Flexor-v1

# Checkout the V1 branch (full-featured version)
git checkout V1

# Install dependencies
bun install
# or
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
# Required — Google Gemini AI
GEMINI_API_KEY=your_gemini_api_key

# PocketBase Auth
VITE_POCKETBASE_URL=https://pocketbase.flexor.io

# Neon PostgreSQL (server-side)
NEON_DATABASE_URL=postgresql://user:pass@host/dbname

# OmniRoute API (script generation fallback)
OMNIROUTE_URL=https://omni-route-api.vercel.app
OMNIROUTE_API_KEY=omni_free_tier_2026

# Stock Video Providers
PIXABAY_API_KEY=your_pixabay_api_key
PEXELS_API_KEY=your_pexels_api_key

# GitLab LFS (optional — asset storage)
GITLAB_TOKEN=your_gitlab_token
GITLAB_LFS_URL=https://gitlab.com/flexor-creatives/lfs-cdn
```

### Development

```bash
# Start the development server (with Vite HMR)
bun run dev
# Server runs at http://localhost:3000
```

### Production Build

```bash
# Build frontend + bundle server
bun run build

# Start production server
bun run start
```

---

## 📁 Project Structure

```
Flexor-v1/
├── convex/                    # Convex backend schemas & functions
│   ├── analyticsLogs.ts
│   ├── projects.ts
│   ├── scrapeJobs.ts
│   ├── schema.ts
│   ├── userCredits.ts
│   └── _generated/            # Auto-generated Convex types
├── src/
│   ├── components/            # React UI components
│   │   ├── Dashboard.tsx      # Main workspace dashboard
│   │   ├── OmniRouteGenerator.tsx  # AI script generator
│   │   ├── TimelineEditor.tsx # Video timeline editor
│   │   ├── MediaLibrary.tsx   # Audio & video assets
│   │   ├── AnalyticsMonitor.tsx  # Analytics dashboard
│   │   ├── DatabaseExplorer.tsx  # Schema explorer
│   │   └── Settings.tsx       # App configuration
│   ├── context/
│   │   └── FlexorContext.tsx  # Global state & auth context
│   ├── services/
│   │   ├── omniRoute.ts       # AI script generation API
│   │   ├── pocketbase.ts      # PocketBase auth client
│   │   └── stockMedia.ts      # Stock video fetching
│   ├── App.tsx                # Root component with routing
│   ├── main.tsx               # Entry point
│   ├── index.css              # Tailwind + global styles
│   └── types.ts               # TypeScript interfaces
├── assets/                    # Static assets
├── server.ts                  # Express backend server
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## 🎯 How It Works

1. **Authenticates** the user via PocketBase email/password login
2. **Generates a script** by sending the topic to Gemini AI, which returns structured JSON with clips, voiceover text, and subtitle timestamps
3. **Fetches stock footage** from Pixabay/Pexels based on AI-generated search queries for each clip
4. **Arranges clips** on a visual timeline with caption overlays and timing
5. **Manages credits** — each script generation costs 10 credits, each stock fetch costs 2 credits
6. **Tracks analytics** of all user actions in Neon PostgreSQL

---

## 🛡️ Security

- API keys are stored server-side only (never exposed to the client)
- PocketBase handles authentication and session management
- CORS and rate limiting configured on the Express server
- Environment variables validated at startup

See [PRIVACY.md](PRIVACY.md) for full privacy policy.

---

## 🤝 Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines on how to contribute to this project.

---

## 📄 Documentation

| Document | Description |
|----------|-------------|
| [PRD.md](PRD.md) | Product Requirements Document |
| [ARCHITECTURE.md](ARCHITECTURE.md) | Technical Architecture & System Design |
| [DESIGN.md](DESIGN.md) | Design System & UI Guidelines |
| [PRIVACY.md](PRIVACY.md) | Privacy Policy |
| [CONTRIBUTING.md](CONTRIBUTING.md) | Contributing Guidelines |
| [LICENSE](LICENSE) | MIT License |

---

## 📧 Contact

- **Project**: [Anonymousinsaan/Flexor-v1](https://github.com/Anonymousinsaan/Flexor-v1)
- **Issues**: [GitHub Issues](https://github.com/Anonymousinsaan/Flexor-v1/issues)

---

## 📜 License

This project is licensed under the **MIT License** — see [LICENSE](LICENSE) for details.
