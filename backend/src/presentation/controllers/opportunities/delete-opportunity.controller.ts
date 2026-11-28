import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireOpportunityOwner } from '../../helpers/require-opportunity-owner.js';

/**
 * Remove a oportunidade do mural preservando o histórico de candidaturas,
 * necessário para reputação e auditoria.
 */
export async function deleteOpportunityController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  const opportunity = await requireOpportunityOwner(request, reply);

  if (!opportunity) return null;

  const updated = await prisma.opportunity.update({
    where: { id: opportunity.id },
    data: { status: 'CLOSED' },
    select: { id: true, status: true, updatedAt: true },
  });

  return reply.send({
    success: true,
    data: updated,
    message: 'Oportunidade removida do mural.',
  });
}
