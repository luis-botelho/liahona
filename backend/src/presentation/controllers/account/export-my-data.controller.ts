import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireAnyUser } from '../../helpers/require-role.js';

export async function exportMyDataController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const user = await requireAnyUser(request, reply);
  if (!user) return;

  const [workerProfile, recruiterProfile] = await Promise.all([
    prisma.workerProfile.findUnique({ where: { userId: user.id } }),
    prisma.recruiterProfile.findUnique({ where: { userId: user.id } }),
  ]);

  let opportunities: unknown[] = [];
  let applications: unknown[] = [];
  let enrollments: unknown[] = [];
  let certificates: unknown[] = [];

  const [reviewsWritten, reviewsReceived, notifications] = await Promise.all([
    prisma.review.findMany({
      where: { authorId: user.id },
      include: { opportunity: { select: { id: true, title: true } } },
    }),
    prisma.review.findMany({
      where: { targetId: user.id },
      include: { opportunity: { select: { id: true, title: true } } },
    }),
    prisma.notification.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
    }),
  ]);

  if (user.role === 'WORKER') {
    [applications, enrollments, certificates] = await Promise.all([
      prisma.application.findMany({
        where: { workerId: user.id },
        include: {
          opportunity: {
            select: {
              id: true,
              title: true,
              type: true,
              status: true,
              category: true,
              location: true,
              createdAt: true,
            },
          },
        },
      }),
      prisma.courseEnrollment.findMany({
        where: { workerId: user.id },
        include: {
          course: {
            select: { id: true, title: true, provider: true, source: true },
          },
        },
      }),
      prisma.certificate.findMany({
        where: { workerId: user.id },
        include: {
          course: { select: { id: true, title: true, provider: true } },
        },
      }),
    ]);
  } else {
    [opportunities, applications] = await Promise.all([
      prisma.opportunity.findMany({ where: { authorId: user.id } }),
      prisma.application.findMany({
        where: { opportunity: { authorId: user.id } },
        // A exportação é do titular, mas candidaturas de recrutador e
        // avaliações recebidas trazem identificadores opacos e comentários
        // escritos por outras pessoas. Nunca incluir nome/e-mail do worker.
        include: {
          opportunity: { select: { id: true, title: true } },
        },
      }),
    ]);
  }

  return reply.send({
    success: true,
    data: {
      exportedAt: new Date().toISOString(),
      user: {
        id: user.id,
        name: user.name,
        avatarUrl: user.avatarUrl,
        email: user.email,
        role: user.role,
        notifyByEmail: user.notifyByEmail,
        notifyByWhatsapp: user.notifyByWhatsapp,
        createdAt: user.createdAt,
        updatedAt: user.updatedAt,
      },
      workerProfile,
      recruiterProfile,
      opportunities,
      applications,
      enrollments,
      certificates,
      reviewsWritten,
      reviewsReceived,
      notifications,
    },
  });
}