// ============================================
// CLIENTE PORTAL DA TRANSPARÊNCIA (CGU)
// Documentação: https://portaldatransparencia.gov.br/api-de-dados
// ============================================

import axios, { AxiosInstance } from 'axios';
import {
  CGUSancao,
  CGUContrato,
  CGUDespesa,
  RiskScore,
  RATE_LIMITS,
} from './types';
import { RateLimiter } from './rate-limiter';

const CGU_BASE_URL = 'https://portaldatransparencia.gov.br/api-de-dados';

export class PortalTransparenciaClient {
  private client: AxiosInstance;
  private rateLimiter: RateLimiter;
  private apiKey: string;

  constructor(apiKey: string) {
    if (!apiKey) {
      throw new Error(
        'API Key do Portal da Transparência é obrigatória. Solicite em: https://portaldatransparencia.gov.br/api-de-dados'
      );
    }

    this.apiKey = apiKey;
    this.client = axios.create({
      baseURL: CGU_BASE_URL,
      timeout: 30000,
      headers: {
        'chave-api-dados': apiKey,
        'Content-Type': 'application/json',
      },
    });

    // Rate limit dinâmico baseado no horário
    const limit = this.getRateLimitForCurrentTime();
    this.rateLimiter = new RateLimiter(limit.maxRequests, limit.windowMs);
  }

  /**
   * Retorna o rate limit apropriado baseado no horário atual
   */
  private getRateLimitForCurrentTime() {
    const hour = new Date().getHours();
    
    // 0h-6h: 700 req/min
    if (hour >= 0 && hour < 6) {
      return RATE_LIMITS.PORTAL_TRANSPARENCIA.MADRUGADA;
    }
    
    // 6h-23h: 400 req/min
    return RATE_LIMITS.PORTAL_TRANSPARENCIA.COMERCIAL;
  }

  // ========== SANÇÕES (CEIS/CNEP/CEPIM) ==========

