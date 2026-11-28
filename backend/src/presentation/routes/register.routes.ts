import { FastifyInstance } from 'fastify';
import { RegisterController } from '../controllers/register.controller.js';
import { RegisterUserUseCase } from '../../application/use-cases/register-user.use-case.js';
import { authRateLimitKey } from '../../shared/security/rate-limit.js';

const registerUserUseCase = new RegisterUserUseCase();

const controller = new RegisterController(registerUserUseCase);

const registerSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['name', 'email', 'password', 'role'],
    properties: {
      name: { type: 'string', minLength: 2, maxLength: 120 },
      email: {
        type: 'string',
        pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
        maxLength: 254,
      },
      password: {
        type: 'string',
        pattern: '^(?=.*[A-Za-z])(?=.*\\d).{8,72}$',
      },
      role: { type: 'string', enum: ['WORKER', 'RECRUITER'] },
    },
  },
} as const;

export async function registerRoutes(app: FastifyInstance) {
  app.post(
    '/register',
    {
      schema: registerSchema,
      config: {
        rateLimit: {
          max: 5,
          timeWindow: '15 minutes',
          keyGenerator: authRateLimitKey,
        },
      },
    },
    controller.handle.bind(controller),
  );
}
