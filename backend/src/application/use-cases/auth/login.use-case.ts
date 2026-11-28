import argon2 from 'argon2';

import { prisma } from '../../../infrastructure/database/prisma.js';
import { normalizeEmail } from '../../../shared/auth/session.js';

interface LoginRequest {
  email: string;
  password: string;
}

// Iguala o tempo de resposta entre e-mails existentes e inexistentes.
const DUMMY_PASSWORD_HASH = await argon2.hash(
  'timing-equalizer-not-a-real-password',
  { type: argon2.argon2id },
);

export class LoginUseCase {
  async execute({ email, password }: LoginRequest) {
    const user = await prisma.user.findUnique({
      where: { email: normalizeEmail(email) },
    });

    const passwordMatches = await verify(user?.password ?? DUMMY_PASSWORD_HASH, password);

    if (!user || !passwordMatches) {
      throw new Error('Invalid credentials');
    }

    return {
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      tokenVersion: user.tokenVersion,
    };
  }
}

function verify(hash: string, password: string) {
  return argon2.verify(hash, password);
}
