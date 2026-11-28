import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { requireUser } from '../../helpers/require-role.js';
import {
  isAdminSettingKey,
  isValidSettingValue,
} from '../../../shared/admin/settings.js';

interface Body {
  key?: string;
  value?: string;
}

export async function updateAdminSettingController(
  request: FastifyRequest<{ Body: Body }>,
  reply: FastifyReply,
) {
  const admin = await requireUser(request, reply, 'ADMIN');

  if (!admin) return null;

  const { key, value } = request.body ?? {};

  if (!key || !isAdminSettingKey(key) || typeof value !== 'string') {
    return reply.status(400).send({
      success: false,
      message: 'Configuração inválida.',
    });
  }

  if (!isValidSettingValue(key, value)) {
    return reply.status(400).send({
      success: false,
      message: 'Valor inválido para esta configuração.',
    });
  }

  const setting = await prisma.platformSetting.upsert({
    where: { key },
    create: { key, value: value.trim() },
    update: { value: value.trim() },
    select: { key: true, value: true, updatedAt: true },
  });

  request.log.info(
    { adminId: admin.id, key, value: value.trim() },
    '[admin] configuração alterada',
  );

  return reply.send({ success: true, data: setting });
}
