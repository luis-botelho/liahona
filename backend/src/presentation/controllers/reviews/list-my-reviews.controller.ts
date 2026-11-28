import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { resolveAuthenticatedUser } from '../../helpers/authenticated-user.js';
import { calculateAverageRating } from '../../../shared/reviews/rating.js';

export async function listMyReviewsController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const identity = await resolveAuthenticatedUser(request);

  if (!identity) {
    return reply.status(401).send({
      success: false,
      message: 'Usuário autenticado não encontrado.',
    });
  }

  const reviews = await prisma.review.findMany({
    where: { targetId: identity.user.id },
    orderBy: { createdAt: 'desc' },
    include: {
      author: { select: { id: true, name: true } },
      opportunity: { select: { id: true, title: true } },
    },
  });

  return reply.send({
    success: true,
    data: reviews,
    summary: {
      count: reviews.length,
      average: calculateAverageRating(reviews.map((review) => review.rating)),
    },
  });
}
