import argon2 from 'argon2';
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

// Iguala o tempo de resposta entre e-mails existentes e inexistentes.
const DUMMY_PASSWORD_HASH = await argon2.hash(
  'timing-equalizer-not-a-real-password',
  { type: argon2.argon2id },
);

function devTokenEnabled(): boolean {
  return (
    process.env.NODE_ENV !== 'production' &&
    process.env.ENABLE_DEV_RESET_TOKEN === 'true'
  );
}

export async function forgotPasswordController(
  request: FastifyRequest<{ Body: ForgotPasswordBody }>,
  reply: FastifyReply,
) {
  const email = normalizeEmail(request.body.email);

  const user = await prisma.user.findUnique({
    where: { email },
    select: { id: true },
  });

  // O token é sempre gerado e hashed, mesmo para e-mail inexistente, para
  // reduzir a diferença de tempo que permitiria enumerar contas cadastradas.
  const token = randomBytes(32).toString('hex');
  const tokenHash = hashResetToken(token);

  if (!user) {
    await argon2.verify(DUMMY_PASSWORD_HASH, 'timing-equalizer');
    return reply.status(202).send(GENERIC_RESPONSE);
  }

  await prisma.$transaction([
    // Um único token válido por usuário: pedidos anteriores são invalidados.
    prisma.passwordResetToken.updateMany({
      where: { userId: user.id, usedAt: null },
      data: { usedAt: new Date() },
    }),
    prisma.passwordResetToken.create({
      data: {
        userId: user.id,
        tokenHash,
        expiresAt: new Date(Date.now() + RESET_TOKEN_TTL_MS),
      },
    }),
  ]);

  // Nunca logar o link nem o token: com acesso a logs seria possível trocar a
  // senha de qualquer conta. Sem provedor de e-mail, o fluxo é apenas simulado.
  request.log.info(
    { userId: user.id },
    '[auth] solicitação de recuperação de senha registrada',
  );

  return reply.status(202).send({
    ...GENERIC_RESPONSE,
    ...(devTokenEnabled() ? { devToken: token } : {}),
  });
}
