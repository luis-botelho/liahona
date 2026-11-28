import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireOpportunityOwner } from '../../helpers/require-opportunity-owner.js';
import { canPublishType } from '../../../shared/opportunities/permissions.js';
import { resolveAuthenticatedUser } from '../../helpers/authenticated-user.js';
import { normalizeTags } from '../../../shared/matching/match.js';

interface UpdateOpportunityBody {
  title?: string;
  description?: string;
  type?: 'JOB' | 'SERVICE';
  location?: string;
  category?: string;
  tags?: string[];
}

export async function updateOpportunityController(
  request: FastifyRequest<{
    Params: { id: string };
    Body: UpdateOpportunityBody;
  }>,
  reply: FastifyReply,
) {
  const opportunity = await requireOpportunityOwner(request, reply);

  if (!opportunity) return null;

  const identity = await resolveAuthenticatedUser(request);

  if (!identity) return null;

  const body = request.body ?? {};

  if (
    body.type &&
    !canPublishType(identity.user.role, body.type)
  ) {
    return reply.status(403).send({
      success: false,
      message: 'Trabalhadores podem publicar apenas serviços.',
    });
  }

  if (
    body.title !== undefined &&
    (body.title.trim().length < 3 || body.title.trim().length > 120)
  ) {
    return reply.status(400).send({
      success: false,
      message: 'Título deve ter entre 3 e 120 caracteres.',
    });
  }

  if (
    body.description !== undefined &&
    (body.description.trim().length < 10 || body.description.trim().length > 2000)
  ) {
    return reply.status(400).send({
      success: false,
      message: 'Descrição deve ter entre 10 e 2000 caracteres.',
    });
  }

  const updated = await prisma.opportunity.update({
    where: { id: opportunity.id },
    data: {
      ...(body.title !== undefined ? { title: body.title.trim() } : {}),
      ...(body.description !== undefined
        ? { description: body.description.trim() }
        : {}),
      ...(body.type !== undefined ? { type: body.type } : {}),
      ...(body.location !== undefined
        ? { location: body.location.trim() || null }
        : {}),
      ...(body.category !== undefined
        ? { category: body.category.trim() || null }
        : {}),
      ...(body.tags !== undefined ? { tags: normalizeTags(body.tags) } : {}),
    },
    include: { author: { select: { id: true, name: true } } },
  });

  return reply.send({ success: true, data: updated });
}
