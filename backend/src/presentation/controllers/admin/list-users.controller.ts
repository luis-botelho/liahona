import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';

interface ListUsersQuery {
  page?: string;
  pageSize?: string;
  q?: string;
  role?: string;
}

const ROLES = ['WORKER', 'RECRUITER', 'ADMIN'] as const;

export async function listAdminUsersController(
  request: FastifyRequest<{ Querystring: ListUsersQuery }>,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  const page = Math.max(1, Number(request.query.page) || 1);
  const requested = Number(request.query.pageSize) || 20;
  const pageSize = Math.min(50, Math.max(1, requested));
  const q = request.query.q?.trim() ?? '';
  const role = ROLES.find((item) => item === request.query.role);

  const where = {
    ...(role ? { role } : {}),
    ...(q
      ? {
          OR: [
            { name: { contains: q, mode: 'insensitive' as const } },
            { email: { contains: q, mode: 'insensitive' as const } },
          ],
        }
      : {}),
  };

  const [users, total] = await Promise.all([
    prisma.user.findMany({
      where,
      orderBy: { createdAt: 'desc' },
      skip: (page - 1) * pageSize,
      take: pageSize,
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        createdAt: true,
        _count: {
          select: { opportunities: true, applications: true, reviewsReceived: true },
        },
      },
    }),
    prisma.user.count({ where }),
  ]);

  return reply.send({
    success: true,
    data: users,
    meta: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
  });
}
