import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireAnyUser } from '../../helpers/require-role.js';

export async function unreadCountController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const user = await requireAnyUser(request, reply);

  if (!user) return null;

  const count = await prisma.notification.count({
    where: { userId: user.id, readAt: null },
  });

  return reply.send({ success: true, data: { count } });
}
