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

  const reset = await prisma.passwordResetToken.findUnique({
    where: { tokenHash: hashResetToken(token) },
    select: { id: true, userId: true, expiresAt: true, usedAt: true },
  });

  if (!reset || reset.usedAt || reset.expiresAt.getTime() < Date.now()) {
    return reply.status(400).send({
      success: false,
      message: 'Token de recuperação inválido ou expirado.',
    });
  }

  const passwordHash = await argon2.hash(password, { type: argon2.argon2id });

  await prisma.$transaction([
    prisma.user.update({
      where: { id: reset.userId },
      data: {
        password: passwordHash,
        tokenVersion: { increment: 1 },
      },
    }),
    prisma.passwordResetToken.update({
      where: { id: reset.id },
      data: { usedAt: new Date() },
    }),
  ]);

  return reply.send({
    success: true,
    message: 'Senha redefinida com sucesso.',
  });
}
