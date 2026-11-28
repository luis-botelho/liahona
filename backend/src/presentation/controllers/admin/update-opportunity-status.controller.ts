import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';

interface Params {
  id: string;
}

interface Body {
  status?: string;
}

export async function updateAdminOpportunityStatusController(
  request: FastifyRequest<{ Params: Params; Body: Body }>,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  if (
    request.body?.status !== 'ACTIVE' &&
    request.body?.status !== 'CLOSED'
  ) {
    return reply.status(400).send({
      success: false,
      message: 'Status inválido. Use ACTIVE ou CLOSED.',
    });
  }

  const opportunity = await prisma.opportunity.findUnique({
    where: { id: request.params.id },
    select: { id: true, status: true },
  });

  if (!opportunity) {
    return reply.status(404).send({
      success: false,
      message: 'Oportunidade não encontrada.',
    });
  }

  const updated = await prisma.opportunity.update({
    where: { id: opportunity.id },
    data: { status: request.body.status },
    select: { id: true, status: true, updatedAt: true },
  });

  request.log.info(
    {
      adminId: admin.id,
      targetOpportunityId: updated.id,
      from: opportunity.status,
      to: updated.status,
    },
    '[admin] status da oportunidade alterado',
  );

  return reply.send({ success: true, data: updated });
}
