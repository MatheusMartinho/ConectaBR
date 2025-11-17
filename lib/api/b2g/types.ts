// ============================================
// TIPOS PARA APIs DE COMPRAS PÚBLICAS (B2G)
// ============================================

// ========== PNCP (Portal Nacional de Contratações) ==========
export interface PNCPLicitacao {
  sequencialCompra: string;
  numeroControlePNCP: string;
  cnpjOrgao: string;
  nomeOrgao: string;
  anoCompra: number;
  numeroCompra: string;
  modalidadeCompra: string;
  situacaoCompra: string;
  dataPublicacao: string;
  dataAbertura: string;
  dataEncerramento: string;
  valorEstimado: number;
  objetoCompra: string;
  linkSistemaOrigem?: string;
}

export interface PNCPItem {
  numeroItem: number;
  codigoItemCatalogo: string;
  descricaoItem: string;
  quantidade: number;
  unidadeMedida: string;
  valorUnitario: number;
  valorTotal: number;
}

export interface PNCPResultado {
  numeroItem: number;
  fornecedor: {
    cnpj: string;
    razaoSocial: string;
  };
  valorFinal: number;
  situacao: string;
}

export interface PNCPContrato {
  sequencialCompra: string;
  numeroContrato: string;
  cnpjContratado: string;
  razaoSocialContratado: string;
  dataAssinatura: string;
  dataVigenciaInicio: string;
  dataVigenciaFim: string;
  valorInicial: number;
  valorFinal: number;
  objetoContrato: string;
}

// ========== Portal da Transparência (CGU) ==========
export interface CGUSancao {
  cpfCnpj: string;
  nome: string;
  tipoSancao: string;
  dataInicioSancao: string;
  dataFimSancao: string;
  orgaoSancionador: string;
  ufOrgaoSancionador: string;
  fundamentacaoLegal: string;
  valorMulta?: number;
  abrangencia: string;
}

export interface CGUContrato {
  numeroContrato: string;
  cnpjContratado: string;
  nomeContratado: string;
  codigoOrgao: string;
  nomeOrgao: string;
  dataAssinatura: string;
  dataInicioVigencia: string;
  dataFimVigencia: string;
  valorInicial: number;
  valorFinal: number;
  objetoContrato: string;
}

export interface CGUDespesa {
  id: string;
  cpfCnpjFavorecido: string;
  nomeFavorecido: string;
  codigoOrgao: string;
  nomeOrgao: string;
  tipoFase: 'Empenho' | 'Liquidacao' | 'Pagamento';
  dataFase: string;
  valor: number;
  numeroEmpenho?: string;
  numeroContrato?: string;
}

// ========== Compras.gov.br (Legado) ==========
export interface ComprasGovLicitacao {
  codigoUASG: string;
  numeroLicitacao: string;
  modalidade: string;
  situacao: string;
  dataPublicacao: string;
  dataAbertura: string;
  objetoLicitacao: string;
  valorEstimado?: number;
}

export interface ComprasGovFornecedor {
  cnpj: string;
  razaoSocial: string;
  nomeFantasia?: string;
  cnae: string;
  municipio: string;
  uf: string;
  porte: 'ME' | 'EPP' | 'DEMAIS';
  situacaoSICAF: string;
}

// ========== Tipos Agregados ==========
export interface RiskScore {
  cnpj: string;
  razaoSocial: string;
  status: 'OK' | 'RISCO_MEDIO' | 'RISCO_ALTO';
  score: number; // 0-100
  sancoes: CGUSancao[];
  detalhes: {
    sancoesVigentes: number;
    valorTotalMultas: number;
    contratosSuspensos: number;
  };
}

export interface LicitacaoCompleta extends PNCPLicitacao {
  itens: PNCPItem[];
  resultados: PNCPResultado[];
  orgaoRisco?: RiskScore;
  fornecedoresRisco?: RiskScore[];
}

export interface ContratoCompleto extends PNCPContrato {
  despesas: CGUDespesa[];
  percentualExecutado: number;
  totalPago: number;
  fornecedorRisco?: RiskScore;
}

// ========== Filtros de Busca ==========
export interface FiltroLicitacao {
  dataInicial: string;
  dataFinal: string;
  cnpjOrgao?: string;
  uf?: string;
  modalidade?: string;
  situacao?: string;
  valorMinimo?: number;
  valorMaximo?: number;
  cnae?: string;
  pagina?: number;
  tamanhoPagina?: number;
}

export interface FiltroContrato {
  dataInicial: string;
  dataFinal: string;
  cnpjContratado?: string;
  cnpjOrgao?: string;
  valorMinimo?: number;
  valorMaximo?: number;
}

// ========== Respostas Paginadas ==========
export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  pagina: number;
  tamanhoPagina: number;
  totalPaginas: number;
}

// ========== Rate Limiting ==========
export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number;
  identifier: string;
}

export const RATE_LIMITS = {
  PORTAL_TRANSPARENCIA: {
    COMERCIAL: { maxRequests: 400, windowMs: 60000 }, // 400/min (6h-23h)
    MADRUGADA: { maxRequests: 700, windowMs: 60000 }, // 700/min (0h-6h)
    RESTRITO: { maxRequests: 180, windowMs: 60000 },  // 180/min
  },
  PNCP: {
    DEFAULT: { maxRequests: 100, windowMs: 60000 }, // Não documentado, usar conservador
  },
  COMPRAS_GOV: {
    DEFAULT: { maxRequests: 200, windowMs: 60000 }, // Não documentado
  },
} as const;
