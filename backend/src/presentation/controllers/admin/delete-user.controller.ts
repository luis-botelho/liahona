import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';

export async function deleteAdminUserController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  if (request.params.id === admin.id) {
    return reply.status(400).send({
      success: false,
      message: 'Você não pode excluir a sua própria conta.',
    });
  }

  const user = await prisma.user.findUnique({
    where: { id: request.params.id },
    select: { id: true, role: true },
  });

  if (!user) {
    return reply.status(404).send({
      success: false,
      message: 'Usuário não encontrado.',
    });
  }

  if (user.role === 'ADMIN') {
    const adminCount = await prisma.user.count({ where: { role: 'ADMIN' } });

    if (adminCount <= 1) {
      return reply.status(409).send({
        success: false,
        message: 'A plataforma precisa manter ao menos um administrador.',
      });
    }
  }

  await prisma.user.delete({ where: { id: user.id } });

  request.log.info(
    { adminId: admin.id, targetUserId: user.id, role: user.role },
    '[admin] usuário excluído',
  );

  return reply.send({ success: true, message: 'Usuário excluído.' });
}
