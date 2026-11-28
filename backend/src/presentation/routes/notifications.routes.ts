import type { FastifyInstance } from 'fastify';

import { listNotificationsController } from '../controllers/notifications/list-notifications.controller.js';
import { unreadCountController } from '../controllers/notifications/unread-count.controller.js';
import { markNotificationReadController } from '../controllers/notifications/mark-read.controller.js';
import { markAllNotificationsReadController } from '../controllers/notifications/mark-all-read.controller.js';
import { deleteNotificationController } from '../controllers/notifications/delete-notification.controller.js';

const paginationSchema = {
  querystring: {
    type: 'object',
    additionalProperties: false,
    properties: {
      page: { type: 'string', pattern: '^[0-9]{1,4}$' },
      pageSize: { type: 'string', pattern: '^[0-9]{1,3}$' },
    },
  },
} as const;

export async function notificationsRoutes(app: FastifyInstance) {
  app.get(
    '/notifications',
    { schema: paginationSchema },
    listNotificationsController,
  );
  app.get('/notifications/unread-count', unreadCountController);
  app.patch('/notifications/:id/read', markNotificationReadController);
  app.patch('/notifications/read-all', markAllNotificationsReadController);
  app.delete('/notifications/:id', deleteNotificationController);
}
