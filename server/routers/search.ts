import { z } from "zod";
import { router, publicProcedure } from "../trpc";

export const searchRouter = router({
  // Search companies by name
  searchByName: publicProcedure
    .input(
      z.object({
        query: z.string().min(3),
        limit: z.number().min(1).max(50).default(10),
      })
    )
    .query(async ({ input, ctx }) => {
      const companies = await ctx.db.company.findMany({
        where: {
          OR: [
            { razaoSocial: { contains: input.query, mode: "insensitive" } },
            { nomeFantasia: { contains: input.query, mode: "insensitive" } },
          ],
        },
        take: input.limit,
        select: {
          cnpj: true,
          razaoSocial: true,
          nomeFantasia: true,
          municipio: true,
          uf: true,
          situacao: true,
        },
      });

      // Log search
      await ctx.db.search.create({
        data: {
          userId: ctx.session?.user?.id,
          query: input.query,
          type: "NAME",
          success: companies.length > 0,
        },
      });

      return companies;
    }),

  // Get recent searches
  getRecentSearches: publicProcedure
    .input(z.object({ limit: z.number().min(1).max(20).default(10) }))
    .query(async ({ input, ctx }) => {
      if (!ctx.session?.user) {
        return [];
      }

      return await ctx.db.search.findMany({
        where: { userId: ctx.session.user.id },
        take: input.limit,
        orderBy: { createdAt: "desc" },
        select: {
          id: true,
          query: true,
          type: true,
          createdAt: true,
        },
      });
    }),
});
