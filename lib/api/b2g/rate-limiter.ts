// ============================================
// RATE LIMITER - Token Bucket Algorithm
// ============================================

export class RateLimiter {
  private tokens: number;
  private maxTokens: number;
  private refillRate: number; // tokens por ms
  private lastRefill: number;

  constructor(maxRequests: number, windowMs: number) {
    this.maxTokens = maxRequests;
    this.tokens = maxRequests;
    this.refillRate = maxRequests / windowMs;
    this.lastRefill = Date.now();
  }

  /**
   * Aguarda até que um token esteja disponível
   */
  async waitForToken(): Promise<void> {
    this.refill();

    if (this.tokens >= 1) {
      this.tokens -= 1;
      return;
    }

    // Calcular tempo de espera
    const tokensNeeded = 1 - this.tokens;
    const waitTime = tokensNeeded / this.refillRate;

    await this.sleep(waitTime);
    
    this.refill();
    this.tokens -= 1;
  }

  /**
   * Reabastece tokens baseado no tempo decorrido
   */
  private refill(): void {
    const now = Date.now();
    const timePassed = now - this.lastRefill;
    const tokensToAdd = timePassed * this.refillRate;

    this.tokens = Math.min(this.maxTokens, this.tokens + tokensToAdd);
    this.lastRefill = now;
  }

  /**
   * Sleep helper
   */
  private sleep(ms: number): Promise<void> {
    return new Promise((resolve) => setTimeout(resolve, ms));
  }

  /**
   * Retorna o número de tokens disponíveis
   */
  getAvailableTokens(): number {
    this.refill();
    return Math.floor(this.tokens);
  }
}
