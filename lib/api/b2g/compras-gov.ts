// ============================================
// CLIENTE COMPRAS.GOV.BR (Dados Abertos - Legado)
// Documentação: https://compras.dados.gov.br/docs/home.html
// Nova API: https://dadosabertos.compras.gov.br/swagger-ui/index.html
// ============================================

import axios, { AxiosInstance } from 'axios';
import {
  ComprasGovLicitacao,
  ComprasGovFornecedor,
  RATE_LIMITS,
} from './types';
import { RateLimiter } from './rate-limiter';

const COMPRAS_LEGADO_URL = 'https://compras.dados.gov.br';
const COMPRAS_NOVA_API_URL = 'https://dadosabertos.compras.gov.br';

export class ComprasGovClient {
  private clientLegado: AxiosInstance;
  private clientNova: AxiosInstance;
  private rateLimiter: RateLimiter;

  constructor() {
    this.clientLegado = axios.create({
      baseURL: COMPRAS_LEGADO_URL,
      timeout: 30000,
    });

    this.clientNova = axios.create({
      baseURL: COMPRAS_NOVA_API_URL,
      timeout: 30000,
    });

    this.rateLimiter = new RateLimiter(
      RATE_LIMITS.COMPRAS_GOV.DEFAULT.maxRequests,
      RATE_LIMITS.COMPRAS_GOV.DEFAULT.windowMs
    );
  }

  // ========== LICITAÇÕES (Legado - Histórico desde 2000) ==========

  /**
   * Busca licitações históricas
   * Endpoint: GET /licitacoes/v1/licitacoes.json
   */
  async buscarLicitacoesHistoricas(
    codigoUASG?: string,
    dataInicial?: string,
    dataFinal?: string
  ): Promise<ComprasGovLicitacao[]> {
    await this.rateLimiter.waitForToken();

    const params: any = {};
    if (codigoUASG) params.codigo_uasg = codigoUASG;
    if (dataInicial) params.data_inicial = dataInicial;
    if (dataFinal) params.data_final = dataFinal;

    try {
      const response = await this.clientLegado.get<any>(
        '/licitacoes/v1/licitacoes.json',
        { params }
      );

      return response.data._embedded?.licitacoes || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return [];
      }
      throw error;
    }
  }

  /**
   * Busca licitações por modalidade
   */
  async buscarPorModalidade(
    modalidade: string,
    ano: number
  ): Promise<ComprasGovLicitacao[]> {
    await this.rateLimiter.waitForToken();

    const dataInicial = `${ano}-01-01`;
    const dataFinal = `${ano}-12-31`;

    const params = {
      modalidade,
      data_inicial: dataInicial,
      data_final: dataFinal,
    };

    try {
      const response = await this.clientLegado.get<any>(
        '/licitacoes/v1/licitacoes.json',
        { params }
      );

      return response.data._embedded?.licitacoes || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return [];
      }
      throw error;
    }
  }

  // ========== FORNECEDORES (SICAF) ==========

  /**
   * Busca dados de fornecedor no SICAF
   * Endpoint: GET /fornecedores/v1/fornecedores.json
   */
  async buscarFornecedor(cnpj: string): Promise<ComprasGovFornecedor | null> {
    await this.rateLimiter.waitForToken();

    try {
      const response = await this.clientLegado.get<any>(
        '/fornecedores/v1/fornecedores.json',
        {
          params: { cnpj },
        }
      );

      const fornecedores = response.data._embedded?.fornecedores || [];
      return fornecedores[0] || null;
    } catch (error: any) {
      if (error.response?.status === 404) {
        return null;
      }
      throw error;
    }
  }

  /**
   * Busca fornecedores por UF
   */
  async buscarFornecedoresPorUF(uf: string): Promise<ComprasGovFornecedor[]> {
    await this.rateLimiter.waitForToken();

    try {
      const response = await this.clientLegado.get<any>(
        '/fornecedores/v1/fornecedores.json',
        {
          params: { uf },
        }
      );

      return response.data._embedded?.fornecedores || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return [];
      }
      throw error;
    }
  }

  /**
   * Busca fornecedores por CNAE
   */
  async buscarFornecedoresPorCNAE(
    cnae: string
  ): Promise<ComprasGovFornecedor[]> {
    await this.rateLimiter.waitForToken();

    try {
      const response = await this.clientLegado.get<any>(
        '/fornecedores/v1/fornecedores.json',
        {
          params: { cnae },
        }
      );

      return response.data._embedded?.fornecedores || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return [];
      }
      throw error;
    }
  }

  // ========== ANÁLISES ==========

  /**
   * Análise de histórico de licitações de uma UASG
   */
  async analisarHistoricoUASG(codigoUASG: string, anos: number = 5): Promise<{
    totalLicitacoes: number;
    porModalidade: Record<string, number>;
    porAno: Record<number, number>;
    valorTotalEstimado: number;
  }> {
    const anoAtual = new Date().getFullYear();
    const anoInicial = anoAtual - anos;

    const licitacoes = await this.buscarLicitacoesHistoricas(
      codigoUASG,
      `${anoInicial}-01-01`,
      `${anoAtual}-12-31`
    );

    const porModalidade: Record<string, number> = {};
    const porAno: Record<number, number> = {};
    let valorTotalEstimado = 0;

    licitacoes.forEach((lic) => {
      // Contar por modalidade
      porModalidade[lic.modalidade] = (porModalidade[lic.modalidade] || 0) + 1;

      // Contar por ano
      const ano = new Date(lic.dataPublicacao).getFullYear();
      porAno[ano] = (porAno[ano] || 0) + 1;

      // Somar valores
      if (lic.valorEstimado) {
        valorTotalEstimado += lic.valorEstimado;
      }
    });

    return {
      totalLicitacoes: licitacoes.length,
      porModalidade,
      porAno,
      valorTotalEstimado,
    };
  }

  /**
   * Top fornecedores de um setor (CNAE)
   */
  async topFornecedoresSetor(
    cnae: string,
    uf?: string,
    limite: number = 20
  ): Promise<ComprasGovFornecedor[]> {
    let fornecedores = await this.buscarFornecedoresPorCNAE(cnae);

    if (uf) {
      fornecedores = fornecedores.filter((f) => f.uf === uf);
    }

    // Filtrar apenas ativos no SICAF
    fornecedores = fornecedores.filter((f) => f.situacaoSICAF === 'ATIVO');

    return fornecedores.slice(0, limite);
  }
}

// Instância singleton
let comprasGovClient: ComprasGovClient | null = null;

export function getComprasGovClient(): ComprasGovClient {
  if (!comprasGovClient) {
    comprasGovClient = new ComprasGovClient();
  }
  return comprasGovClient;
}
