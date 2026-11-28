import type { FastifyInstance } from 'fastify';

import { createReviewController } from '../controllers/reviews/create-review.controller.js';
import { listReviewsController } from '../controllers/reviews/list-reviews.controller.js';
import { listMyReviewsController } from '../controllers/reviews/list-my-reviews.controller.js';
import { deleteReviewController } from '../controllers/reviews/delete-review.controller.js';

const createSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['targetId', 'opportunityId', 'rating', 'comment'],
    properties: {
      targetId: { type: 'string', minLength: 1 },
      opportunityId: { type: 'string', minLength: 1 },
      rating: { type: 'integer', minimum: 1, maximum: 5 },
      comment: { type: 'string', minLength: 3, maxLength: 1000 },
    },
  },
} as const;

const listSchema = {
  querystring: {
    type: 'object',
    additionalProperties: false,
    required: ['userId'],
    properties: {
      userId: { type: 'string', minLength: 1 },
    },
  },
} as const;

export async function reviewsRoutes(app: FastifyInstance) {
  app.post('/reviews', { schema: createSchema }, createReviewController);
  app.get('/reviews', { schema: listSchema }, listReviewsController);
  app.get('/reviews/mine', listMyReviewsController);
  app.delete('/reviews/:id', deleteReviewController);
}
