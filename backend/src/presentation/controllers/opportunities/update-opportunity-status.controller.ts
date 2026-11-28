import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireOpportunityOwner } from '../../helpers/require-opportunity-owner.js';

interface UpdateStatusBody {
  status?: string;
}

export async function updateOpportunityStatusController(
  request: FastifyRequest<{
    Params: { id: string };
    Body: UpdateStatusBody;
  }>,
  reply: FastifyReply,
) {
  const opportunity = await requireOpportunityOwner(request, reply);

  if (!opportunity) return null;

  if (request.body?.status !== 'ACTIVE' && request.body?.status !== 'CLOSED') {
    return reply.status(400).send({
      success: false,
      message: 'Status inválido. Use ACTIVE ou CLOSED.',
    });
  }

  const updated = await prisma.opportunity.update({
    where: { id: opportunity.id },
    data: { status: request.body.status },
    select: { id: true, status: true, updatedAt: true },
  });

  return reply.send({ success: true, data: updated });
}
