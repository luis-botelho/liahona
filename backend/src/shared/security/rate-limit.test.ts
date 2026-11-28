import Fastify from 'fastify';
import rateLimit from '@fastify/rate-limit';
import { describe, expect, it } from 'vitest';

import {
  authRateLimit,
  authRateLimitKey,
  globalRateLimitOptions,
} from './rate-limit.js';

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

describe('rate limit de autenticação no ciclo do Fastify', () => {
  it('separa e-mails diferentes no mesmo IP e bloqueia apenas o sexto pedido do mesmo e-mail', async () => {
    const app = Fastify({ logger: false });

    await app.register(rateLimit, globalRateLimitOptions);
    app.post(
      '/login',
      {
        schema: {
          body: {
            type: 'object',
            additionalProperties: false,
            required: ['email', 'password'],
            properties: {
              email: { type: 'string' },
              password: { type: 'string' },
            },
          },
        },
        config: { rateLimit: authRateLimit },
      },
      async () => ({ success: true }),
    );

    const send = (email: string) =>
      app.inject({
        method: 'POST',
        url: '/login',
        payload: { email, password: 'senha-teste' },
      });

    try {
      // Cinco e-mails distintos compartilham o IP e não devem ser bloqueados.
      for (const email of ['a@exemplo.com', 'b@exemplo.com', 'c@exemplo.com', 'd@exemplo.com', 'e@exemplo.com']) {
        const response = await send(email);
        expect(response.statusCode, email).toBe(200);
      }

      // Um sexto e-mail ainda tem seu próprio limite.
      expect((await send('f@exemplo.com')).statusCode).toBe(200);

      // O sexto pedido do primeiro e-mail atinge o limite do par IP + e-mail.
      let blocked;
      for (let attempt = 2; attempt <= 6; attempt += 1) {
        blocked = await send('a@exemplo.com');
        if (attempt < 6) expect(blocked.statusCode).toBe(200);
      }
      expect(blocked?.statusCode).toBe(429);
      expect(blocked?.headers['x-ratelimit-limit']).toBe('5');
    } finally {
      await app.close();
    }
  });
});
