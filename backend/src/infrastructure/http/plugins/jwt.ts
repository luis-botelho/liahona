import fp from 'fastify-plugin';
import jwt from '@fastify/jwt';

import {
  DEFAULT_SESSION_EXPIRES_IN,
  SESSION_AUDIENCE,
  SESSION_ISSUER,
} from '../../../shared/auth/session.js';

export default fp(async (app) => {
  const secret = process.env.JWT_SECRET;

  if (!secret || secret.length < 32) {
    throw new Error(
      'JWT_SECRET obrigatório com pelo menos 32 caracteres. Configure backend/.env.',
    );
  }

  if (process.env.NODE_ENV === 'production' && secret === 'change-me') {
    throw new Error('JWT_SECRET não pode usar o valor padrão em produção.');
  }

  await app.register(jwt, {
    secret,
    sign: {
      iss: SESSION_ISSUER,
      aud: SESSION_AUDIENCE,
      expiresIn: process.env.JWT_EXPIRES_IN || DEFAULT_SESSION_EXPIRES_IN,
    },
    verify: {
      allowedIss: SESSION_ISSUER,
      allowedAud: SESSION_AUDIENCE,
    },
  });
});
