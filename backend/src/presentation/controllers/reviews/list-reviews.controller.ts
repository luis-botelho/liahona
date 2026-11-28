import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { calculateAverageRating } from '../../../shared/reviews/rating.js';

interface ListReviewsQuery {
  userId: string;
}

export async function listReviewsController(
  request: FastifyRequest<{ Querystring: ListReviewsQuery }>,
  reply: FastifyReply,
) {
  const { userId } = request.query;

  const reviews = await prisma.review.findMany({
    where: { targetId: userId },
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
