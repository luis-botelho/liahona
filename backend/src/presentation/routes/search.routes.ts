import type { FastifyInstance } from 'fastify';

import { searchOpportunitiesController } from '../controllers/search/search-opportunities.controller.js';
import { searchWorkersController } from '../controllers/search/search-workers.controller.js';

const pagination = {
  page: { type: 'string', pattern: '^[0-9]{1,4}$' },
  pageSize: { type: 'string', pattern: '^[0-9]{1,3}$' },
};

const searchSchema = {
  querystring: {
    type: 'object',
    additionalProperties: false,
    properties: {
      q: { type: 'string', maxLength: 120 },
      type: { type: 'string', enum: ['JOB', 'SERVICE'] },
      category: { type: 'string', maxLength: 80 },
      location: { type: 'string', maxLength: 120 },
      sort: { type: 'string', enum: ['recent', 'oldest', 'title'] },
      ...pagination,
    },
  },
} as const;

const workersSchema = {
  querystring: {
    type: 'object',
    additionalProperties: false,
    properties: {
      q: { type: 'string', maxLength: 120 },
      skills: { type: 'string', maxLength: 200 },
      city: { type: 'string', maxLength: 120 },
      ...pagination,
    },
  },
} as const;

export async function searchRoutes(app: FastifyInstance) {
  app.get('/search/opportunities', { schema: searchSchema }, searchOpportunitiesController);
  app.get('/search/workers', { schema: workersSchema }, searchWorkersController);
}
