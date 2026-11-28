import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import {
  buildOpportunityOrderBy,
  buildOpportunityWhere,
  normalizeSearchQuery,
  type OpportunitySearchInput,
} from '../../../shared/search/opportunity-filters.js';

export async function searchOpportunitiesController(
  request: FastifyRequest<{ Querystring: OpportunitySearchInput }>,
  reply: FastifyReply,
) {
  const query = normalizeSearchQuery(request.query);

  const [items, total] = await Promise.all([
    prisma.opportunity.findMany({
      where: buildOpportunityWhere(query),
      orderBy: buildOpportunityOrderBy(query),
      skip: query.skip,
      take: query.pageSize,
      include: {
        author: { select: { id: true, name: true } },
        _count: { select: { applications: true } },
      },
    }),
    prisma.opportunity.count({ where: buildOpportunityWhere(query) }),
  ]);

  return reply.send({
    success: true,
    data: items,
    meta: {
      page: query.page,
      pageSize: query.pageSize,
      total,
      totalPages: Math.ceil(total / query.pageSize),
    },
  });
}
