# Flexor Suite — Product Requirements Document (PRD)

**Version:** 1.0  
**Date:** July 21, 2026  
**Status:** Active Development  
**Product Owner:** Anonymousinsaan  
**Repository:** [Anonymousinsaan/Flexor-v1](https://github.com/Anonymousinsaan/Flexor-v1)

---

## 1. Executive Summary

Flexor Suite is an AI-powered web application designed to democratize viral short-form video creation. By combining Google Gemini AI for script generation, real-time stock video fetching, and an intuitive timeline editor, Flexor enables creators to produce TikTok/Reels/Shorts content in minutes rather than hours.

### Problem Statement

Creating viral short-form video content requires:
- Professional scripting skills
- Access to royalty-free stock footage
- Video editing expertise
- Knowledge of pacing and caption timing

Most creators lack one or more of these skills, creating a barrier to entry.

### Solution

Flexor Suite automates the entire workflow:
1. AI generates a complete video script from a simple topic description
2. Stock footage is automatically matched to each scene
3. Subtitles and captions are pre-timed
4. Creators simply review and publish

---

## 2. Goals & Objectives

### Primary Goals

| Goal | Metric | Target |
|------|--------|--------|
| Reduce script-to-publish time | Time-to-publish | < 10 minutes |
| Increase creator output | Videos per week | 5x increase |
| Maintain viral quality | Engagement rate | > 5% average |

### Secondary Goals

- Build a sustainable credit-based monetization model
- Create a community of viral content creators
- Establish Flexor as the go-to tool for short-form video AI

---

## 3. User Personas

### Persona 1: Content Creator (Primary)

**Demographics:**
- Age: 18-35
- Platforms: TikTok, Instagram Reels, YouTube Shorts
- Frequency: Daily posting

**Needs:**
- Quick content generation
- Professional-looking results
- Minimal editing required
- Trending topic suggestions

**Pain Points:**
- Time-consuming scripting
- Finding relevant stock footage
- Matching subtitles to voiceover

### Persona 2: Marketing Team

**Demographics:**
- Company size: 5-50 employees
- Use case: Brand content, product demos
- Frequency: Weekly campaigns

**Needs:**
- Consistent brand voice
- Bulk content generation
- Analytics and reporting
- Team collaboration

### Persona 3: Educator/Instructor

**Demographics:**
- Use case: Educational content, tutorials
- Frequency: 2-3 videos per week

**Needs:**
- Clear, structured scripts
- Technical topic explanations
- Professional presentation

---

## 4. Feature Requirements

### 4.1 Core Features

#### F-001: AI Script Generation
**Priority:** P0 (Critical)  
**Status:** Implemented

**Description:**  
Generate complete video scripts from topic descriptions using Google Gemini AI.

**Requirements:**
- Accept topic text input (100-1000 characters)
- Support pacing modes: Fast (1.8s/cut), Medium (3.0s/cut)
- Support duration options: 15s, 30s, 60s
- Output structured JSON with:
  - Catchy title
  - Voiceover text
  - Clips array (with timing, search queries, captions)
  - Subtitle word array (with start/end timestamps)
- Error handling with user-friendly messages

**Acceptance Criteria:**
- [ ] Script generates within 5 seconds
- [ ] Output matches schema validation
- [ ] Error messages display correctly

#### F-002: Stock Video Fetching
**Priority:** P0 (Critical)  
**Status:** Implemented

**Description:**  
Automatically fetch relevant stock footage for each clip based on AI-generated search queries.

**Requirements:**
- Multi-source fallback: Pixabay → Pexels → Mixkit CDN
- Vertical video format (1080x1920) preferred
- Graceful degradation on API failures
- Credit deduction per fetch (2 credits)

**Acceptance Criteria:**
- [ ] Video URL returns valid MP4
- [ ] Fallback works when primary source fails
- [ ] Credits deducted correctly

#### F-003: Timeline Editor
**Priority:** P0 (Critical)  
**Status:** Implemented

**Description:**  
Visual timeline for arranging clips, captions, and timing.

**Requirements:**
- Display clips in sequential order
- Show clip duration and timing
- Preview video for each clip
- Edit caption text
- Reorder clips via drag-and-drop (future)

**Acceptance Criteria:**
- [ ] All clips display with correct timing
- [ ] Video preview works for each clip
- [ ] Caption editing saves changes

#### F-004: User Authentication
**Priority:** P0 (Critical)  
**Status:** Implemented (PocketBase)

**Description:**  
Secure user registration and login via PocketBase.

**Requirements:**
- Email/password registration
- Email/password login
- Session persistence
- Logout functionality
- Avatar generation (DiceBear)

**Acceptance Criteria:**
- [ ] Registration creates new user
- [ ] Login authenticates existing user
- [ ] Session persists across page reloads
- [ ] Logout clears session

### 4.2 Secondary Features

#### F-005: Credit System
**Priority:** P1 (High)  
**Status:** Implemented

**Description:**  
Usage-based credit tracking for resource-intensive operations.

**Requirements:**
- Starting credits: 450
- Script generation cost: 10 credits
- Stock fetch cost: 2 credits
- Display remaining credits
- Block operations when credits < cost

**Acceptance Criteria:**
- [ ] Credits deduct on operation
- [ ] Credits display updates in real-time
- [ ] Operations blocked when insufficient

#### F-006: Media Library
**Priority:** P1 (High)  
**Status:** Implemented

**Description:**  
Curated collection of audio tracks and video assets.

**Requirements:**
- Audio tracks catalog (Phonk, Synthwave)
- Track selection and preview
- Volume control
- Audio duration display

**Acceptance Criteria:**
- [ ] Audio tracks list correctly
- [ ] Selection updates active track
- [ ] Volume slider works

#### F-007: Analytics Dashboard
**Priority:** P2 (Medium)  
**Status:** Implemented (Neon PostgreSQL)

**Description:**  
Track user actions and system health metrics.

**Requirements:**
- Log all user actions
- Display recent activity
- Show credit usage history
- Real-time updates

**Acceptance Criteria:**
- [ ] Actions logged to database
- [ ] Dashboard displays recent logs
- [ ] Real-time updates work

#### F-008: Settings Panel
**Priority:** P2 (Medium)  
**Status:** Implemented

**Description:**  
User and system configuration management.

**Requirements:**
- Watermark configuration
- Lower third text
- Video filter selection
- Audio settings

**Acceptance Criteria:**
- [ ] Settings persist
- [ ] Changes reflect in preview
- [ ] Filters apply correctly

### 4.3 Future Features (Backlog)

| Feature | Priority | Description |
|---------|----------|-------------|
| F-009: Real-time Collaboration | P2 | Multi-user editing on same project |
| F-010: Export to MP4 | P0 | Render final video with all elements |
| F-011: Voice Generation | P1 | AI voiceover from text |
| F-012: Trend Analysis | P2 | Suggest trending topics |
| F-013: Template Library | P2 | Pre-built video templates |
| F-014: Brand Kit | P1 | Custom logos, colors, fonts |
| F-015: Batch Generation | P1 | Generate multiple videos at once |
| F-016: Analytics Export | P2 | CSV/PDF report generation |

---

## 5. Technical Requirements

### 5.1 Performance

| Metric | Target |
|--------|--------|
| Page load time | < 2 seconds |
| Script generation | < 5 seconds |
| Video preview | < 1 second |
| API response time | < 500ms |

### 5.2 Scalability

- Support 1000+ concurrent users
- Handle 10,000+ daily script generations
- Process 50,000+ stock video fetches daily

### 5.3 Security

- All API keys server-side only
- HTTPS enforced
- CSRF protection
- Rate limiting (100 requests/minute)
- Input sanitization
- SQL injection prevention

### 5.4 Compatibility

- Chrome 90+, Firefox 88+, Safari 14+, Edge 90+
- Mobile responsive (iOS Safari, Android Chrome)
- Screen reader accessibility (WCAG 2.1 AA)

---

## 6. Data Requirements

### 6.1 Database Schema (Convex)

```
projects
├── id: string (primary key)
├── userId: string (foreign key)
├── title: string
├── voiceoverText: string
├── clips: TimelineClip[]
├── subtitles: SubtitleWord[]
├── status: enum (DRAFT, SCRAPING, READY, EXPORTING)
├── duration: number
├── pacing: enum (fast, medium)
└── createdAt: string

scrapeJobs
├── id: string (primary key)
├── projectId: string (foreign key)
├── query: string
├── clipIndex: number
├── status: enum (QUEUED, PROCESSING, DONE)
├── url?: string
└── timestamp: string

userCredits
├── userId: string (primary key)
├── creditsRemaining: number
└── totalVideosExported: number

analyticsLogs
├── id: string (primary key)
├── action: string
├── details: string
├── creditsUsed: number
└── timestamp: string
```

### 6.2 External Data Sources

| Source | Purpose | Rate Limit |
|--------|---------|------------|
| Google Gemini AI | Script generation | 15 RPM |
| Pixabay API | Stock videos | 100/day |
| Pexels API | Stock videos | 200/hour |
| Mixkit CDN | Fallback videos | Unlimited |
| DiceBear | Avatar generation | Unlimited |

---

## 7. API Endpoints

### 7.1 Server Routes (Express)

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/generate-script` | Generate AI script |
| POST | `/api/fetch-stock-asset` | Fetch stock video |

### 7.2 Request/Response Formats

#### POST /api/generate-script

**Request:**
```json
{
  "topic": "How SpaceX conquered orbit",
  "pacing": "fast",
  "duration": 30
}
```

**Response:**
```json
{
  "title": "SpaceX: Conquering Orbit",
  "voiceoverText": "SpaceX revolutionized space travel...",
  "clips": [
    {
      "clipIndex": 0,
      "startTime": 0,
      "endTime": 1.8,
      "visualSearchQuery": "falcon 9 rocket launch",
      "captionText": "SpaceX changed everything",
      "videoUrl": "https://...",
      "status": "FETCHED"
    }
  ],
  "subtitles": [
    { "word": "SpaceX", "start": 0, "end": 0.5 }
  ]
}
```

---

## 8. Success Metrics

### 8.1 User Engagement

| Metric | Target | Current |
|--------|--------|---------|
| Daily Active Users | 500 | TBD |
| Avg. Session Duration | 15 min | TBD |
| Scripts Generated/Day | 200 | TBD |
| Videos Exported/Day | 50 | TBD |

### 8.2 Business Metrics

| Metric | Target | Current |
|--------|--------|---------|
| Conversion Rate (Free→Paid) | 5% | TBD |
| Monthly Recurring Revenue | $5,000 | TBD |
| Customer Acquisition Cost | < $10 | TBD |
| Churn Rate | < 5%/month | TBD |

---

## 9. Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Gemini API downtime | High | Low | Fallback to OmniRoute API |
| Stock video API limits | Medium | Medium | Multi-source fallback |
| Credit fraud | High | Low | Rate limiting, anomaly detection |
| Data breach | Critical | Low | Encryption, access controls |
| Scalability issues | High | Medium | Load balancing, caching |

---

## 10. Timeline

### Phase 1: MVP (Completed)
- ✅ AI script generation
- ✅ Stock video fetching
- ✅ Timeline editor
- ✅ User authentication
- ✅ Credit system

### Phase 2: Enhancement (In Progress)
- 🔄 Real-time collaboration
- 🔄 Export to MP4
- 🔄 Voice generation
- 🔄 Trend analysis

### Phase 3: Scale (Q4 2026)
- ⏳ Template library
- ⏳ Brand kit
- ⏳ Batch generation
- ⏳ Analytics export

---

## 11. Appendices

### Appendix A: Glossary

| Term | Definition |
|------|------------|
| **OmniRoute** | AI script generation API service |
| **PocketBase** | Open-source backend-as-a-service |
| **Convex** | Real-time database platform |
| **Neon** | Serverless PostgreSQL provider |
| **Phonk** | High-energy electronic music genre |

### Appendix B: References

- [Gemini AI Documentation](https://ai.google.dev/docs)
- [PocketBase Documentation](https://pocketbase.io/docs/)
- [Convex Documentation](https://docs.convex.dev/)
- [Neon Documentation](https://neon.tech/docs)

---

**Document Author:** Flexor Development Team  
**Last Updated:** July 21, 2026  
**Next Review:** August 21, 2026
