import type { FastifyReply, FastifyRequest } from 'fastify';

import { requireAnyUser } from '../../helpers/require-role.js';

export async function getNotificationPreferencesController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const user = await requireAnyUser(request, reply);

  if (!user) return null;

  return reply.send({
    success: true,
    data: {
      notifyByEmail: user.notifyByEmail,
      notifyByWhatsapp: user.notifyByWhatsapp,
    },
  });
}
