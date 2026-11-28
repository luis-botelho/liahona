import type { FastifyInstance } from 'fastify';

import { deleteMyAccountController } from '../controllers/account/delete-my-account.controller.js';
import { exportMyDataController } from '../controllers/account/export-my-data.controller.js';
import { getNotificationPreferencesController } from '../controllers/account/get-notification-preferences.controller.js';
import { updateNotificationPreferencesController } from '../controllers/account/update-notification-preferences.controller.js';
import { updateAvatarController } from '../controllers/account/update-avatar.controller.js';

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

const avatarSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['avatarUrl'],
    properties: {
      avatarUrl: { type: ['string', 'null'], maxLength: 500 },
    },
  },
} as const;

export async function accountRoutes(app: FastifyInstance) {
  app.get('/account/data', exportMyDataController);
  app.post('/account/delete', deleteMyAccountController);
  app.put('/account/avatar', { schema: avatarSchema }, updateAvatarController);
  app.get('/account/notification-preferences', getNotificationPreferencesController);
  app.put(
    '/account/notification-preferences',
    { schema: preferencesSchema },
    updateNotificationPreferencesController,
  );
}
