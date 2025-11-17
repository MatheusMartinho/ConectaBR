// ============================================
// tRPC ROUTER - B2G (Compras Públicas)
// ============================================

import { z } from "zod";
import { router, protectedProcedure, publicProcedure } from "../trpc";
import {
  getPNCPClient,
  getPortalTransparenciaClient,
  getComprasGovClient,
} from "@/lib/api/b2g";

export const b2gRouter = router({
  // ========== LICITAÇÕES ==========

  /**
   * Buscar licitações abertas
   */
  buscarLicitacoesAbertas: publicProcedure
    .input(
      z.object({
        uf: z.string().optional(),
        cnae: z.string().optional(),
        valorMinimo: z.number().optional(),
        pagina: z.number().default(1),
      })
    )
    .query(async ({ input }) => {
      const pncpClient = getPNCPClient();

      const licitacoes = await pncpClient.buscarLicitacoesAbertas(
        input.uf,
        input.cnae
      );

      // Filtrar por valor mínimo
      let filtered = licitacoes;
      if (input.valorMinimo) {
        filtered = licitacoes.filter(
          (l) => (l.valorEstimado || 0) >= input.valorMinimo!
        );
      }

      // Paginação
      const pageSize = 20;
      const start = (input.pagina - 1) * pageSize;
      const end = start + pageSize;

      return {
        data: filtered.slice(start, end),
        total: filtered.length,
        pagina: input.pagina,
        totalPaginas: Math.ceil(filtered.length / pageSize),
      };
    }),

  /**
   * Buscar licitações por período
   */
  buscarLicitacoes: protectedProcedure
    .input(
      z.object({
        dataInicial: z.string(),
        dataFinal: z.string(),
        cnpjOrgao: z.string().optional(),
        modalidade: z.string().optional(),
        pagina: z.number().default(1),
        tamanhoPagina: z.number().default(20),
      })
    )
    .query(async ({ input, ctx }) => {
      const pncpClient = getPNCPClient();

      const result = await pncpClient.buscarLicitacoes(input);

      // Salvar no banco para cache
      for (const licitacao of result.data) {
        await ctx.db.licitacao.upsert({
          where: { sequencialCompra: licitacao.sequencialCompra },
          create: {
            sequencialCompra: licitacao.sequencialCompra,
            numeroControlePNCP: licitacao.numeroControlePNCP,
            cnpjOrgao: licitacao.cnpjOrgao,
            nomeOrgao: licitacao.nomeOrgao,
            anoCompra: licitacao.anoCompra,
            numeroCompra: licitacao.numeroCompra,
            modalidadeCompra: licitacao.modalidadeCompra,
            situacaoCompra: licitacao.situacaoCompra,
            dataPublicacao: new Date(licitacao.dataPublicacao),
            dataAbertura: licitacao.dataAbertura
              ? new Date(licitacao.dataAbertura)
              : null,
            dataEncerramento: licitacao.dataEncerramento
              ? new Date(licitacao.dataEncerramento)
              : null,
            valorEstimado: licitacao.valorEstimado,
            objetoCompra: licitacao.objetoCompra,
            linkSistemaOrigem: licitacao.linkSistemaOrigem,
            rawData: licitacao as any,
          },
          update: {
            situacaoCompra: licitacao.situacaoCompra,
            lastFetched: new Date(),
          },
        });
      }

      return result;
    }),

  /**
   * Buscar detalhes de uma licitação
   */
  buscarLicitacaoDetalhes: protectedProcedure
    .input(z.object({ sequencialCompra: z.string() }))
    .query(async ({ input, ctx }) => {
      const pncpClient = getPNCPClient();

      // Buscar do cache primeiro
      const cached = await ctx.db.licitacao.findUnique({
        where: { sequencialCompra: input.sequencialCompra },
        include: {
          itens: true,
          resultados: true,
        },
      });

      // Se cache recente (< 1 hora), retornar
      if (
        cached &&
        cached.lastFetched > new Date(Date.now() - 60 * 60 * 1000)
      ) {
        return cached;
      }

      // Buscar da API
      const licitacao = await pncpClient.buscarLicitacaoDetalhes(
        input.sequencialCompra
      );
      const itens = await pncpClient.buscarItensLicitacao(
        input.sequencialCompra
      );
      const resultados = await pncpClient.buscarResultados(
        input.sequencialCompra
      );

      // Salvar no banco
      const saved = await ctx.db.licitacao.upsert({
        where: { sequencialCompra: input.sequencialCompra },
        create: {
          sequencialCompra: licitacao.sequencialCompra,
          numeroControlePNCP: licitacao.numeroControlePNCP,
          cnpjOrgao: licitacao.cnpjOrgao,
          nomeOrgao: licitacao.nomeOrgao,
          anoCompra: licitacao.anoCompra,
          numeroCompra: licitacao.numeroCompra,
          modalidadeCompra: licitacao.modalidadeCompra,
          situacaoCompra: licitacao.situacaoCompra,
          dataPublicacao: new Date(licitacao.dataPublicacao),
          dataAbertura: licitacao.dataAbertura
            ? new Date(licitacao.dataAbertura)
            : null,
          dataEncerramento: licitacao.dataEncerramento
            ? new Date(licitacao.dataEncerramento)
            : null,
          valorEstimado: licitacao.valorEstimado,
          objetoCompra: licitacao.objetoCompra,
          linkSistemaOrigem: licitacao.linkSistemaOrigem,
          rawData: licitacao as any,
        },
        update: {
          situacaoCompra: licitacao.situacaoCompra,
          lastFetched: new Date(),
        },
      });

      // Salvar itens
      for (const item of itens) {
        await ctx.db.licitacaoItem.upsert({
          where: {
            licitacaoId_numeroItem: {
              licitacaoId: saved.id,
              numeroItem: item.numeroItem,
            },
          },
          create: {
            licitacaoId: saved.id,
            numeroItem: item.numeroItem,
            codigoItemCatalogo: item.codigoItemCatalogo,
            descricaoItem: item.descricaoItem,
            quantidade: item.quantidade,
            unidadeMedida: item.unidadeMedida,
            valorUnitario: item.valorUnitario,
            valorTotal: item.valorTotal,
          },
          update: {},
        });
      }

      // Salvar resultados
      for (const resultado of resultados) {
        await ctx.db.licitacaoResultado.create({
          data: {
            licitacaoId: saved.id,
            numeroItem: resultado.numeroItem,
            cnpjFornecedor: resultado.fornecedor.cnpj,
            razaoSocialFornecedor: resultado.fornecedor.razaoSocial,
            valorFinal: resultado.valorFinal,
            situacao: resultado.situacao,
          },
        });
      }

      return await ctx.db.licitacao.findUnique({
        where: { id: saved.id },
        include: {
          itens: true,
          resultados: true,
        },
      });
    }),

  // ========== SANÇÕES E RISK SCORE ==========

  /**
   * Verificar risco de um CNPJ
   */
  verificarRisco: protectedProcedure
    .input(
      z.object({
        cnpj: z.string(),
        razaoSocial: z.string().optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      const portalClient = getPortalTransparenciaClient();

      // Buscar do cache primeiro
      const cached = await ctx.db.riskScore.findUnique({
        where: { cnpj: input.cnpj },
      });

      // Se cache recente (< 24 horas), retornar
      if (
        cached &&
        cached.calculatedAt > new Date(Date.now() - 24 * 60 * 60 * 1000)
      ) {
        return cached;
      }

      // Calcular risk score
      const risco = await portalClient.verificarRisco(
        input.cnpj,
        input.razaoSocial
      );

      // Salvar sanções no banco
      for (const sancao of risco.sancoes) {
        await ctx.db.sancao.upsert({
          where: {
            cpfCnpj_tipoSancao_dataInicioSancao: {
              cpfCnpj: sancao.cpfCnpj,
              tipoSancao: sancao.tipoSancao.includes("CEIS")
                ? "CEIS"
                : sancao.tipoSancao.includes("CNEP")
                ? "CNEP"
                : "CEPIM",
              dataInicioSancao: new Date(sancao.dataInicioSancao),
            },
          },
          create: {
            cpfCnpj: sancao.cpfCnpj,
            nome: sancao.nome,
            tipoSancao: sancao.tipoSancao.includes("CEIS")
              ? "CEIS"
              : sancao.tipoSancao.includes("CNEP")
              ? "CNEP"
              : "CEPIM",
            dataInicioSancao: new Date(sancao.dataInicioSancao),
            dataFimSancao: new Date(sancao.dataFimSancao),
            orgaoSancionador: sancao.orgaoSancionador,
            ufOrgaoSancionador: sancao.ufOrgaoSancionador,
            fundamentacaoLegal: sancao.fundamentacaoLegal,
            valorMulta: sancao.valorMulta,
            abrangencia: sancao.abrangencia,
            rawData: sancao as any,
          },
          update: {
            lastFetched: new Date(),
          },
        });
      }

      // Salvar risk score
      const saved = await ctx.db.riskScore.upsert({
        where: { cnpj: input.cnpj },
        create: {
          cnpj: risco.cnpj,
          razaoSocial: risco.razaoSocial,
          status: risco.status,
          score: risco.score,
          sancoesVigentes: risco.detalhes.sancoesVigentes,
          valorTotalMultas: risco.detalhes.valorTotalMultas,
          contratosSuspensos: risco.detalhes.contratosSuspensos,
          detalhes: risco as any,
        },
        update: {
          status: risco.status,
          score: risco.score,
          sancoesVigentes: risco.detalhes.sancoesVigentes,
          valorTotalMultas: risco.detalhes.valorTotalMultas,
          contratosSuspensos: risco.detalhes.contratosSuspensos,
          detalhes: risco as any,
          updatedAt: new Date(),
        },
      });

      return saved;
    }),

  /**
   * Buscar sanções de um CNPJ
   */
  buscarSancoes: protectedProcedure
    .input(z.object({ cnpj: z.string() }))
    .query(async ({ input, ctx }) => {
      return await ctx.db.sancao.findMany({
        where: {
          cpfCnpj: input.cnpj,
          dataFimSancao: {
            gte: new Date(), // Apenas vigentes
          },
        },
        orderBy: {
          dataInicioSancao: "desc",
        },
      });
    }),

  // ========== CONTRATOS ==========

  /**
   * Buscar contratos de um fornecedor
   */
  buscarContratosFornecedor: protectedProcedure
    .input(
      z.object({
        cnpj: z.string(),
        dataInicial: z.string(),
        dataFinal: z.string().optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      const portalClient = getPortalTransparenciaClient();

      const contratos = await portalClient.buscarContratosPorFornecedor(
        input.cnpj,
        input.dataInicial,
        input.dataFinal
      );

      // Salvar no banco
      for (const contrato of contratos) {
        await ctx.db.contrato.upsert({
          where: {
            numeroContrato_cnpjOrgao: {
              numeroContrato: contrato.numeroContrato,
              cnpjOrgao: contrato.codigoOrgao,
            },
          },
          create: {
            numeroContrato: contrato.numeroContrato,
            cnpjOrgao: contrato.codigoOrgao,
            nomeOrgao: contrato.nomeOrgao,
            cnpjContratado: contrato.cnpjContratado,
            razaoSocialContratado: contrato.nomeContratado,
            dataAssinatura: new Date(contrato.dataAssinatura),
            dataVigenciaInicio: new Date(contrato.dataInicioVigencia),
            dataVigenciaFim: new Date(contrato.dataFimVigencia),
            valorInicial: contrato.valorInicial,
            valorFinal: contrato.valorFinal,
            objetoContrato: contrato.objetoContrato,
            rawData: contrato as any,
          },
          update: {
            lastFetched: new Date(),
          },
        });
      }

      return contratos;
    }),

  /**
   * Calcular execução de um contrato
   */
  calcularExecucaoContrato: protectedProcedure
    .input(
      z.object({
        numeroContrato: z.string(),
        cnpjContratado: z.string(),
        valorContratado: z.number(),
      })
    )
    .query(async ({ input }) => {
      const portalClient = getPortalTransparenciaClient();

      return await portalClient.calcularPercentualExecutado(
        input.numeroContrato,
        input.cnpjContratado,
        input.valorContratado
      );
    }),

  // ========== ANÁLISES ==========

  /**
   * Dashboard de estatísticas B2G
   */
  getStats: protectedProcedure.query(async ({ ctx }) => {
    const [
      totalLicitacoes,
      licitacoesAbertas,
      totalContratos,
      totalSancoes,
    ] = await Promise.all([
      ctx.db.licitacao.count(),
      ctx.db.licitacao.count({
        where: { situacaoCompra: "Aberta" },
      }),
      ctx.db.contrato.count(),
      ctx.db.sancao.count({
        where: {
          dataFimSancao: {
            gte: new Date(),
          },
        },
      }),
    ]);

    return {
      totalLicitacoes,
      licitacoesAbertas,
      totalContratos,
      totalSancoes,
    };
  }),

  /**
   * Top fornecedores por valor contratado
   */
  topFornecedores: protectedProcedure
    .input(
      z.object({
        limite: z.number().default(20),
        uf: z.string().optional(),
      })
    )
    .query(async ({ input, ctx }) => {
      const contratos = await ctx.db.contrato.groupBy({
        by: ["cnpjContratado", "razaoSocialContratado"],
        _sum: {
          valorFinal: true,
        },
        _count: {
          id: true,
        },
        orderBy: {
          _sum: {
            valorFinal: "desc",
          },
        },
        take: input.limite,
      });

      return contratos.map((c: any) => ({
        cnpj: c.cnpjContratado,
        razaoSocial: c.razaoSocialContratado,
        valorTotal: c._sum.valorFinal || 0,
        qtdContratos: c._count.id,
      }));
    }),
});
