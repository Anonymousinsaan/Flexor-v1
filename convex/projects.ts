import { mutation, query } from "../_generated/server";
import { v } from "convex/values";
import { ConvexError } from "../_generated/dataModel";

export const create = mutation({
  args: {
    userId: v.string(),
    title: v.string(),
    topic: v.string(),
    voiceoverText: v.string(),
    clips: v.array(v.any()),
    subtitles: v.array(v.any()),
    status: v.string(),
    duration: v.number(),
    pacing: v.string(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("projects", {
      ...args,
      createdAt: Date.now(),
    });
  },
});

export const list = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("projects")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .collect();
  },
});

export const update = mutation({
  args: {
    id: v.string(),
    updates: v.object({
      clips: v.optional(v.array(v.any())),
      status: v.optional(v.string()),
      title: v.optional(v.string()),
    }),
  },
  handler: async (ctx, args) => {
    const { id, updates } = args;
    const project = await ctx.db.get(id);
    if (!project) {
      throw new ConvexError("Project not found");
    }
    await ctx.db.patch(id, updates);
    return await ctx.db.get(id);
  },
});

export const remove = mutation({
  args: { id: v.string() },
  handler: async (ctx, args) => {
    const project = await ctx.db.get(args.id);
    if (!project) {
      throw new ConvexError("Project not found");
    }
    await ctx.db.delete(args.id);
    return { deleted: true };
  },
});
