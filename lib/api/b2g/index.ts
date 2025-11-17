// ============================================
// B2G APIs - Compras Públicas
// ============================================

export * from './types';
export * from './pncp';
export * from './portal-transparencia';
export * from './compras-gov';
export * from './rate-limiter';

// Re-export clientes singleton
export { getPNCPClient } from './pncp';
export { getPortalTransparenciaClient } from './portal-transparencia';
export { getComprasGovClient } from './compras-gov';
