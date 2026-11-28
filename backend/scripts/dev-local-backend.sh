#!/usr/bin/env bash
# Configuração automática da API contra o PostgreSQL efêmero (PGlite).
# Executado pelo `npm run dev:local` após o pglite-server injetar DATABASE_URL.
set -euo pipefail

cd "$(dirname "$0")/.."
mkdir -p .local-db

# Segredo local persistido apenas em disco ignorado pelo Git. Cada máquina
# gera o seu; nada é gravado no repositório.
if [ ! -f .local-db/jwt-secret ]; then
  openssl rand -hex 32 >.local-db/jwt-secret
  chmod 600 .local-db/jwt-secret
fi

export NODE_ENV=development
export JWT_SECRET="${JWT_SECRET:-$(cat .local-db/jwt-secret)}"
export JWT_EXPIRES_IN="${JWT_EXPIRES_IN:-1h}"
export FRONTEND_URL="${FRONTEND_URL:-http://localhost:5173}"

printf '%s\n' 'Aplicando migrações no banco local...'
npx prisma migrate deploy

printf '%s\n' 'Criando usuários e dados de demonstração (idempotente)...'
npm run db:seed

printf 'API LIA disponível em http://localhost:%s\n' "${PORT:-3333}"
npm run dev
