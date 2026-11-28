import { describe, expect, it } from 'vitest';

import { authRateLimitKey } from './rate-limit.js';

describe('authRateLimitKey', () => {
  it('inclui IP e hash estável do e-mail normalizado', () => {
    const first = authRateLimitKey({
      ip: '127.0.0.1',
      body: { email: '  Worker@Example.COM ' },
    });
    const second = authRateLimitKey({
      ip: '127.0.0.1',
      body: { email: 'worker@example.com' },
    });

    expect(first).toBe(second);
    expect(first).toMatch(/^127\.0\.0\.1:[a-f0-9]{16}$/);
    expect(first).not.toContain('worker@example.com');
  });

  it('separa origens e e-mails diferentes', () => {
    const base = authRateLimitKey({ ip: '10.0.0.1', body: { email: 'a@b.com' } });

    expect(authRateLimitKey({ ip: '10.0.0.2', body: { email: 'a@b.com' } })).not.toBe(base);
    expect(authRateLimitKey({ ip: '10.0.0.1', body: { email: 'c@d.com' } })).not.toBe(base);
  });

  it('lida com corpo ausente ou inválido', () => {
    expect(authRateLimitKey({ ip: '10.0.0.1' })).toBe('10.0.0.1:anonymous');
    expect(authRateLimitKey({ ip: '', body: { email: 42 } })).toBe('unknown:anonymous');
  });
});
