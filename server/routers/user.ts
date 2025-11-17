import { z } from "zod";
import { router, protectedProcedure } from "../trpc";

export const userRouter = router({
  // Get current user
  getCurrent: protectedProcedure.query(async ({ ctx }) => {
    return await ctx.db.user.findUnique({
      where: { id: ctx.session.user.id },
      select: {
        id: true,
        name: true,
        email: true,
        image: true,
        tier: true,
        apiCalls: true,
        apiCallsReset: true,
        createdAt: true,
      },
    });
  }),

  // Get stats for dashboard
  getStats: protectedProcedure.query(async ({ ctx }) => {
    const user = await ctx.db.user.findUnique({
      where: { id: ctx.session.user.id },
      include: {
        _count: {
          select: {
            follows: true,
            alerts: true,
          },
        },
      },
    });

    if (!user) throw new Error("User not found");

    const limits: Record<string, number> = {
      FREE: 50,
      PRO: 500,
      BUSINESS: 5000,
      ENTERPRISE: Infinity,
    };

    const searchesThisMonth = await ctx.db.search.count({
      where: {
        userId: ctx.session.user.id,
        createdAt: {
          gte: new Date(new Date().getFullYear(), new Date().getMonth(), 1),
        },
      },
    });

    const unreadAlerts = await ctx.db.alert.count({
      where: {
        userId: ctx.session.user.id,
        read: false,
      },
    });

    const limit = limits[user.tier] || 50;

    return {
      followingCount: user._count.follows,
      apiCallsRemaining: Math.max(0, limit - user.apiCalls),
      tier: user.tier,
      unreadAlerts,
      searchesThisMonth,
    };
  }),

  // Update profile
  updateProfile: protectedProcedure
    .input(
      z.object({
        name: z.string().min(1).optional(),
        email: z.string().email().optional(),
      })
    )
    .mutation(async ({ input, ctx }) => {
      return await ctx.db.user.update({
        where: { id: ctx.session.user.id },
        data: input,
      });
    }),
});
