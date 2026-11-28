import type { FastifyRequest } from 'fastify';

import { resolveAuthenticatedUser } from './authenticated-user.js';

export async function getOptionalUser(
  request: FastifyRequest,
): Promise<{ id: string; role: string } | null> {
  if (!request.headers.authorization) return null;

  const identity = await resolveAuthenticatedUser(request);

  if (!identity) return null;

  return { id: identity.user.id, role: identity.user.role };
}
