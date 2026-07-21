import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  projects: defineTable({
    userId: v.string(),
    title: v.string(),
    topic: v.string(),
    voiceoverText: v.string(),
    clips: v.array(v.any()),
    subtitles: v.array(v.any()),
    status: v.string(),
    duration: v.number(),
    pacing: v.string(),
    createdAt: v.number(),
  }).index("by_user", ["userId"]),

  scrapeJobs: defineTable({
    projectId: v.string(),
    query: v.string(),
    clipIndex: v.number(),
    status: v.string(),
    url: v.optional(v.string()),
    provider: v.optional(v.string()),
    committedToLFS: v.optional(v.boolean()),
    timestamp: v.number(),
  }).index("by_project", ["projectId"]),

  userCredits: defineTable({
    userId: v.string(),
    creditsRemaining: v.number(),
    totalVideosExported: v.number(),
  }).index("by_user", ["userId"]),

  analyticsLogs: defineTable({
    userId: v.string(),
    action: v.string(),
    details: v.string(),
    creditsUsed: v.number(),
    timestamp: v.number(),
  }).index("by_user", ["userId"]),
});
