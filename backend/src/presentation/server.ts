import { randomUUID } from 'node:crypto';
import Fastify, { LogController, type FastifyError } from 'fastify';
import cors from '@fastify/cors';
import rateLimit from '@fastify/rate-limit';

import { globalRateLimitOptions } from '../shared/security/rate-limit.js';

import { registerRoutes } from './routes/register.routes.js';
import { authRoutes } from './routes/auth.routes.js';
import jwtPlugin from '../infrastructure/http/plugins/jwt.js';
import { opportunitiesRoutes } from './routes/opportunities.routes.js';
import { profilesRoutes } from './routes/profiles.routes.js';
import { applicationsRoutes } from './routes/applications.routes.js';
import { resumeRoutes } from './routes/resume.routes.js';
import { learningRoutes } from './routes/learning.routes.js';
import { accountRoutes } from './routes/account.routes.js';
import { searchRoutes } from './routes/search.routes.js';
import { reviewsRoutes } from './routes/reviews.routes.js';
import { usersRoutes } from './routes/users.routes.js';
import { notificationsRoutes } from './routes/notifications.routes.js';
import { adminRoutes } from './routes/admin.routes.js';

const isProduction = process.env.NODE_ENV === 'production';
const allowedOrigins = (process.env.FRONTEND_URL ?? '')
  .split(',')
  .map((origin) => origin.trim())
  .filter(Boolean);

if (isProduction && allowedOrigins.length === 0) {
  throw new Error(
    'FRONTEND_URL é obrigatório em produção: defina as origens permitidas no CORS.',
  );
}

// Nunca reflita origens arbitrárias. Em desenvolvimento, apenas o frontend local.
const corsOrigin = allowedOrigins.length
  ? allowedOrigins
  : ['http://localhost:5173'];

export const app = Fastify({
  logger: true,
  bodyLimit: 64 * 1024,
  routerOptions: { maxParamLength: 100 },
  requestIdHeader: 'x-request-id',
  logController: new LogController({ requestIdLogLabel: 'requestId' }),
});

// Erros não tratados nunca devem devolver mensagens do Prisma/DB ao cliente.
app.setErrorHandler((error: FastifyError, request, reply) => {
  const statusCode =
    typeof error.statusCode === 'number' && error.statusCode < 500
      ? error.statusCode
      : 500;

  if (statusCode >= 500) {
    request.log.error(error);
    return reply.status(500).send({
      success: false,
      message: 'Erro interno do servidor.',
    });
  }

  request.log.warn({ err: error }, error.message);

  return reply.status(statusCode).send({
    success: false,
    message: error.message,
  });
});

// x-request-id é fornecido pelo cliente: aceite apenas valores seguros.
app.addHook('onRequest', async (request) => {
  if (!/^[A-Za-z0-9_-]{1,64}$/.test(request.id)) {
    request.id = randomUUID();
  }
});

// Headers conservadores para uma API JSON (equivalente helmet, sem dependência).
app.addHook('onSend', async (_request, reply, payload) => {
  reply.header('X-Content-Type-Options', 'nosniff');
  reply.header('X-Frame-Options', 'DENY');
  reply.header('Referrer-Policy', 'no-referrer');
  reply.header('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  reply.header(
    'Content-Security-Policy',
    "default-src 'none'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'",
  );

  if (isProduction) {
    reply.header(
      'Strict-Transport-Security',
      'max-age=31536000; includeSubDomains',
    );
  }

  return payload;
});

await app.register(rateLimit, globalRateLimitOptions);

await app.register(cors, {
  origin: corsOrigin,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
});

app.get('/health', async () => ({
  status: 'ok',
  uptimeSeconds: Math.round(process.uptime()),
  timestamp: new Date().toISOString(),
  version: process.env.APP_VERSION ?? 'dev',
}));

await app.register(jwtPlugin);
app.register(registerRoutes);
await app.register(authRoutes);
await app.register(opportunitiesRoutes);
await app.register(profilesRoutes);
await app.register(applicationsRoutes);
await app.register(resumeRoutes);
await app.register(learningRoutes);
await app.register(accountRoutes);
await app.register(searchRoutes);
await app.register(reviewsRoutes);
await app.register(usersRoutes);
await app.register(notificationsRoutes);
await app.register(adminRoutes);
