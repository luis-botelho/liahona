import { createHash } from 'node:crypto';

export const SESSION_ISSUER = 'liahona';
export const SESSION_AUDIENCE = 'liahona-web';
export const DEFAULT_SESSION_EXPIRES_IN = '1d';
export const ALLOWED_SESSION_EXPIRES_IN = ['15m', '1h', '1d'] as const;
export const RESET_TOKEN_TTL_MS = 30 * 60 * 1000;

/** Segredos publicados no repositório ou repetidos — nunca aceitos. */
export const WEAK_JWT_SECRETS = new Set([
  'change-me',
  'troque-por-uma-chave-aleatoria-de-32-caracteres',
]);

export function isWeakJwtSecret(secret: string | undefined): boolean {
  if (!secret || secret.length < 32) return true;
  if (WEAK_JWT_SECRETS.has(secret)) return true;
  if (/^(.)\1+$/.test(secret)) return true;
  return false;
}

export function isAllowedSessionExpiresIn(value: string | undefined): boolean {
  if (!value) return true;
  return (ALLOWED_SESSION_EXPIRES_IN as readonly string[]).includes(value);
}

export interface SessionPayload {
  sub: string;
  email: string;
  role: string;
  jti: string;
  tokenVersion: number;
  iat: number;
  exp: number;
}

export function normalizeEmail(email: string): string {
  return email.trim().toLowerCase();
}

export function isPasswordStrong(password: string): boolean {
  return (
    password.length >= 8 &&
    password.length <= 72 &&
    /[A-Za-z]/.test(password) &&
    /\d/.test(password)
  );
}

export function isSessionShapeValid(payload: Partial<SessionPayload>): boolean {
  return (
    typeof payload.sub === 'string' &&
    payload.sub.length > 0 &&
    typeof payload.jti === 'string' &&
    payload.jti.length > 0 &&
    typeof payload.tokenVersion === 'number' &&
    typeof payload.exp === 'number' &&
    payload.exp > Date.now() / 1000
  );
}

export function hashResetToken(token: string): string {
  return createHash('sha256').update(token).digest('hex');
}
