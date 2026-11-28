import Fastify from 'fastify';
import cors from '@fastify/cors';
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

const corsOrigin = process.env.FRONTEND_URL
  ? process.env.FRONTEND_URL.split(',').map((origin) => origin.trim()).filter(Boolean)
  : true;

export const app = Fastify({
  logger: true,
  requestIdHeader: 'x-request-id',
  requestIdLogLabel: 'requestId',
});

// Em desenvolvimento, sem FRONTEND_URL definida, o CORS reflete qualquer origem.
// Em produção, defina FRONTEND_URL com a (ou as, separadas por vírgula) origem permitida.
await app.register(cors, {
  origin: corsOrigin,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'], // Garante que os métodos principais estão liberados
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
