import 'dotenv/config';
import argon2 from 'argon2';

import { PrismaClient } from '../src/generated/prisma/client.js';
import { PrismaPg } from '@prisma/adapter-pg';
import { isPasswordStrong, normalizeEmail } from '../src/shared/auth/session.js';

/**
 * Bootstrap operacional do primeiro ADMIN (ADR-021).
 *
 * Uso uma vez, por operador com acesso ao banco:
 *   ADMIN_BOOTSTRAP_EMAIL=admin@empresa.com \
 *   ADMIN_BOOTSTRAP_CONFIRM=promote-admin \
 *   npm run db:bootstrap-admin
 *
 * Se a conta não existir, defina também ADMIN_BOOTSTRAP_PASSWORD.
 * Em produção é obrigatório ALLOW_PROD_ADMIN_BOOTSTRAP=true.
 */
const email = normalizeEmail(process.env.ADMIN_BOOTSTRAP_EMAIL ?? '');
const confirm = process.env.ADMIN_BOOTSTRAP_CONFIRM;
const password = process.env.ADMIN_BOOTSTRAP_PASSWORD;
const isProduction = process.env.NODE_ENV === 'production';

function fail(message: string): never {
  console.error(`Bootstrap ADMIN abortado: ${message}`);
  process.exit(1);
}

if (!email || !email.includes('@')) {
  fail('defina ADMIN_BOOTSTRAP_EMAIL com um e-mail válido.');
}

if (confirm !== 'promote-admin') {
  fail('defina ADMIN_BOOTSTRAP_CONFIRM=promote-admin para confirmar a operação.');
}

if (isProduction && process.env.ALLOW_PROD_ADMIN_BOOTSTRAP !== 'true') {
  fail(
    'em produção defina ALLOW_PROD_ADMIN_BOOTSTRAP=true (operação única e auditável).',
  );
}

if (!process.env.DATABASE_URL) {
  fail('DATABASE_URL não está configurada.');
}

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL });
const prisma = new PrismaClient({ adapter });

async function main() {
  const existing = await prisma.user.findUnique({
    where: { email },
    select: { id: true, role: true },
  });

  if (existing?.role === 'ADMIN') {
    console.log(`ADMIN já configurado: ${email}`);
    return;
  }

  if (!existing && (!password || !isPasswordStrong(password))) {
    fail(
      'a conta não existe; defina ADMIN_BOOTSTRAP_PASSWORD (8-72 caracteres, letra e número).',
    );
  }

  const passwordHash = password ? await argon2.hash(password, { type: argon2.argon2id }) : undefined;

  const user = existing
    ? await prisma.user.update({
        where: { id: existing.id },
        data: { role: 'ADMIN', tokenVersion: { increment: 1 } },
        select: { id: true, email: true, role: true },
      })
    : await prisma.user.create({
        data: {
          email,
          name: process.env.ADMIN_BOOTSTRAP_NAME ?? 'Administrador LIA',
          password: passwordHash!,
          role: 'ADMIN',
        },
        select: { id: true, email: true, role: true },
      });

  console.log(`ADMIN configurado: ${user.email} (${user.role})`);
  console.log('Sessões anteriores foram revogadas via tokenVersion.');
  console.log('Registre esta operação no runbook de deploy.');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
