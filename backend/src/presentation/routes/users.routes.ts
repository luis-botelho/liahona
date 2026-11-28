import type { FastifyInstance } from 'fastify';

import { getPublicUserController } from '../controllers/users/get-public-user.controller.js';

export async function usersRoutes(app: FastifyInstance) {
  app.get('/users/:id', getPublicUserController);
}
