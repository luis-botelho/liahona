import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';

interface ListOpportunitiesQuery {
  page?: string;
  pageSize?: string;
  q?: string;
  status?: string;
}

export async function listAdminOpportunitiesController(
  request: FastifyRequest<{ Querystring: ListOpportunitiesQuery }>,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  const page = Math.max(1, Number(request.query.page) || 1);
  const requested = Number(request.query.pageSize) || 20;
  const pageSize = Math.min(50, Math.max(1, requested));
  const q = request.query.q?.trim() ?? '';
  const status: 'ACTIVE' | 'CLOSED' | undefined =
    request.query.status === 'ACTIVE' || request.query.status === 'CLOSED'
      ? request.query.status
      : undefined;

  const where = {
    ...(status ? { status } : {}),
    ...(q
      ? {
          OR: [
            { title: { contains: q, mode: 'insensitive' as const } },
            { description: { contains: q, mode: 'insensitive' as const } },
          ],
        }
      : {}),
  };

  const [opportunities, total] = await Promise.all([
    prisma.opportunity.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        title: true,
        type: true,
        status: true,
        category: true,
        createdAt: true,
        author: { select: { id: true, name: true } },
        _count: { select: { applications: true } },
      },
    }),
    prisma.opportunity.count({ where }),
  ]);

  return reply.send({
    success: true,
    data: opportunities,
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}
