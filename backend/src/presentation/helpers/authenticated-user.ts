import type { FastifyRequest } from 'fastify';

import { prisma } from '../../infrastructure/database/prisma.js';
import {
  isSessionShapeValid,
  type SessionPayload,
} from '../../shared/auth/session.js';

export interface AuthenticatedIdentity {
  payload: SessionPayload;
  user: {
    id: string;
    role: string;
    name: string;
    avatarUrl: string | null;
    email: string;
    createdAt: Date;
    updatedAt: Date;
    tokenVersion: number;
    notifyByEmail: boolean;
    notifyByWhatsapp: boolean;
  };
}

/**
 * Valida assinatura, expiração, estrutura do payload, revogação e versão da
 * credencial antes de considerar uma requisição autenticada.
 */
export async function resolveAuthenticatedUser(
  request: FastifyRequest,
): Promise<AuthenticatedIdentity | null> {
  let payload: SessionPayload;

  try {
    payload = await request.jwtVerify<SessionPayload>();
  } catch {
    return null;
  }

  if (!isSessionShapeValid(payload)) {
    return null;
  }

  const [revoked, user] = await Promise.all([
    prisma.revokedToken.findUnique({ where: { jti: payload.jti } }),
    prisma.user.findUnique({
      where: { id: payload.sub },
      select: {
        id: true,
        role: true,
        name: true,
        avatarUrl: true,
        email: true,
        createdAt: true,
        updatedAt: true,
        tokenVersion: true,
        notifyByEmail: true,
        notifyByWhatsapp: true,
      },
    }),
  ]);

  if (revoked || !user || user.tokenVersion !== payload.tokenVersion) {
    return null;
  }

  return { payload, user };
}
