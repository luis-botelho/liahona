import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireAnyUser } from '../../helpers/require-role.js';

interface Params {
  id: string;
}

export async function markNotificationReadController(
  request: FastifyRequest<{ Params: Params }>,
  reply: FastifyReply,
) {
  const user = await requireAnyUser(request, reply);

  if (!user) return null;

  const notification = await prisma.notification.findUnique({
    where: { id: request.params.id },
    select: { id: true, userId: true },
  });

  if (!notification || notification.userId !== user.id) {
    return reply.status(404).send({
      success: false,
      message: 'Notificação não encontrada.',
    });
  }

  const updated = await prisma.notification.update({
    where: { id: notification.id },
    data: { readAt: new Date() },
    select: { id: true, readAt: true },
  });

  return reply.send({ success: true, data: updated });
}
