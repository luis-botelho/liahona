import type { FastifyReply, FastifyRequest } from 'fastify';

import { resolveAuthenticatedUser } from '../../helpers/authenticated-user.js';

export async function meController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const identity = await resolveAuthenticatedUser(request);

  if (!identity) {
    return reply.status(401).send({
      success: false,
      message: 'Usuário autenticado não encontrado.',
    });
  }

  const { id, name, avatarUrl, email, role, createdAt, updatedAt } =
    identity.user;

  return reply.send({
    success: true,
    data: { id, name, avatarUrl, email, role, createdAt, updatedAt },
  });
}
