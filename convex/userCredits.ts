import { mutation, query } from "../_generated/server";
import { v } from "convex/values";
import { ConvexError } from "../_generated/dataModel";

export const get = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    const credits = await ctx.db
      .query("userCredits")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();
    return credits || null;
  },
});

export const update = mutation({
  args: {
    userId: v.string(),
    credits: v.number(),
  },
  handler: async (ctx, args) => {
    const existing = await ctx.db
      .query("userCredits")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .first();

    if (existing) {
      await ctx.db.patch(existing._id, {
        creditsRemaining: Math.max(0, existing.creditsRemaining + args.credits),
        totalVideosExported: existing.totalVideosExported + (args.credits < 0 ? 1 : 0),
      });
      return await ctx.db.get(existing._id);
    } else {
      return await ctx.db.insert("userCredits", {
        userId: args.userId,
        creditsRemaining: Math.max(0, args.credits),
        totalVideosExported: args.credits < 0 ? 1 : 0,
      });
    }
  },
});

export const create = mutation({
  args: {
    userId: v.string(),
    creditsRemaining: v.number(),
    totalVideosExported: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("userCredits", args);
  },
});
