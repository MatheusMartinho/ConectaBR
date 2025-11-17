import { z } from "zod";
import { router, publicProcedure, protectedProcedure } from "../trpc";
import { TRPCError } from "@trpc/server";
import { fetchCompanyFromBrasilAPI } from "@/lib/api/brasilapi";

export const companyRouter = router({
  // Get company by CNPJ
  getByCNPJ: publicProcedure
    .input(
      z.object({
        cnpj: z.string().length(14, "CNPJ deve ter 14 dígitos"),
      })
    )
    .query(async ({ input, ctx }) => {
      // Incrementar usage se autenticado
      if (ctx.session?.user) {
        await ctx.db.user.update({
          where: { id: ctx.session.user.id },
          data: { apiCalls: { increment: 1 } },
        });

        // Check rate limit
        const user = await ctx.db.user.findUnique({
          where: { id: ctx.session.user.id },
        });

        const limits = {
          FREE: 50,
          PRO: 500,
          BUSINESS: Infinity,
          ENTERPRISE: Infinity,
        };

        if (user && user.apiCalls > limits[user.tier]) {
          throw new TRPCError({
            code: "FORBIDDEN",
            message: "Limite de consultas atingido. Faça upgrade do plano.",
          });
        }
      }

      // Check cache first
      const cacheKey = `company:${input.cnpj}`;
      const cached = await ctx.redis.get(cacheKey);
      if (cached) {
        return cached as any;
      }

      // Check DB
      let company = await ctx.db.company.findUnique({
        where: { cnpj: input.cnpj },
        include: {
          socios: true,
          _count: {
            select: { follows: true },
          },
        },
      });

      // If not in DB or stale (>24h), fetch fresh
      if (
        !company ||
        Date.now() - company.lastFetched.getTime() > 24 * 60 * 60 * 1000
      ) {
        const freshData = await fetchCompanyFromBrasilAPI(input.cnpj);

        company = await ctx.db.company.upsert({
          where: { cnpj: input.cnpj },
          create: {
            cnpj: input.cnpj,
            ...freshData,
            socios: {
              create: freshData.socios.map((s: any) => ({
                cpfCnpj: s.cpfCnpj,
                nome: s.nome,
                qualificacao: s.qualificacao,
              })),
            },
          },
          update: {
            ...freshData,
            lastFetched: new Date(),
          },
          include: {
            socios: true,
            _count: {
              select: { follows: true },
            },
          },
        });
      }

      // Cache for 1 hour
      await ctx.redis.set(cacheKey, JSON.stringify(company), { ex: 3600 });

      // Log search
      await ctx.db.search.create({
        data: {
          userId: ctx.session?.user?.id,
          query: input.cnpj,
          type: "CNPJ",
          cnpj: input.cnpj,
          success: true,
        },
      });

      return company;
    }),

  // Follow company
  follow: protectedProcedure
    .input(z.object({ cnpj: z.string() }))
    .mutation(async ({ input, ctx }) => {
      // Check if already following
      const existing = await ctx.db.follow.findUnique({
        where: {
          userId_cnpj: {
            userId: ctx.session.user.id,
            cnpj: input.cnpj,
          },
        },
      });

      if (existing) {
        throw new TRPCError({
          code: "BAD_REQUEST",
          message: "Você já segue esta empresa",
        });
      }

      return await ctx.db.follow.create({
        data: {
          userId: ctx.session.user.id,
          cnpj: input.cnpj,
        },
      });
    }),

  // Unfollow
  unfollow: protectedProcedure
    .input(z.object({ cnpj: z.string() }))
    .mutation(async ({ input, ctx }) => {
      return await ctx.db.follow.delete({
        where: {
          userId_cnpj: {
            userId: ctx.session.user.id,
            cnpj: input.cnpj,
          },
        },
      });
    }),

  // Get user's followed companies
  getFollowing: protectedProcedure.query(async ({ ctx }) => {
    return await ctx.db.follow.findMany({
      where: { userId: ctx.session.user.id },
      include: {
        company: {
          select: {
            cnpj: true,
            razaoSocial: true,
            nomeFantasia: true,
            municipio: true,
            uf: true,
          },
        },
      },
      orderBy: { createdAt: "desc" },
    });
  }),

  // Get activity feed
  getActivityFeed: protectedProcedure
    .input(
      z.object({
        limit: z.number().min(1).max(100).default(20),
        cursor: z.string().optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      const follows = await ctx.db.follow.findMany({
        where: { userId: ctx.session.user.id },
        select: { cnpj: true },
      });

      const cnpjs = follows.map((f) => f.cnpj);

      const activities = await ctx.db.activity.findMany({
        where: { cnpj: { in: cnpjs } },
        take: input.limit + 1,
        cursor: input.cursor ? { id: input.cursor } : undefined,
        orderBy: { createdAt: "desc" },
        include: {
          company: {
            select: {
              cnpj: true,
              razaoSocial: true,
              nomeFantasia: true,
            },
          },
        },
      });

      let nextCursor: typeof input.cursor = undefined;
      if (activities.length > input.limit) {
        const nextItem = activities.pop();
        nextCursor = nextItem!.id;
      }

      return { activities, nextCursor };
    }),
});
