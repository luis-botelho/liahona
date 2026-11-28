import { describe, expect, it } from 'vitest';

import {
  buildOpportunityOrderBy,
  buildOpportunityWhere,
  normalizeSearchQuery,
} from './opportunity-filters.js';

describe('normalizeSearchQuery', () => {
  it('aplica valores padrão e limites', () => {
    const result = normalizeSearchQuery({});

    expect(result).toMatchObject({
      q: '',
      sort: 'recent',
      page: 1,
      pageSize: 12,
      skip: 0,
    });
  });

  it('normaliza paginação inválida e limita o tamanho da página', () => {
    const result = normalizeSearchQuery({ page: -3, pageSize: 999 });

    expect(result.page).toBe(1);
    expect(result.pageSize).toBe(50);
  });

  it('descarta tipo e ordenação inválidos', () => {
    const result = normalizeSearchQuery({ type: 'INVALID', sort: 'random' });

    expect(result.type).toBeNull();
    expect(result.sort).toBe('recent');
  });

  it('aceita filtros válidos', () => {
    const result = normalizeSearchQuery({
      q: '  pedreiro  ',
      type: 'SERVICE',
      category: '  Construção  ',
      location: 'Centro',
      sort: 'title',
      page: 3,
      pageSize: 20,
    });

    expect(result).toMatchObject({
      q: 'pedreiro',
      type: 'SERVICE',
      category: 'Construção',
      location: 'Centro',
      sort: 'title',
      page: 3,
      pageSize: 20,
      skip: 40,
    });
  });
});

describe('buildOpportunityWhere', () => {
  it('sempre restringe a oportunidades ativas', () => {
    expect(buildOpportunityWhere(normalizeSearchQuery({})).status).toBe('ACTIVE');
  });

  it('combina termo, tipo, categoria e localização', () => {
    const where = buildOpportunityWhere(
      normalizeSearchQuery({
        q: 'jardinagem zona norte',
        type: 'SERVICE',
        category: 'casa',
        location: 'norte',
      }),
    );

    expect(where.type).toBe('SERVICE');
    expect(where.category).toEqual({ contains: 'casa', mode: 'insensitive' });
    expect(where.location).toEqual({ contains: 'norte', mode: 'insensitive' });
    expect(where.OR).toHaveLength(3);
  });

  it('não adiciona OR quando não há termo', () => {
    const where = buildOpportunityWhere(normalizeSearchQuery({}));
    expect(where.OR).toBeUndefined();
  });
});

describe('buildOpportunityOrderBy', () => {
  it('retorna a ordenação correspondente', () => {
    expect(buildOpportunityOrderBy(normalizeSearchQuery({ sort: 'oldest' }))).toEqual({
      createdAt: 'asc',
    });
    expect(buildOpportunityOrderBy(normalizeSearchQuery({ sort: 'title' }))).toEqual({
      title: 'asc',
    });
    expect(buildOpportunityOrderBy(normalizeSearchQuery({}))).toEqual({
      createdAt: 'desc',
    });
  });
});
