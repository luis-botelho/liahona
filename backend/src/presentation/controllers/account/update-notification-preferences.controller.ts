import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireAnyUser } from '../../helpers/require-role.js';

interface UpdatePreferencesBody {
  notifyByEmail?: boolean;
  notifyByWhatsapp?: boolean;
}

export async function updateNotificationPreferencesController(
  request: FastifyRequest<{ Body: UpdatePreferencesBody }>,
  reply: FastifyReply,
) {
  const user = await requireAnyUser(request, reply);

  if (!user) return null;

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      ...(typeof request.body?.notifyByEmail === 'boolean'
        ? { notifyByEmail: request.body.notifyByEmail }
        : {}),
      ...(typeof request.body?.notifyByWhatsapp === 'boolean'
        ? { notifyByWhatsapp: request.body.notifyByWhatsapp }
        : {}),
    },
    select: { notifyByEmail: true, notifyByWhatsapp: true },
  });

  return reply.send({ success: true, data: updated });
}
