import { describe, expect, it } from 'vitest';

import {
  hashResetToken,
  isAllowedSessionExpiresIn,
  isPasswordStrong,
  isSessionShapeValid,
  isWeakJwtSecret,
  normalizeEmail,
  type SessionPayload,
} from './session.js';

const validPayload: SessionPayload = {
  sub: 'user-1',
  email: 'worker@example.com',
  role: 'WORKER',
  jti: 'token-1',
  tokenVersion: 0,
  iat: Math.floor(Date.now() / 1000),
  exp: Math.floor(Date.now() / 1000) + 3600,
};

describe('normalizeEmail', () => {
  it('remove espaços e normaliza caixa', () => {
    expect(normalizeEmail('  Worker@Example.COM ')).toBe('worker@example.com');
  });
});

describe('isPasswordStrong', () => {
  it('aceita senha com letra, número e 8 caracteres', () => {
    expect(isPasswordStrong('lia12345')).toBe(true);
  });

  it('rejeita senha curta, sem letra ou sem número', () => {
    expect(isPasswordStrong('lia1234')).toBe(false);
    expect(isPasswordStrong('abcdefgh')).toBe(false);
    expect(isPasswordStrong('12345678')).toBe(false);
  });

  it('rejeita senha maior que 72 caracteres', () => {
    expect(isPasswordStrong(`lia1234${'a'.repeat(70)}`)).toBe(false);
  });
});

describe('isSessionShapeValid', () => {
  it('aceita payload completo e não expirado', () => {
    expect(isSessionShapeValid(validPayload)).toBe(true);
  });

  it('rejeita payload sem jti, sem version ou expirado', () => {
    expect(isSessionShapeValid({ ...validPayload, jti: '' })).toBe(false);
    expect(isSessionShapeValid({ ...validPayload, tokenVersion: undefined })).toBe(false);
    expect(isSessionShapeValid({ ...validPayload, exp: Date.now() / 1000 - 10 })).toBe(false);
  });
});

describe('hashResetToken', () => {
  it('gera hash determinístico de 64 caracteres', () => {
    const hash = hashResetToken('token-opaco');
    expect(hash).toHaveLength(64);
    expect(hash).toBe(hashResetToken('token-opaco'));
    expect(hash).not.toBe(hashResetToken('outro-token'));
  });
});

describe('isWeakJwtSecret', () => {
  it('rejeita segredos curtos, publicados e repetidos', () => {
    expect(isWeakJwtSecret(undefined)).toBe(true);
    expect(isWeakJwtSecret('curto')).toBe(true);
    expect(isWeakJwtSecret('change-me')).toBe(true);
    expect(
      isWeakJwtSecret('troque-por-uma-chave-aleatoria-de-32-caracteres'),
    ).toBe(true);
    expect(isWeakJwtSecret('a'.repeat(40))).toBe(true);
  });

  it('aceita segredo aleatório longo', () => {
    expect(isWeakJwtSecret('a8f3c20e9b7d4a6f1c0e5b9d2a7f4c6e')).toBe(false);
  });
});

describe('isAllowedSessionExpiresIn', () => {
  it('aceita apenas durações explícitas', () => {
    expect(isAllowedSessionExpiresIn(undefined)).toBe(true);
    expect(isAllowedSessionExpiresIn('15m')).toBe(true);
    expect(isAllowedSessionExpiresIn('1h')).toBe(true);
    expect(isAllowedSessionExpiresIn('1d')).toBe(true);
    expect(isAllowedSessionExpiresIn('999y')).toBe(false);
  });
});
