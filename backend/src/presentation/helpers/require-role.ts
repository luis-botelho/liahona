import type { FastifyReply, FastifyRequest } from 'fastify';

import { resolveAuthenticatedUser } from './authenticated-user.js';

function unauthorized(reply: FastifyReply) {
  reply.status(401).send({
    success: false,
    message: 'Usuário autenticado não encontrado.',
  });
  return null;
}

export async function requireUser(
  request: FastifyRequest,
  reply: FastifyReply,
  role: 'WORKER' | 'RECRUITER' | 'ADMIN',
) {
  const identity = await resolveAuthenticatedUser(request);

  if (!identity) {
    return unauthorized(reply);
  }

  if (identity.user.role !== role) {
    reply.status(403).send({
      success: false,
      message: `Only ${role.toLowerCase()}s can access this resource`,
    });

    return null;
  }

  return identity.user;
}

export async function requireAnyUser(
  request: FastifyRequest,
  reply: FastifyReply,
) {
  const identity = await resolveAuthenticatedUser(request);

  if (!identity) {
    return unauthorized(reply);
  }

  return identity.user;
}
