import { createHash } from 'node:crypto';

import { normalizeEmail } from '../auth/session.js';

export interface RateLimitIdentity {
  ip: string;
  body?: unknown;
}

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
