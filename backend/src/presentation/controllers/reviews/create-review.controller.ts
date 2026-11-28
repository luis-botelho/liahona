import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { resolveAuthenticatedUser } from '../../helpers/authenticated-user.js';
import { isValidRating } from '../../../shared/reviews/rating.js';
import { notifyReviewReceived } from '../../../shared/notifications/notify-review-received.js';

interface CreateReviewBody {
  targetId: string;
  opportunityId: string;
  rating: number;
  comment: string;
}

export async function createReviewController(
  request: FastifyRequest<{ Body: CreateReviewBody }>,
  reply: FastifyReply,
) {
  const identity = await resolveAuthenticatedUser(request);

  if (!identity) {
    return reply.status(401).send({
      success: false,
      message: 'Usuário autenticado não encontrado.',
    });
  }

  const { targetId, opportunityId, rating, comment } = request.body;
  const normalizedComment = comment?.trim() ?? '';

  if (
    !isValidRating(rating) ||
    normalizedComment.length < 3 ||
    normalizedComment.length > 1000
  ) {
    return reply.status(400).send({
      success: false,
      message: 'Informe nota de 1 a 5 e comentário de 3 a 1000 caracteres.',
    });
  }

  if (targetId === identity.user.id) {
    return reply.status(400).send({
      success: false,
      message: 'Não é possível avaliar a si mesmo.',
    });
  }

  const opportunity = await prisma.opportunity.findUnique({
    where: { id: opportunityId },
    select: { id: true, authorId: true },
  });

  if (!opportunity) {
    return reply.status(404).send({
      success: false,
      message: 'Oportunidade não encontrada.',
    });
  }

  let connection;

  if (identity.user.role === 'WORKER') {
    if (targetId !== opportunity.authorId) {
      return reply.status(400).send({
        success: false,
        message: 'A avaliação deve ser destinada ao autor da oportunidade.',
      });
    }

    connection = await prisma.application.findUnique({
      where: {
        opportunityId_workerId: {
          opportunityId,
          workerId: identity.user.id,
        },
      },
      select: { status: true },
    });
  } else if (identity.user.role === 'RECRUITER' && opportunity.authorId === identity.user.id) {
    connection = await prisma.application.findFirst({
      where: {
        opportunityId,
        workerId: targetId,
        status: 'APPROVED',
      },
      select: { status: true },
    });
  } else {
    return reply.status(403).send({
      success: false,
      message: 'Você não participou desta conexão.',
    });
  }

  if (connection?.status !== 'APPROVED') {
    return reply.status(403).send({
      success: false,
      message: 'Só é possível avaliar após a conexão ser aprovada.',
    });
  }

  const target = await prisma.user.findUnique({
    where: { id: targetId },
    select: { id: true },
  });

  if (!target) {
    return reply.status(404).send({
      success: false,
      message: 'Usuário avaliado não encontrado.',
    });
  }

  try {
    const review = await prisma.review.create({
      data: {
        rating,
        comment: normalizedComment,
        authorId: identity.user.id,
        targetId,
        opportunityId,
      },
      include: {
        author: { select: { id: true, name: true } },
        target: { select: { id: true, name: true } },
        opportunity: { select: { id: true, title: true } },
      },
    });

    reply.status(201).send({ success: true, data: review });

    void notifyReviewReceived(review).catch((error) => {
      request.log.error(error);
    });
  } catch (error) {
    const code = (error as { code?: string }).code;

    if (code === 'P2002') {
      return reply.status(409).send({
        success: false,
        message: 'Você já avaliou esta conexão.',
      });
    }

    throw error;
  }
}
