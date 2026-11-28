import { prisma } from '../../infrastructure/database/prisma.js';
import type { NotificationType } from '../../generated/prisma/client.js';

interface NotifyInput {
  userId: string;
  type: NotificationType;
  title: string;
  body: string;
}

export async function notify(input: NotifyInput) {
  return prisma.notification.create({ data: input });
}
