import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireAnyUser } from '../../helpers/require-role.js';
import { isValidAvatarUrl } from '../../../shared/profiles/avatar.js';

interface Body {
  avatarUrl?: string | null;
}

export async function updateAvatarController(
  request: FastifyRequest<{ Body: Body }>,
  reply: FastifyReply,
) {
  const user = await requireAnyUser(request, reply);

  if (!user) return null;

  const value = request.body?.avatarUrl;

  if (
    value !== null &&
    (typeof value !== 'string' || !isValidAvatarUrl(value))
  ) {
    return reply.status(400).send({
      success: false,
      message: 'Informe uma URL http(s) válida ou null para remover a foto.',
    });
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: { avatarUrl: value?.trim() || null },
    select: { avatarUrl: true },
  });

  return reply.send({ success: true, data: updated });
}
