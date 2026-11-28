import { createHash } from 'node:crypto';

import { normalizeEmail } from '../auth/session.js';

export interface RateLimitIdentity {
  ip: string;
  body?: unknown;
}

/**
 * O body do Fastify só está disponível a partir de `preValidation`.
 * Registrar o rate limit em `onRequest` (default do plugin) faria toda requisição
 * cair na chave `anonymous`, eliminando a separação por e-mail e bloqueando
 * usuários diferentes atrás do mesmo IP.
 */
export const RATE_LIMIT_HOOK = 'preValidation' as const;

export const globalRateLimitOptions = {
  global: true,
  max: 100,
  timeWindow: '1 minute',
  hook: RATE_LIMIT_HOOK,
} as const;

/**
 * Chave de rate limit de autenticação: IP + hash do e-mail informado.
 * O e-mail nunca aparece em claro em chaves de cache/logs.
 */
export function authRateLimitKey({ ip, body }: RateLimitIdentity): string {
  let email = '';

  if (body && typeof body === 'object' && 'email' in body) {
    const value = (body as { email?: unknown }).email;
    if (typeof value === 'string') email = normalizeEmail(value);
  }

  const emailHash = email
    ? createHash('sha256').update(email).digest('hex').slice(0, 16)
    : 'anonymous';

  return `${ip || 'unknown'}:${emailHash}`;
}

/** Config compartilhada por login, registro e recuperação de senha. */
export const authRateLimit = {
  max: 5,
  timeWindow: '15 minutes',
  hook: RATE_LIMIT_HOOK,
  keyGenerator: authRateLimitKey,
} as const;
