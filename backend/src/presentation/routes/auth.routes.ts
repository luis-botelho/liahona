import type { FastifyInstance } from 'fastify';

import { loginController } from '../controllers/auth/login.controller.js';
import { meController } from '../controllers/auth/me.controller.js';
import { logoutController } from '../controllers/auth/logout.controller.js';
import { forgotPasswordController } from '../controllers/auth/forgot-password.controller.js';
import { resetPasswordController } from '../controllers/auth/reset-password.controller.js';
import { authRateLimitKey } from '../../shared/security/rate-limit.js';

const authRateLimit = {
  max: 5,
  timeWindow: '15 minutes',
  keyGenerator: authRateLimitKey,
} as const;

const loginSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['email', 'password'],
    properties: {
      email: {
        type: 'string',
        pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
        maxLength: 254,
      },
      password: { type: 'string', minLength: 1, maxLength: 72 },
    },
  },
} as const;

const forgotPasswordSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['email'],
    properties: {
      email: {
        type: 'string',
        pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
        maxLength: 254,
      },
    },
  },
} as const;

const resetPasswordSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['token', 'password'],
    properties: {
      token: { type: 'string', pattern: '^[a-f0-9]{64}$' },
      password: { type: 'string', minLength: 8, maxLength: 72 },
    },
  },
} as const;

export async function authRoutes(app: FastifyInstance) {
  app.post(
    '/login',
    { schema: loginSchema, config: { rateLimit: authRateLimit } },
    loginController,
  );
  app.post(
    '/auth/forgot-password',
    { schema: forgotPasswordSchema, config: { rateLimit: authRateLimit } },
    forgotPasswordController,
  );
  app.post(
    '/auth/reset-password',
    { schema: resetPasswordSchema, config: { rateLimit: authRateLimit } },
    resetPasswordController,
  );
  app.get('/auth/me', meController);
  app.post('/auth/logout', logoutController);
}
