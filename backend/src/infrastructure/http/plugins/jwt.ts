import fp from 'fastify-plugin';
import jwt from '@fastify/jwt';

import {
  DEFAULT_SESSION_EXPIRES_IN,
  isAllowedSessionExpiresIn,
  isWeakJwtSecret,
  SESSION_AUDIENCE,
  SESSION_ISSUER,
} from '../../../shared/auth/session.js';

export default fp(async (app) => {
  const secret = process.env.JWT_SECRET ?? '';

  if (isWeakJwtSecret(secret)) {
    throw new Error(
      'JWT_SECRET inválido: use um valor aleatório com pelo menos 32 caracteres ' +
        '(ex.: openssl rand -hex 32). Nunca use o placeholder do .env.example.',
    );
  }

  const expiresIn = process.env.JWT_EXPIRES_IN || DEFAULT_SESSION_EXPIRES_IN;

  if (!isAllowedSessionExpiresIn(expiresIn)) {
    throw new Error(
      `JWT_EXPIRES_IN inválido: ${expiresIn}. Use 15m, 1h ou 1d.`,
    );
  }

  await app.register(jwt, {
    secret,
    sign: {
      iss: SESSION_ISSUER,
      aud: SESSION_AUDIENCE,
      expiresIn,
    },
    verify: {
      allowedIss: SESSION_ISSUER,
      allowedAud: SESSION_AUDIENCE,
    },
  });
});
