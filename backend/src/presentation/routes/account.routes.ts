import type { FastifyInstance } from 'fastify';

import { deleteMyAccountController } from '../controllers/account/delete-my-account.controller.js';
import { exportMyDataController } from '../controllers/account/export-my-data.controller.js';
import { getNotificationPreferencesController } from '../controllers/account/get-notification-preferences.controller.js';
import { updateNotificationPreferencesController } from '../controllers/account/update-notification-preferences.controller.js';

const preferencesSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    minProperties: 1,
    properties: {
      notifyByEmail: { type: 'boolean' },
      notifyByWhatsapp: { type: 'boolean' },
    },
  },
} as const;

export async function accountRoutes(app: FastifyInstance) {
  app.get('/account/data', exportMyDataController);
  app.post('/account/delete', deleteMyAccountController);
  app.get('/account/notification-preferences', getNotificationPreferencesController);
  app.put(
    '/account/notification-preferences',
    { schema: preferencesSchema },
    updateNotificationPreferencesController,
  );
}