  /**
   * Busca sanções CEIS (Cadastro de Empresas Inidôneas e Suspensas)
   * Endpoint: GET /ceis
   */
  async buscarCEIS(cpfCnpj: string): Promise<CGUSancao[]> {
    await this.rateLimiter.waitForToken();

    try {
      const response = await this.client.get<CGUSancao[]>('/ceis', {
        params: { cpfCnpj },
      });

      return response.data || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return []; // Sem sanções
      }
      throw error;
    }
  }

  /**
   * Busca sanções CNEP (Cadastro Nacional de Empresas Punidas)
   * Lei Anticorrupção 12.846/2013
   * Endpoint: GET /cnep
   */
  async buscarCNEP(cpfCnpj: string): Promise<CGUSancao[]> {
    await this.rateLimiter.waitForToken();

    try {
      const response = await this.client.get<CGUSancao[]>('/cnep', {
        params: { cpfCnpj },
      });

      return response.data || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return [];
      }
      throw error;
    }
  }

  /**
   * Busca sanções CEPIM (Entidades Privadas sem Fins Lucrativos Impedidas)
   * Endpoint: GET /cepim
   */
  async buscarCEPIM(cpfCnpj: string): Promise<CGUSancao[]> {
    await this.rateLimiter.waitForToken();

    try {
      const response = await this.client.get<CGUSancao[]>('/cepim', {
        params: { cpfCnpj },
      });

      return response.data || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return [];
      }
      throw error;
    }
  }

  /**
   * Verifica TODAS as sanções (CEIS + CNEP + CEPIM) e calcula Risk Score
   */
  async verificarRisco(
    cpfCnpj: string,
    razaoSocial?: string
  ): Promise<RiskScore> {
    const [ceis, cnep, cepim] = await Promise.all([
      this.buscarCEIS(cpfCnpj),
      this.buscarCNEP(cpfCnpj),
      this.buscarCEPIM(cpfCnpj),
    ]);

    const todasSancoes = [...ceis, ...cnep, ...cepim];

    // Filtrar apenas sanções vigentes
    const hoje = new Date();
    const sancoesVigentes = todasSancoes.filter((s) => {
      const dataFim = new Date(s.dataFimSancao);
      return dataFim >= hoje;
    });

    // Calcular score (0-100, onde 100 = sem risco)
    let score = 100;
    
    if (sancoesVigentes.length > 0) {
      score -= sancoesVigentes.length * 20; // -20 por sanção
      
      // Penalizar mais se for CNEP (Lei Anticorrupção)
      const temCNEP = sancoesVigentes.some((s) => s.tipoSancao.includes('CNEP'));
      if (temCNEP) score -= 30;
    }

    score = Math.max(0, score);

    // Determinar status
    let status: 'OK' | 'RISCO_MEDIO' | 'RISCO_ALTO' = 'OK';
    if (score < 50) status = 'RISCO_ALTO';
    else if (score < 80) status = 'RISCO_MEDIO';

    // Calcular valor total de multas
    const valorTotalMultas = sancoesVigentes.reduce(
      (sum, s) => sum + (s.valorMulta || 0),
      0
    );

    return {
      cnpj: cpfCnpj,
      razaoSocial: razaoSocial || 'Não informado',
      status,
      score,
      sancoes: sancoesVigentes,
      detalhes: {
        sancoesVigentes: sancoesVigentes.length,
        valorTotalMultas,
        contratosSuspensos: 0, // TODO: Implementar lógica
      },
    };
  }

  // ========== CONTRATOS ==========

  /**
   * Busca contratos por fornecedor (CNPJ)
   * Endpoint: GET /contratos
   */
  async buscarContratosPorFornecedor(
    cnpjContratado: string,
    dataInicial: string,
    dataFinal?: string
  ): Promise<CGUContrato[]> {
    await this.rateLimiter.waitForToken();

    const params: any = {
      cnpjContratado,
      dataInicial: this.formatarData(dataInicial),
    };

    if (dataFinal) {
      params.dataFinal = this.formatarData(dataFinal);
    }

    try {
      const response = await this.client.get<CGUContrato[]>('/contratos', {
        params,
      });

      return response.data || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return [];
      }
      throw error;
    }
  }

  // ========== DESPESAS (Empenhos/Liquidações/Pagamentos) ==========

  /**
   * Busca despesas por favorecido (CNPJ)
   * Endpoint: GET /despesas/por-favorecido
   */
  async buscarDespesasPorFavorecido(
    cpfCnpjFavorecido: string,
    mesAnoInicio: string,
    mesAnoFim?: string
  ): Promise<CGUDespesa[]> {
    await this.rateLimiter.waitForToken();

    const params: any = {
      cpfCnpjFavorecido,
      mesAnoInicio, // Formato: MMAAAA (ex: 012024)
    };

    if (mesAnoFim) {
      params.mesAnoFim = mesAnoFim;
    }

    try {
      const response = await this.client.get<CGUDespesa[]>(
        '/despesas/por-favorecido',
        { params }
      );

      return response.data || [];
    } catch (error: any) {
      if (error.response?.status === 404) {
        return [];
      }
      throw error;
    }
  }

  /**
   * Calcula percentual executado de um contrato
   * (Contrato → Despesas)
   */
  async calcularPercentualExecutado(
    numeroContrato: string,
    cnpjContratado: string,
    valorContratado: number
  ): Promise<{
    valorContratado: number;
    totalEmpenho: number;
    totalLiquidado: number;
    totalPago: number;
    percentualExecutado: number;
  }> {
    // Buscar despesas dos últimos 12 meses
    const hoje = new Date();
    const mesAnoInicio = this.formatarMesAno(
      new Date(hoje.getFullYear() - 1, hoje.getMonth(), 1)
    );
    const mesAnoFim = this.formatarMesAno(hoje);

    const despesas = await this.buscarDespesasPorFavorecido(
      cnpjContratado,
      mesAnoInicio,
      mesAnoFim
    );

    // Filtrar despesas relacionadas ao contrato (se possível)
    const despesasContrato = despesas.filter(
      (d) => d.numeroContrato === numeroContrato || !d.numeroContrato
    );

    // Agregar por fase
    const totalEmpenho = despesasContrato
      .filter((d) => d.tipoFase === 'Empenho')
      .reduce((sum, d) => sum + d.valor, 0);

    const totalLiquidado = despesasContrato
      .filter((d) => d.tipoFase === 'Liquidacao')
      .reduce((sum, d) => sum + d.valor, 0);

    const totalPago = despesasContrato
      .filter((d) => d.tipoFase === 'Pagamento')
      .reduce((sum, d) => sum + d.valor, 0);

    const percentualExecutado =
      valorContratado > 0 ? (totalPago / valorContratado) * 100 : 0;

    return {
      valorContratado,
      totalEmpenho,
      totalLiquidado,
      totalPago,
      percentualExecutado: Math.round(percentualExecutado * 100) / 100,
    };
  }

  // ========== HELPERS ==========

  /**
   * Formata data para o padrão da API (DD/MM/AAAA)
   */
  private formatarData(data: string): string {
    const d = new Date(data);
    const dia = String(d.getDate()).padStart(2, '0');
    const mes = String(d.getMonth() + 1).padStart(2, '0');
    const ano = d.getFullYear();
    return `${dia}/${mes}/${ano}`;
  }

  /**
   * Formata mês/ano para o padrão da API (MMAAAA)
   */
  private formatarMesAno(data: Date): string {
    const mes = String(data.getMonth() + 1).padStart(2, '0');
    const ano = data.getFullYear();
    return `${mes}${ano}`;
  }
}

// Instância singleton
let portalClient: PortalTransparenciaClient | null = null;

export function getPortalTransparenciaClient(): PortalTransparenciaClient {
  if (!portalClient) {
    const apiKey = process.env.PORTAL_TRANSPARENCIA_API_KEY;
    
    if (!apiKey) {
      throw new Error(
        'PORTAL_TRANSPARENCIA_API_KEY não configurada. Solicite em: https://portaldatransparencia.gov.br/api-de-dados'
      );
    }

    portalClient = new PortalTransparenciaClient(apiKey);
  }
  return portalClient;
}
