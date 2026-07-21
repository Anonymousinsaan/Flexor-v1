import { mutation, query } from "../_generated/server";
import { v } from "convex/values";
import { ConvexError } from "../_generated/dataModel";

export const create = mutation({
  args: {
    projectId: v.string(),
    query: v.string(),
    clipIndex: v.number(),
    status: v.string(),
    url: v.optional(v.string()),
    provider: v.optional(v.string()),
    committedToLFS: v.optional(v.boolean()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("scrapeJobs", {
      ...args,
      timestamp: Date.now(),
    });
  },
});

export const list = query({
  args: { projectId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("scrapeJobs")
      .withIndex("by_project", (q) => q.eq("projectId", args.projectId))
      .collect();
  },
});

export const update = mutation({
  args: {
    id: v.string(),
    updates: v.object({
      status: v.optional(v.string()),
      url: v.optional(v.string()),
      provider: v.optional(v.string()),
      committedToLFS: v.optional(v.boolean()),
    }),
  },
  handler: async (ctx, args) => {
    const { id, updates } = args;
    const job = await ctx.db.get(id);
    if (!job) {
      throw new ConvexError("Scrape job not found");
    }
    await ctx.db.patch(id, updates);
    return await ctx.db.get(id);
  },
});
