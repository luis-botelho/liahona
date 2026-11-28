import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';

interface Params {
  id: string;
}

interface Body {
  role?: string;
}

const ROLES = ['WORKER', 'RECRUITER', 'ADMIN'] as const;

export async function updateAdminUserRoleController(
  request: FastifyRequest<{ Params: Params; Body: Body }>,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  const role = ROLES.find((item) => item === request.body?.role);

  if (!role) {
    return reply.status(400).send({
      success: false,
      message: 'Papel inválido. Use WORKER, RECRUITER ou ADMIN.',
    });
  }

  if (request.params.id === admin.id) {
    return reply.status(400).send({
      success: false,
      message: 'Você não pode alterar o seu próprio papel.',
    });
  }

  const user = await prisma.user.findUnique({
    where: { id: request.params.id },
    select: { id: true, role: true, tokenVersion: true },
  });

  if (!user) {
    return reply.status(404).send({
      success: false,
      message: 'Usuário não encontrado.',
    });
  }

  if (user.role === 'ADMIN' && role !== 'ADMIN') {
    const adminCount = await prisma.user.count({ where: { role: 'ADMIN' } });

    if (adminCount <= 1) {
      return reply.status(409).send({
        success: false,
        message: 'A plataforma precisa manter ao menos um administrador.',
      });
    }
  }

  const updated = await prisma.user.update({
    where: { id: user.id },
    data: {
      role,
      // Revoga sessões anteriores para que o novo papel passe a valer imediatamente.
      tokenVersion: { increment: 1 },
    },
    select: { id: true, name: true, email: true, role: true },
  });

  request.log.info(
    { adminId: admin.id, targetUserId: updated.id, from: user.role, to: role },
    '[admin] papel alterado',
  );

  return reply.send({ success: true, data: updated });
}
