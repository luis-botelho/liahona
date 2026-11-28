import type { FastifyInstance } from 'fastify';

import { adminOverviewController } from '../controllers/admin/overview.controller.js';
import { adminMetricsController } from '../controllers/admin/metrics.controller.js';
import { listAdminUsersController } from '../controllers/admin/list-users.controller.js';
import { updateAdminUserRoleController } from '../controllers/admin/update-user-role.controller.js';
import { deleteAdminUserController } from '../controllers/admin/delete-user.controller.js';
import { listAdminOpportunitiesController } from '../controllers/admin/list-opportunities.controller.js';
import { updateAdminOpportunityStatusController } from '../controllers/admin/update-opportunity-status.controller.js';
import { deleteAdminOpportunityController } from '../controllers/admin/delete-opportunity.controller.js';
import { listAdminSettingsController } from '../controllers/admin/list-settings.controller.js';
import { updateAdminSettingController } from '../controllers/admin/update-setting.controller.js';

const paginationSchema = {
  querystring: {
    type: 'object',
    additionalProperties: false,
    properties: {
      page: { type: 'string', pattern: '^[0-9]{1,4}$' },
      pageSize: { type: 'string', pattern: '^[0-9]{1,3}$' },
      q: { type: 'string', maxLength: 120 },
      role: { type: 'string', enum: ['WORKER', 'RECRUITER', 'ADMIN'] },
      status: { type: 'string', enum: ['ACTIVE', 'CLOSED'] },
    },
  },
} as const;

const roleSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['role'],
    properties: {
      role: { type: 'string', enum: ['WORKER', 'RECRUITER', 'ADMIN'] },
    },
  },
} as const;

const statusSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['status'],
    properties: {
      status: { type: 'string', enum: ['ACTIVE', 'CLOSED'] },
    },
  },
} as const;

const settingSchema = {
  body: {
    type: 'object',
    additionalProperties: false,
    required: ['key', 'value'],
    properties: {
      key: {
        type: 'string',
        enum: ['platformName', 'supportEmail', 'maintenanceMode'],
      },
      value: { type: 'string', minLength: 1, maxLength: 200 },
    },
  },
} as const;

export async function adminRoutes(app: FastifyInstance) {
  app.get('/admin/overview', adminOverviewController);
  app.get('/admin/metrics', adminMetricsController);

  app.get(
    '/admin/users',
    { schema: paginationSchema },
    listAdminUsersController,
  );
  app.patch(
    '/admin/users/:id/role',
    { schema: roleSchema },
    updateAdminUserRoleController,
  );
  app.delete('/admin/users/:id', deleteAdminUserController);

  app.get(
    '/admin/opportunities',
    { schema: paginationSchema },
    listAdminOpportunitiesController,
  );
  app.patch(
    '/admin/opportunities/:id/status',
    { schema: statusSchema },
    updateAdminOpportunityStatusController,
  );
  app.delete('/admin/opportunities/:id', deleteAdminOpportunityController);

  app.get('/admin/settings', listAdminSettingsController);
  app.put('/admin/settings', { schema: settingSchema }, updateAdminSettingController);
}
