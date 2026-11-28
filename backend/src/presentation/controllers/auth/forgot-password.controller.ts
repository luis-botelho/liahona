import { randomBytes } from 'node:crypto';
import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import {
  hashResetToken,
  normalizeEmail,
  RESET_TOKEN_TTL_MS,
} from '../../../shared/auth/session.js';

interface ForgotPasswordBody {
  email: string;
}

const GENERIC_RESPONSE = {
  success: true,
  message:
    'Se o e-mail estiver cadastrado, enviaremos as instruções para redefinir a senha.',
};

export async function forgotPasswordController(
  request: FastifyRequest<{ Body: ForgotPasswordBody }>,
  reply: FastifyReply,
) {
  const email = normalizeEmail(request.body.email);

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  if (!user) {
    return reply.status(202).send(GENERIC_RESPONSE);
  }

  const token = randomBytes(32).toString('hex');

  await prisma.passwordResetToken.create({
    data: {
      userId: user.id,
      tokenHash: hashResetToken(token),
      expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
    },
  });

  const frontendOrigin =
    process.env.FRONTEND_URL?.split(',')[0]?.trim() || 'http://localhost:5173';
  const resetLink = `${frontendOrigin}/reset-password?token=${token}`;

  // Sem provedor de e-mail configurado, o link é entregue ao operador em dev.
  // Em produção, este ponto deve ser substituído pelo serviço de e-mail.
  request.log.warn(`[auth] link de recuperação (simulado): ${resetLink}`);

  return reply.status(202).send({
    ...GENERIC_RESPONSE,
    ...(process.env.NODE_ENV === 'development' ? { devToken: token } : {}),
  });
}
