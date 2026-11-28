import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';

interface SearchWorkersQuery {
  q?: string;
  skills?: string;
  city?: string;
  page?: string;
  pageSize?: string;
}

export async function searchWorkersController(
  request: FastifyRequest<{ Querystring: SearchWorkersQuery }>,
  reply: FastifyReply,
) {
  const user = await requireUser(request, reply, 'RECRUITER');

  if (!user) return null;

  const q = (request.query.q ?? '').trim().slice(0, 120);
  const skills = (request.query.skills ?? '')
    .split(',')
    .map((skill) => skill.trim())
    .filter(Boolean)
    .slice(0, 10);
  const city = (request.query.city ?? '').trim().slice(0, 120);

  const pageNumber = Number(request.query.page);
  const pageSizeNumber = Number(request.query.pageSize);
  const page =
    Number.isInteger(pageNumber) && pageNumber > 0 ? pageNumber : 1;
  const pageSize =
    Number.isInteger(pageSizeNumber) && pageSizeNumber > 0
      ? Math.min(pageSizeNumber, 50)
      : 12;

  const where = {
    discoverableByRecruiters: true,
    ...(q
      ? {
          OR: [
            { user: { name: { contains: q, mode: 'insensitive' as const } } },
            { professionalTitle: { contains: q, mode: 'insensitive' as const } },
            { bio: { contains: q, mode: 'insensitive' as const } },
          ],
        }
      : {}),
    ...(skills.length ? { skills: { hasSome: skills } } : {}),
    ...(city
      ? { city: { contains: city, mode: 'insensitive' as const } }
      : {}),
  };

  const [items, total] = await Promise.all([
    prisma.workerProfile.findMany({
      where,
      skip: (page - 1) * pageSize,
      take: pageSize,
      orderBy: { updatedAt: 'desc' },
      select: {
        professionalTitle: true,
        city: true,
        neighborhood: true,
        bio: true,
        skills: true,
        availability: true,
        user: { select: { id: true, name: true } },
      },
    }),
    prisma.workerProfile.count({ where }),
  ]);

  return reply.send({
    success: true,
    data: items,
    meta: {
      page,
      pageSize,
      total,
      totalPages: Math.ceil(total / pageSize),
    },
  });
}
