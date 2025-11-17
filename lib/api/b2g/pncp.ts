// ============================================
// CLIENTE PNCP - Portal Nacional de Contratações Públicas
// Documentação: https://www.gov.br/pncp/pt-br/integre-se-ao-pncp
// ============================================

import axios, { AxiosInstance } from 'axios';
import {
  PNCPLicitacao,
  PNCPContrato,
  PNCPItem,
  PNCPResultado,
  FiltroLicitacao,
  PaginatedResponse,
  RATE_LIMITS,
} from './types';
import { RateLimiter } from './rate-limiter';

const PNCP_BASE_URL = 'https://pncp.gov.br/api';
const PNCP_CONSULTA_URL = 'https://pncp.gov.br/api/consulta/v1';

export class PNCPClient {
  private client: AxiosInstance;
  private rateLimiter: RateLimiter;

  constructor(apiKey?: string) {
    this.client = axios.create({
      baseURL: PNCP_CONSULTA_URL,
      timeout: 30000,
      headers: {
        'Content-Type': 'application/json',
        ...(apiKey && { Authorization: `Bearer ${apiKey}` }),
      },
    });

    this.rateLimiter = new RateLimiter(
      RATE_LIMITS.PNCP.DEFAULT.maxRequests,
      RATE_LIMITS.PNCP.DEFAULT.windowMs
    );
  }

  /**
   * Busca licitações publicadas em um período
   * Endpoint: GET /contratacoes/publicacao
   */
  async buscarLicitacoes(
    filtro: FiltroLicitacao
  ): Promise<PaginatedResponse<PNCPLicitacao>> {
    await this.rateLimiter.waitForToken();

    const params = new URLSearchParams({
      dataInicial: filtro.dataInicial,
      dataFinal: filtro.dataFinal,
      pagina: String(filtro.pagina || 1),
      tamanhoPagina: String(filtro.tamanhoPagina || 20),
    });

    if (filtro.cnpjOrgao) params.append('cnpjOrgao', filtro.cnpjOrgao);
    if (filtro.modalidade) params.append('modalidade', filtro.modalidade);

    const response = await this.client.get<any>('/contratacoes/publicacao', {
      params,
    });

    return {
      data: response.data.data || [],
      total: response.data.total || 0,
      pagina: filtro.pagina || 1,
      tamanhoPagina: filtro.tamanhoPagina || 20,
      totalPaginas: Math.ceil((response.data.total || 0) / (filtro.tamanhoPagina || 20)),
    };
  }

  /**
   * Busca histórico de compras de um órgão
   * Endpoint: GET /orgaos/{cnpjOrgao}/compras/{ano}
   */
  async buscarComprasPorOrgao(
    cnpjOrgao: string,
    ano: number
  ): Promise<PNCPLicitacao[]> {
    await this.rateLimiter.waitForToken();

    const response = await this.client.get<any>(
      `/orgaos/${cnpjOrgao}/compras/${ano}`
    );

    return response.data || [];
  }

  /**
   * Busca detalhes de uma licitação específica
   * Endpoint: GET /contratacoes/{sequencialCompra}
   */
  async buscarLicitacaoDetalhes(
    sequencialCompra: string
  ): Promise<PNCPLicitacao> {
    await this.rateLimiter.waitForToken();

    const response = await this.client.get<PNCPLicitacao>(
      `/contratacoes/${sequencialCompra}`
    );

    return response.data;
  }

  /**
   * Busca itens de uma licitação
   * Endpoint: GET /contratacoes/{sequencialCompra}/itens
   */
  async buscarItensLicitacao(
    sequencialCompra: string
  ): Promise<PNCPItem[]> {
    await this.rateLimiter.waitForToken();

    const response = await this.client.get<any>(
      `/contratacoes/${sequencialCompra}/itens`
    );

    return response.data || [];
  }

  /**
   * Busca resultados (vencedores) de uma licitação
   * Endpoint: GET /contratacoes/{sequencialCompra}/resultados
   */
  async buscarResultados(
    sequencialCompra: string
  ): Promise<PNCPResultado[]> {
    await this.rateLimiter.waitForToken();

    const response = await this.client.get<any>(
      `/contratacoes/${sequencialCompra}/resultados`
    );

    return response.data || [];
  }

  /**
   * Busca contratos publicados em um período
   * Endpoint: GET /contratos/publicacao
   */
  async buscarContratos(
    dataInicial: string,
    dataFinal: string,
    pagina = 1,
    tamanhoPagina = 20
  ): Promise<PaginatedResponse<PNCPContrato>> {
    await this.rateLimiter.waitForToken();

    const params = new URLSearchParams({
      dataInicial,
      dataFinal,
      pagina: String(pagina),
      tamanhoPagina: String(tamanhoPagina),
    });

    const response = await this.client.get<any>('/contratos/publicacao', {
      params,
    });

    return {
      data: response.data.data || [],
      total: response.data.total || 0,
      pagina,
      tamanhoPagina,
      totalPaginas: Math.ceil((response.data.total || 0) / tamanhoPagina),
    };
  }

  /**
   * Busca contratos de um fornecedor específico
   * Endpoint: GET /contratos (filtrado por CNPJ)
   */
  async buscarContratosPorFornecedor(
    cnpjContratado: string,
    dataInicial: string,
    dataFinal: string
  ): Promise<PNCPContrato[]> {
    await this.rateLimiter.waitForToken();

    const params = new URLSearchParams({
      cnpjContratado,
      dataInicial,
      dataFinal,
    });

    const response = await this.client.get<any>('/contratos', { params });

    return response.data || [];
  }

  /**
   * API de Busca (não oficial, mas funciona sem autenticação)
   * Útil para MVP/testes
   */
  async buscarSimples(
    query: string,
    pagina = 1,
    tamanhoPagina = 20
  ): Promise<any> {
    await this.rateLimiter.waitForToken();

    const params = new URLSearchParams({
      q: query,
      pagina: String(pagina),
      tamanhoPagina: String(tamanhoPagina),
    });

    const response = await axios.get(`${PNCP_BASE_URL}/busca/`, { params });

    return response.data;
  }

  /**
   * Busca licitações abertas (em andamento)
   */
  async buscarLicitacoesAbertas(
    uf?: string,
    cnae?: string
  ): Promise<PNCPLicitacao[]> {
    const hoje = new Date();
    const dataInicial = new Date(hoje.getFullYear(), hoje.getMonth() - 1, 1)
      .toISOString()
      .split('T')[0];
    const dataFinal = hoje.toISOString().split('T')[0];

    const result = await this.buscarLicitacoes({
      dataInicial,
      dataFinal,
      situacao: 'Aberta',
    });

    let licitacoes = result.data;

    // Filtros adicionais (client-side)
    if (uf) {
      licitacoes = licitacoes.filter((l) =>
        l.nomeOrgao.toUpperCase().includes(uf.toUpperCase())
      );
    }

    return licitacoes;
  }
}

// Instância singleton
let pncpClient: PNCPClient | null = null;

export function getPNCPClient(): PNCPClient {
  if (!pncpClient) {
    const apiKey = process.env.PNCP_API_KEY;
    pncpClient = new PNCPClient(apiKey);
  }
  return pncpClient;
}
