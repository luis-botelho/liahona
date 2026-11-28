import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';
import {
  ADMIN_SETTING_KEYS,
  DEFAULT_ADMIN_SETTINGS,
} from '../../../shared/admin/settings.js';

export async function listAdminSettingsController(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  const stored = await prisma.platformSetting.findMany({
    select: { key: true, value: true, updatedAt: true },
  });

  const byKey = new Map(stored.map((item) => [item.key, item]));

  const data = ADMIN_SETTING_KEYS.map((key) => ({
    key,
    value: byKey.get(key)?.value ?? DEFAULT_ADMIN_SETTINGS[key],
    updatedAt: byKey.get(key)?.updatedAt ?? null,
  }));

  return reply.send({ success: true, data });
}
