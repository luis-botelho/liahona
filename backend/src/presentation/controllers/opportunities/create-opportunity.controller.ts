import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { resolveAuthenticatedUser } from '../../helpers/authenticated-user.js';
import { canPublishType } from '../../../shared/opportunities/permissions.js';
import { normalizeTags } from '../../../shared/matching/match.js';
import { notifyMatchingWorkers } from '../../../shared/notifications/notify-matching-workers.js';

interface CreateOpportunityBody {
  title: string;
  description: string;
  type: 'JOB' | 'SERVICE';
  location?: string;
  category?: string;
  tags?: string[];
}

export async function createOpportunityController(
  request: FastifyRequest<{ Body: CreateOpportunityBody }>,
  reply: FastifyReply,
) {
  const identity = await resolveAuthenticatedUser(request);

  if (!identity) {
    return reply.status(401).send({
      success: false,
      message: 'Usuário autenticado não encontrado.',
    });
  }

  if (!canPublishType(identity.user.role, request.body.type)) {
    return reply.status(403).send({
      success: false,
      message:
        'Trabalhadores podem publicar apenas serviços que oferecem.',
    });
  }

  const { title, description, type, location, category, tags } = request.body;
  const normalizedTitle = title.trim();
  const normalizedDescription = description.trim();

  if (normalizedTitle.length < 3 || normalizedDescription.length < 10) {
    return reply.status(400).send({
      success: false,
      message: 'Título ou descrição inválidos.',
    });
  }

  const opportunity = await prisma.opportunity.create({
    data: {
      title: normalizedTitle,
      description: normalizedDescription,
      type,
      location: location?.trim() || null,
      category: category?.trim() || null,
      tags: normalizeTags(tags ?? []),
      source: 'LIA',
      authorId: identity.user.id,
    },
    include: {
      author: { select: { id: true, name: true } },
    },
  });

  reply.status(201).send({ success: true, data: opportunity });

  void notifyMatchingWorkers(opportunity).catch((error) => {
    request.log.error(error);
  });
}
