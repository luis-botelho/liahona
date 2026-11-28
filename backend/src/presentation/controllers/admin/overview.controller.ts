import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';

export async function adminOverviewController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  const [users, opportunities, activeOpportunities, applications, reviews] =
    await Promise.all([
      prisma.user.count(),
      prisma.opportunity.count(),
      prisma.opportunity.count({ where: { status: 'ACTIVE' } }),
      prisma.application.count(),
      prisma.review.count(),
    ]);

  return reply.send({
    success: true,
    data: { users, opportunities, activeOpportunities, applications, reviews },
  });
}
