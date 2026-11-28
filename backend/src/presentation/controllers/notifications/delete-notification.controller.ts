import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireAnyUser } from '../../helpers/require-role.js';

export async function deleteNotificationController(
  request: FastifyRequest<{ Params: { id: string } }>,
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

  await prisma.notification.delete({ where: { id: notification.id } });

  return reply.send({ success: true, message: 'Notificação excluída.' });
}
