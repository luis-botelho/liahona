import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';

export async function deleteAdminOpportunityController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  const opportunity = await prisma.opportunity.findUnique({
    where: { id: request.params.id },
    select: { id: true },
  });

  if (!opportunity) {
    return reply.status(404).send({
      success: false,
      message: 'Oportunidade não encontrada.',
    });
  }

  await prisma.opportunity.delete({ where: { id: opportunity.id } });

  request.log.info(
    { adminId: admin.id, targetOpportunityId: opportunity.id },
    '[admin] oportunidade excluída',
  );

  return reply.send({ success: true, message: 'Oportunidade excluída.' });
}
