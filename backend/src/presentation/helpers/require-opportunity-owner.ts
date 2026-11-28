import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../infrastructure/database/prisma.js';
import { resolveAuthenticatedUser } from './authenticated-user.js';

export async function requireOpportunityOwner(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  const identity = await resolveAuthenticatedUser(request);

  if (!identity) {
    reply.status(401).send({
      success: false,
      message: 'Usuário autenticado não encontrado.',
    });
    return null;
  }

  const opportunity = await prisma.opportunity.findUnique({
    where: { id: request.params.id },
    select: { id: true, authorId: true, status: true },
  });

  if (!opportunity) {
    reply.status(404).send({
      success: false,
      message: 'Oportunidade não encontrada.',
    });
    return null;
  }

  if (opportunity.authorId !== identity.user.id) {
    reply.status(403).send({
      success: false,
      message: 'Você não pode alterar esta oportunidade.',
    });
    return null;
  }

  return opportunity;
}
