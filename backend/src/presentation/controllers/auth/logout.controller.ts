import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { resolveAuthenticatedUser } from '../../helpers/authenticated-user.js';

export async function logoutController(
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

  await prisma.revokedToken.upsert({
    where: { jti: identity.payload.jti },
    update: {},
    create: {
      jti: identity.payload.jti,
      userId: identity.user.id,
      expiresAt: new Date(identity.payload.exp * 1000),
    },
  });

  return reply.send({
    success: true,
    message: 'Sessão encerrada.',
  });
}
