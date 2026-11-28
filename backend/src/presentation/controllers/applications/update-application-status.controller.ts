import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';
import {
  canRecruiterSetStatus,
  canRecruiterTransition,
  isApplicationStatus,
  isTerminalStatus,
  type ApplicationStatus,
} from '../../../shared/applications/status.js';
import { notifyApplicationStatusChanged } from '../../../shared/notifications/notify-application.js';

interface UpdateApplicationStatusParams {
  id: string;
}

interface UpdateApplicationStatusBody {
  status?: string;
}

export async function updateApplicationStatusController(
  request: FastifyRequest<{
    Params: UpdateApplicationStatusParams;
    Body: UpdateApplicationStatusBody;
  }>,
  reply: FastifyReply,
) {
  const user = await requireUser(request, reply, 'RECRUITER');
  if (!user) return;

  const { status } = request.body ?? {};

  if (!status || !canRecruiterSetStatus(status)) {
    return reply.status(400).send({
      success: false,
      message: 'Status inválido para esta ação.',
    });
  }

  const application = await prisma.application.findUnique({
    where: { id: request.params.id },
    select: {
      id: true,
      status: true,
      workerId: true,
      opportunity: { select: { authorId: true, title: true } },
    },
  });

  if (!application) {
    return reply.status(404).send({
      success: false,
      message: 'Candidatura não encontrada.',
    });
  }

  if (application.opportunity.authorId !== user.id) {
    return reply.status(403).send({
      success: false,
      message: 'Você não pode alterar esta candidatura.',
    });
  }

  const nextStatus = status as ApplicationStatus;

  if (!isApplicationStatus(application.status) || isTerminalStatus(application.status)) {
    return reply.status(409).send({
      success: false,
      message: 'Esta candidatura já foi finalizada.',
    });
  }

  if (!canRecruiterTransition(application.status, nextStatus)) {
    return reply.status(409).send({
      success: false,
      message: 'Transição de status não permitida.',
    });
  }

  const updated = await prisma.application.update({
    where: { id: application.id },
    data: { status: nextStatus },
    select: { id: true, status: true, updatedAt: true },
  });

  void notifyApplicationStatusChanged({
    workerId: application.workerId,
    opportunityTitle: application.opportunity.title,
    status: nextStatus,
  }).catch((error) => {
    request.log.error(error);
  });

  return reply.send({ success: true, data: updated });
}