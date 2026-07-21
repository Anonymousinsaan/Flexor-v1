# Flexor Suite — Technical Architecture Document

**Version:** 1.0  
**Date:** July 21, 2026  
**Status:** Active Development  
**Repository:** [Anonymousinsaan/Flexor-v1](https://github.com/Anonymousinsaan/Flexor-v1)

---

## 1. Executive Summary

This document describes the technical architecture of Flexor Suite, a full-stack AI-powered video creation platform. The system follows a modern microservices-inspired architecture with a React frontend, Express backend, and multiple third-party service integrations.

### Architecture Principles

1. **Separation of Concerns** — Clear boundaries between UI, business logic, and data
2. **Defense in Depth** — Multiple security layers
3. **Graceful Degradation** — Fallbacks for all external services
4. **Real-time Updates** — Reactive data flow via Convex
5. **Scalability** — Stateless server, serverless database

---

## 2. System Overview

```
┌─────────────────────────────────────────────────────────────┐
│                        CLIENT LAYER                         │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              React 19 + TypeScript                  │   │
│  │  ┌──────────┬──────────┬──────────┬──────────┐    │   │
│  │  │Dashboard │Generator │Timeline  │Settings  │    │   │
│  │  └──────────┴──────────┴──────────┴──────────┘    │   │
│  │                    ↓                               │   │
│  │              FlexorContext                          │   │
│  └─────────────────────────────────────────────────────┘   │
│                           ↓                                │
├─────────────────────────────────────────────────────────────┤
│                        API LAYER                            │
│  ┌─────────────────────────────────────────────────────┐   │
│  │              Express 4 + TypeScript                 │   │
│  │  ┌──────────────┬──────────────┬──────────────┐    │   │
│  │  │Script Gen    │Stock Fetch   │Auth Proxy    │    │   │
│  │  └──────────────┴──────────────┴──────────────┘    │   │
│  └─────────────────────────────────────────────────────┘   │
│                           ↓                                │
├─────────────────────────────────────────────────────────────┤
│                      SERVICE LAYER                          │
│  ┌──────────┬──────────┬──────────┬──────────┬──────────┐ │
│  │ Gemini   │ PocketBase│  Convex  │  Neon    │ Pixabay  │ │
│  │   AI     │   Auth   │ Database │PostgreSQL│ /Pexels  │ │
│  └──────────┴──────────┴──────────┴──────────┴──────────┘ │
└─────────────────────────────────────────────────────────────┘
```

---

## 3. Component Architecture

### 3.1 Frontend Components

```
src/
├── App.tsx                    # Root component, auth routing
├── main.tsx                   # Entry point, React 19 createRoot
├── context/
│   └── FlexorContext.tsx      # Global state, auth, API calls
├── components/
│   ├── Dashboard.tsx          # Project list, stats cards
│   ├── OmniRouteGenerator.tsx # Script generation form
│   ├── TimelineEditor.tsx     # Clip arrangement UI
│   ├── MediaLibrary.tsx       # Audio/video assets
│   ├── AnalyticsMonitor.tsx   # Activity logs
│   ├── DatabaseExplorer.tsx   # Schema viewer
│   └── Settings.tsx           # Configuration panel
└── services/
    ├── omniRoute.ts           # AI script API client
    ├── pocketbase.ts          # Auth client
    └── stockMedia.ts          # Video fetching
```

### 3.2 Component Responsibilities

| Component | Responsibility | State Management |
|-----------|---------------|------------------|
| `App.tsx` | Auth gate, navigation | Context |
| `Dashboard` | Project CRUD, stats | Context + Local |
| `OmniRouteGenerator` | Script generation | Context + Local |
| `TimelineEditor` | Clip management | Context |
| `MediaLibrary` | Audio selection | Context + Local |
| `AnalyticsMonitor` | Log display | Context |
| `Settings` | Config management | Context + Local |

### 3.3 State Management Flow

```
User Action → Component → FlexorContext → API Call → Convex/Neon → Context Update → UI Re-render
```

---

## 4. Backend Architecture

### 4.1 Express Server Structure

```
server.ts
├── Middleware
│   ├── JSON body parser (10MB limit)
│   ├── CORS configuration
│   └── Rate limiting
├── Routes
│   ├── POST /api/generate-script
│   └── POST /api/fetch-stock-asset
├── Services
│   ├── Google Gemini AI client
│   ├── PocketBase client
│   └── Neon PostgreSQL client
└── Bootstrap
    ├── Vite dev middleware (dev)
    └── Static file serving (prod)
```

### 4.2 Request Processing Flow

```
Client Request
    ↓
Express Router
    ↓
Middleware Chain (Auth, Rate Limit, Validation)
    ↓
Route Handler
    ↓
Service Layer
    ↓
External API / Database
    ↓
Response Formatting
    ↓
Client Response
```

### 4.3 Error Handling Strategy

```
Error Occurs
    ↓
Try-Catch Block
    ↓
Log to Console (Server)
    ↓
Log to Neon PostgreSQL (Analytics)
    ↓
Format Error Response
    ↓
Client Error Display
```

---

## 5. Data Architecture

### 5.1 Database Selection Strategy

| Database | Use Case | Justification |
|----------|----------|---------------|
| **Convex** | Real-time app data | Reactive queries, instant updates |
| **Neon PostgreSQL** | Analytics, logs | Complex queries, SQL flexibility |
| **PocketBase** | User auth | Built-in auth, easy setup |

### 5.2 Data Flow Diagram

```
┌─────────────┐     ┌─────────────┐     ┌─────────────┐
│   Convex    │ ←→ │   Express   │ ←→ │    Neon     │
│  (Projects) │     │   Server    │     │ (Analytics) │
└─────────────┘     └─────────────┘     └─────────────┘
                           ↕
                    ┌─────────────┐
                    │ PocketBase  │
                    │   (Auth)    │
                    └─────────────┘
```

### 5.3 Data Synchronization

- **Convex**: Real-time subscriptions via WebSocket
- **Neon**: Write-through logging (async)
- **PocketBase**: Session-based auth tokens

---

## 6. API Design

### 6.1 Internal APIs

#### Script Generation API

```
POST /api/generate-script

Headers:
  Content-Type: application/json

Request Body:
{
  "topic": string,        // Required, 100-1000 chars
  "pacing": "fast" | "medium",  // Default: "fast"
  "duration": 15 | 30 | 60     // Default: 30
}

Response (200):
{
  "title": string,
  "voiceoverText": string,
  "clips": TimelineClip[],
  "subtitles": SubtitleWord[]
}

Error Response (4xx/5xx):
{
  "error": string,
  "details": string
}
```

#### Stock Asset Fetching API

```
POST /api/fetch-stock-asset

Headers:
  Content-Type: application/json

Request Body:
{
  "query": string  // Required, search terms
}

Response (200):
{
  "query": string,
  "videoUrl": string,
  "provider": string,
  "resolution": string,
  "committedToLFS": boolean,
  "fileSizeMB": string,
  "commitHash": string
}
```

### 6.2 External APIs

#### Google Gemini AI

```
POST https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash:generateContent

Headers:
  x-goog-api-key: {GEMINI_API_KEY}

Request Body:
{
  "contents": [{ "parts": [{ "text": prompt }] }],
  "generationConfig": {
    "responseMimeType": "application/json",
    "responseSchema": { ... }
  }
}
```

#### Pixabay API

```
GET https://pixabay.com/api/videos/

Query Params:
  key: {PIXABAY_API_KEY}
  q: search_query
  video_type: film
  per_page: 5
  safesearch: true
```

#### Pexels API

```
GET https://api.pexels.com/videos/search

Headers:
  Authorization: {PEXELS_API_KEY}

Query Params:
  query: search_query
  per_page: 5
  orientation: portrait
```

---

## 7. Security Architecture

### 7.1 Security Layers

```
┌─────────────────────────────────────┐
│           CDN / Edge                │  Layer 1: DDoS Protection
├─────────────────────────────────────┤
│           Express Server            │  Layer 2: Rate Limiting, CORS
├─────────────────────────────────────┤
│           API Routes                │  Layer 3: Input Validation
├─────────────────────────────────────┤
│           Service Layer             │  Layer 4: Auth Verification
├─────────────────────────────────────┤
│           Database Layer            │  Layer 5: SQL Injection Prevention
└─────────────────────────────────────┘
```

### 7.2 Authentication Flow

```
Client → PocketBase Auth → Session Token → API Request → Token Validation → Response
```

### 7.3 Secret Management

| Secret | Storage | Access |
|--------|---------|--------|
| GEMINI_API_KEY | Server env | Server only |
| POCKETBASE_URL | Client env | Public |
| NEON_DATABASE_URL | Server env | Server only |
| PIXABAY_API_KEY | Server env | Server only |
| PEXELS_API_KEY | Server env | Server only |
| GITLAB_TOKEN | Server env | Server only |

### 7.4 Rate Limiting

| Endpoint | Limit | Window |
|----------|-------|--------|
| /api/generate-script | 10 requests | 1 minute |
| /api/fetch-stock-asset | 30 requests | 1 minute |
| General API | 100 requests | 1 minute |

---

## 8. Deployment Architecture

### 8.1 Development Environment

```
┌─────────────────────────────────────┐
│         Local Machine               │
│  ┌─────────────┐  ┌─────────────┐  │
│  │ Vite Dev    │  │ Express     │  │
│  │ Server      │←→│ Server      │  │
│  │ :5173       │  │ :3000       │  │
│  └─────────────┘  └─────────────┘  │
└─────────────────────────────────────┘
```

### 8.2 Production Environment

```
┌─────────────────────────────────────┐
│         Cloud Platform              │
│  ┌─────────────┐  ┌─────────────┐  │
│  │ CDN/Edge    │→ │ App Server  │  │
│  │ (Static)    │  │ (Node.js)   │  │
│  └─────────────┘  └─────────────┘  │
│         ↓              ↓           │
│  ┌─────────────┐  ┌─────────────┐  │
│  │ Convex      │  │ Neon        │  │
│  │ Database    │  │ PostgreSQL  │  │
│  └─────────────┘  └─────────────┘  │
└─────────────────────────────────────┘
```

### 8.3 Build Process

```bash
# Development
bun run dev → tsx server.ts → Vite HMR + Express

# Production Build
bun run build →
  1. vite build → dist/ (static assets)
  2. esbuild server.ts → dist/server.cjs (bundled server)

# Production Start
bun run start → node dist/server.cjs
```

---

## 9. Performance Optimization

### 9.1 Frontend Optimizations

| Technique | Implementation |
|-----------|---------------|
| Code Splitting | Vite automatic chunking |
| Tree Shaking | ES modules + Vite |
| Image Optimization | Lazy loading, responsive images |
| CSS Optimization | Tailwind purging |
| Bundle Analysis | Vite bundle analyzer |

### 9.2 Backend Optimizations

| Technique | Implementation |
|-----------|---------------|
| Connection Pooling | Neon serverless driver |
| Caching | In-memory cache for hot data |
| Compression | gzip/brotli via Express |
| Rate Limiting | express-rate-limit |
| Async Operations | Non-blocking I/O |

### 9.3 Performance Targets

| Metric | Target | Current |
|--------|--------|---------|
| First Contentful Paint | < 1.5s | TBD |
| Largest Contentful Paint | < 2.5s | TBD |
| Time to Interactive | < 3.0s | TBD |
| API Response Time | < 500ms | TBD |
| Database Query Time | < 100ms | TBD |

---

## 10. Monitoring & Observability

### 10.1 Logging Strategy

| Level | Purpose | Destination |
|-------|---------|-------------|
| Error | Critical failures | Console + Neon |
| Warn | Degraded operation | Console |
| Info | Request logging | Neon |
| Debug | Development details | Console |

### 10.2 Metrics Collection

| Metric | Tool | Purpose |
|--------|------|---------|
| API Latency | Express middleware | Performance monitoring |
| Error Rate | Try-catch logging | Reliability tracking |
| Credit Usage | Neon analytics | Business metrics |
| User Activity | Neon analytics | Engagement tracking |

### 10.3 Health Checks

```
GET /health

Response (200):
{
  "status": "healthy",
  "timestamp": "2026-07-21T00:00:00Z",
  "version": "1.0.0",
  "services": {
    "convex": "connected",
    "neon": "connected",
    "gemini": "available"
  }
}
```

---

## 11. Scalability Considerations

### 11.1 Horizontal Scaling

- Stateless Express servers (no session state)
- Convex handles connection scaling
- Neon auto-scales compute
- CDN offloads static assets

### 11.2 Vertical Scaling

- Increase server memory for concurrent requests
- Increase database connections for Neon
- Increase Gemini API quota

### 11.3 Caching Strategy

| Data Type | Cache Layer | TTL |
|-----------|-------------|-----|
| Static Assets | CDN | 1 year |
| API Responses | In-memory | 5 min |
| Database Queries | Convex | Real-time |
| User Sessions | PocketBase | 24 hours |

---

## 12. Disaster Recovery

### 12.1 Backup Strategy

| Data | Backup Method | Frequency |
|------|---------------|-----------|
| Convex Data | Automatic snapshots | Daily |
| Neon PostgreSQL | Point-in-time recovery | Continuous |
| User Data | PocketBase exports | Weekly |

### 12.2 Recovery Procedures

1. **Convex Failure**: Automatic failover to read replicas
2. **Neon Failure**: Point-in-time recovery to last checkpoint
3. **Gemini API Failure**: Fallback to OmniRoute API
4. **Stock API Failure**: Fallback to Mixkit CDN

---

## 13. Development Workflow

### 13.1 Local Development

```bash
# Clone and setup
git clone https://github.com/Anonymousinsaan/Flexor-v1.git
cd Flexor-v1
git checkout V1
bun install

# Environment setup
cp .env.example .env
# Edit .env with API keys

# Start development
bun run dev
```

### 13.2 Code Standards

- **TypeScript**: Strict mode enabled
- **ESLint**: Recommended rules
- **Prettier**: Consistent formatting
- **Git**: Conventional commits

### 13.3 Testing Strategy

| Type | Tool | Coverage |
|------|------|----------|
| Unit Tests | Vitest | Services, utils |
| Integration Tests | Vitest + MSW | API endpoints |
| E2E Tests | Playwright | Critical flows |
| Type Checking | TypeScript | All files |

---

## 14. Future Architecture Considerations

### 14.1 Microservices Migration

Current monolithic Express server may be split into:
- Auth Service (PocketBase)
- Script Generation Service (Gemini)
- Stock Fetching Service (Pixabay/Pexels)
- Media Storage Service (GitLab LFS)

### 14.2 Event-Driven Architecture

Consider adding message queue for:
- Async script generation
- Stock video processing
- Credit deduction
- Analytics logging

### 14.3 GraphQL API

Consider GraphQL for:
- Flexible data fetching
- Real-time subscriptions
- Reduced over-fetching

---

## 15. Appendices

### Appendix A: Technology Stack

| Category | Technology | Version |
|----------|-----------|---------|
| Frontend | React | 19.0.1 |
| Frontend | TypeScript | 5.8.2 |
| Frontend | Vite | 6.2.3 |
| Frontend | Tailwind CSS | 4.1.14 |
| Backend | Node.js | 18+ |
| Backend | Express | 4.21.2 |
| Database | Convex | Latest |
| Database | Neon PostgreSQL | Serverless |
| Auth | PocketBase | Latest |
| AI | Google Gemini | 3.5 Flash |
| Build | esbuild | 0.25.0 |
| Runtime | tsx | 4.21.0 |

### Appendix B: Environment Variables

| Variable | Required | Client | Server |
|----------|----------|--------|--------|
| GEMINI_API_KEY | Yes | No | Yes |
| VITE_POCKETBASE_URL | Yes | Yes | Yes |
| NEON_DATABASE_URL | Yes | No | Yes |
| OMNIROUTE_URL | No | No | Yes |
| OMNIROUTE_API_KEY | No | No | Yes |
| PIXABAY_API_KEY | Yes | No | Yes |
| PEXELS_API_KEY | Yes | No | Yes |
| GITLAB_TOKEN | No | No | Yes |
| GITLAB_LFS_URL | No | No | Yes |

### Appendix C: Glossary

| Term | Definition |
|------|------------|
| **Convex** | Real-time backend-as-a-service |
| **Neon** | Serverless PostgreSQL provider |
| **PocketBase** | Open-source backend with auth |
| **Gemini** | Google's generative AI model |
| **OmniRoute** | AI script generation API |
| **Pixabay** | Stock video/image platform |
| **Pexels** | Stock video/image platform |
| **Mixkit** | Free stock media platform |
| **GitLab LFS** | Git Large File Storage |
| **HMR** | Hot Module Replacement |

---

**Document Author:** Flexor Development Team  
**Last Updated:** July 21, 2026  
**Next Review:** August 21, 2026
