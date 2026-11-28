import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { resolveAuthenticatedUser } from '../../helpers/authenticated-user.js';

export async function listMyOpportunitiesController(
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

  const opportunities = await prisma.opportunity.findMany({
    where: { authorId: identity.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      author: { select: { id: true, name: true } },
      _count: { select: { applications: true } },
    },
  });

  return reply.send({ success: true, data: opportunities });
}
