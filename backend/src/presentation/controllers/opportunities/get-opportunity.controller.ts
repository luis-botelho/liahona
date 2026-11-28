import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { getOptionalUser } from '../../helpers/get-optional-user.js';

export async function getOpportunityController(
  request: FastifyRequest<{ Params: { id: string } }>,
  reply: FastifyReply,
) {
  const opportunity = await prisma.opportunity.findUnique({
    where: { id: request.params.id },
    include: {
      author: {
        select: { id: true, name: true },
      },
    },
  });

  if (!opportunity) {
    return reply.status(404).send({
      success: false,
      message: 'Oportunidade não encontrada.',
    });
  }

  const user = await getOptionalUser(request);

  let hasApplied = false;

  if (user?.role === 'WORKER') {
    const application = await prisma.application.findUnique({
      where: {
        opportunityId_workerId: {
          opportunityId: opportunity.id,
          workerId: user.id,
        },
      },
      select: { id: true },
    });

    hasApplied = Boolean(application);
  }

  let authorWhatsapp: string | null = null;

  // Contato comercial exposto apenas para oportunidades do LIA e somente com
  // consentimento explícito do recrutador (whatsappOptIn).
  if (opportunity.source === 'LIA') {
    const recruiterProfile = await prisma.recruiterProfile.findUnique({
      where: { userId: opportunity.authorId },
      select: { whatsapp: true, whatsappOptIn: true },
    });

    authorWhatsapp = recruiterProfile?.whatsappOptIn
      ? (recruiterProfile.whatsapp ?? null)
      : null;
  }

  return reply.send({
    success: true,
    data: {
      ...opportunity,
      tags: opportunity.tags ?? [],
      hasApplied,
      authorWhatsapp,
    },
  });
}
