import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireAnyUser } from '../../helpers/require-role.js';

export async function listNotificationsController(
  request: FastifyRequest<{ Querystring: { page?: string; pageSize?: string } }>,
  reply: FastifyReply,
) {
  const user = await requireAnyUser(request, reply);

  if (!user) return null;

  const page = Math.max(1, Number(request.query.page) || 1);
  const requested = Number(request.query.pageSize) || 20;
  const pageSize = Math.min(50, Math.max(1, requested));

  const where = { userId: user.id };

  const [items, total, unread] = await Promise.all([
    prisma.notification.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
    }),
    prisma.notification.count({ where }),
    prisma.notification.count({ where: { ...where, readAt: null } }),
  ]);

  return reply.send({
    success: true,
    data: items,
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
      unread,
    },
  });
}
