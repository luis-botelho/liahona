import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';

export async function getPublicUserController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  const user = await prisma.user.findUnique({
    where: { id: request.params.id },
    select: {
      id: true,
      name: true,
      role: true,
      createdAt: true,
      workerProfile: {
        select: { professionalTitle: true, city: true, skills: true },
      },
      recruiterProfile: {
        select: { organizationName: true, city: true },
      },
    },
  });

  if (!user) {
    return reply.status(404).send({
      success: false,
      message: 'Usuário não encontrado.',
    });
  }

  return reply.send({ success: true, data: user });
}
