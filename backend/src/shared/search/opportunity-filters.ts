export type OpportunitySort = 'recent' | 'oldest' | 'title';

export interface OpportunitySearchInput {
  q?: string | null;
  type?: string | null;
  category?: string | null;
  location?: string | null;
  sort?: string | null;
  page?: number | null;
  pageSize?: number | null;
}

export interface NormalizedSearchQuery {
  q: string;
  type: 'JOB' | 'SERVICE' | null;
  category: string | null;
  location: string | null;
  sort: OpportunitySort;
  page: number;
  pageSize: number;
  skip: number;
}

const VALID_SORTS: OpportunitySort[] = ['recent', 'oldest', 'title'];

export function normalizeSearchQuery(
  input: OpportunitySearchInput,
): NormalizedSearchQuery {
  const q = (input.q ?? '').trim().slice(0, 120);
  const type =
    input.type === 'JOB' || input.type === 'SERVICE' ? input.type : null;
  const category = (input.category ?? '').trim().slice(0, 80) || null;
  const location = (input.location ?? '').trim().slice(0, 120) || null;
  const sort = VALID_SORTS.includes(input.sort as OpportunitySort)
    ? (input.sort as OpportunitySort)
    : 'recent';

  const requestedPage = Number(input.page);
  const requestedPageSize = Number(input.pageSize);
  const page = Number.isInteger(requestedPage) && requestedPage > 0 ? requestedPage : 1;
  const pageSize =
    Number.isInteger(requestedPageSize) && requestedPageSize > 0
      ? Math.min(requestedPageSize, 50)
      : 12;

  return {
    q,
    type,
    category,
    location,
    sort,
    page,
    pageSize,
    skip: (page - 1) * pageSize,
  };
}

/** Constrói o filtro Prisma de forma pura para permitir testes unitários. */
export function buildOpportunityWhere(query: NormalizedSearchQuery) {
  const where: {
    status: 'ACTIVE';
    type?: 'JOB' | 'SERVICE';
    category?: { contains: string; mode: 'insensitive' };
    location?: { contains: string; mode: 'insensitive' };
    OR?: Array<
      | { title: { contains: string; mode: 'insensitive' } }
      | { description: { contains: string; mode: 'insensitive' } }
      | { tags: { hasSome: string[] } }
    >;
  } = { status: 'ACTIVE' };

  if (query.type) where.type = query.type;

  if (query.category) {
    where.category = { contains: query.category, mode: 'insensitive' };
  }

  if (query.location) {
    where.location = { contains: query.location, mode: 'insensitive' };
  }

  if (query.q) {
    where.OR = [
      { title: { contains: query.q, mode: 'insensitive' } },
      { description: { contains: query.q, mode: 'insensitive' } },
      { tags: { hasSome: query.q.split(/\s+/).filter(Boolean) } },
    ];
  }

  return where;
}

export function buildOpportunityOrderBy(query: NormalizedSearchQuery) {
  switch (query.sort) {
    case 'oldest':
      return { createdAt: 'asc' as const };
    case 'title':
      return { title: 'asc' as const };
    default:
      return { createdAt: 'desc' as const };
  }
}
