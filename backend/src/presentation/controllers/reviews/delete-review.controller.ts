import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { resolveAuthenticatedUser } from '../../helpers/authenticated-user.js';

export async function deleteReviewController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  const identity = await resolveAuthenticatedUser(request);

  if (!identity) {
    return reply.status(401).send({
      success: false,
      message: 'Usuário autenticado não encontrado.',
    });
  }

  const review = await prisma.review.findUnique({
    where: { id: request.params.id },
    select: { id: true, authorId: true },
  });

  if (!review) {
    return reply.status(404).send({
      success: false,
      message: 'Avaliação não encontrada.',
    });
  }

  if (review.authorId !== identity.user.id) {
    return reply.status(403).send({
      success: false,
      message: 'Você pode excluir apenas as suas avaliações.',
    });
  }

  await prisma.review.delete({ where: { id: review.id } });

  return reply.send({ success: true, message: 'Avaliação excluída.' });
}
