import { mutation, query } from "../_generated/server";
import { v } from "convex/values";

export const create = mutation({
  args: {
    userId: v.string(),
    action: v.string(),
    details: v.string(),
    creditsUsed: v.number(),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("analyticsLogs", {
      ...args,
      timestamp: Date.now(),
    });
  },
});

export const list = query({
  args: { userId: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("analyticsLogs")
      .withIndex("by_user", (q) => q.eq("userId", args.userId))
      .order("desc")
      .collect();
  },
});
