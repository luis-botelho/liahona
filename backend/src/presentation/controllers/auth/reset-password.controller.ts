import argon2 from 'argon2';
import type { FastifyReply, FastifyRequest } from 'fastify';

import { prisma } from '../../../infrastructure/database/prisma.js';
import {
  hashResetToken,
  isPasswordStrong,
} from '../../../shared/auth/session.js';

interface ResetPasswordBody {
  token: string;
  password: string;
}

class InvalidResetToken extends Error {}

export async function resetPasswordController(
  request: FastifyRequest<{ Body: ResetPasswordBody }>,
  reply: FastifyReply,
) {
  const { token, password } = request.body;

  if (!isPasswordStrong(password)) {
    return reply.status(400).send({
      success: false,
      message:
        'A senha deve ter entre 8 e 72 caracteres, com pelo menos uma letra e um número.',
    });
  }

  const tokenHash = hashResetToken(token);

  const reset = await prisma.passwordResetToken.findUnique({
    where: { tokenHash },
    select: { id: true, userId: true },
  });

  if (!reset) {
    return reply.status(400).send({
      success: false,
      message: 'Token de recuperação inválido ou expirado.',
    });
  }

  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });

  try {
    await prisma.$transaction(async (tx) => {
      const now = new Date();

      // Consumo atômico: só uma requisição concorrente pode reivindicar o token.
      const claimed = await tx.passwordResetToken.updateMany({
        where: { id: reset.id, usedAt: null, expiresAt: { gt: now } },
        data: { usedAt: now },
      });

      if (claimed.count !== 1) throw new InvalidResetToken();

      await tx.user.update({
        where: { id: reset.userId },
        data: {
          password: passwordHash,
          tokenVersion: { increment: 1 },
        },
      });

      // Invalida todos os outros tokens pendentes do mesmo usuário.
      await tx.passwordResetToken.updateMany({
        where: {
          userId: reset.userId,
          id: { not: reset.id },
          usedAt: null,
        },
        data: { usedAt: now },
      });
    });
  } catch (error) {
    if (error instanceof InvalidResetToken) {
      return reply.status(400).send({
        success: false,
        message: 'Token de recuperação inválido ou expirado.',
      });
    }

    throw error;
  }

  return reply.send({
    success: true,
    message: 'Senha redefinida com sucesso.',
  });
}
