---
title: Runbook operacional do LIA
description: Procedimentos de setup, migração, seed, bootstrap ADMIN e operação segura
area: operations
tags: [runbook, deploy, database, admin]
used-by: [development, review, debug, operations]
priority: critical
last-reviewed: 2026-11-28
---

# Runbook operacional

## 1. Preparar ambiente local

```sh
cd backend
cp .env.example .env
# edite DATABASE_URL e JWT_SECRET (use: openssl rand -hex 32)
DATABASE_URL='postgresql://user:password@localhost:5432/lia' npx prisma generate
npx prisma migrate deploy
npm run db:seed        # define NODE_ENV=development automaticamente
npm run dev            # API em http://localhost:3344
```

```sh
cd frontend
cp .env.example .env   # VITE_API_URL=http://localhost:3344
npm ci && npm run dev  # app em http://localhost:5173
```

### 1.1 Tudo local, sem Docker nem PostgreSQL externo

Quando não houver PostgreSQL/Docker disponível, use o banco efêmero PGlite
(ADR-025). Ele fala o protocolo do Postgres, então schema, enums e migrações
continuam idênticos aos de produção:

```sh
cd backend
npm ci
npm run dev:local      # sobe PGlite, migra, semeia e inicia a API na :3344
```

```sh
cd frontend
npm run dev            # app em http://localhost:5173
```

- O banco fica em `backend/.local-db/` e o segredo JWT local em
  `.local-db/jwt-secret`; ambos são ignorados pelo Git.
- `PORT=3345 npm run dev:local` troca a porta da API quando `3344` estiver ocupada;
  nesse caso, defina `VITE_API_URL=http://localhost:3345` no frontend.
- Para recomeçar do zero, pare o processo e apague `.local-db/`.
- Em paralelo, abra outra sessão e use `npm run db:local` se quiser apenas o banco.

O seed cria (somente em desenvolvimento):

| E-mail | Senha | Papel |
|---|---|---|
| `demo@liahona.app` | `demo123` | WORKER |
| `recrutador.demo@liahona.app` | `demo123` | RECRUITER |
| `admin@liahona.app` | `demo123` | ADMIN |

## 2. Bootstrap do primeiro ADMIN (instalação nova)

Não existe auto-registro de ADMIN. Em produção, execute **uma vez**, com acesso
ao banco e registrando a operação:

```sh
cd backend
ADMIN_BOOTSTRAP_EMAIL=admin@empresa.com \
ADMIN_BOOTSTRAP_CONFIRM=promote-admin \
ADMIN_BOOTSTRAP_PASSWORD='senha-forte-temporaria' \
ALLOW_PROD_ADMIN_BOOTSTRAP=true \
npm run db:bootstrap-admin
```

- Se a conta já existir, `ADMIN_BOOTSTRAP_PASSWORD` não é necessário.
- O comando é idempotente, incrementa `tokenVersion` (revoga sessões antigas) e
  nunca promove ninguém via API pública.
- Confira a idempotência com uma segunda execução (deve imprimir
  `ADMIN já configurado`).
- Troque a senha temporária no primeiro login e registre quem executou, quando e
  por quê no log de deploy (ADR-021).
- Em desenvolvimento, `npm run db:seed` já cria o ADMIN demo.

## 3. Migrações

```sh
# criar nova migração após alterar schema.prisma
npx prisma migrate dev --name nome_da_alteracao

# aplicar em produção
npx prisma migrate deploy
```

Nunca edite uma migração já aplicada. Nunca use `prisma db push` em produção.

## 4. Saúde e observação

- `GET /health` retorna `status`, `uptimeSeconds`, `timestamp` e `version`.
- Logs estruturados do Fastify incluem `requestId` do cabeçalho `x-request-id`;
  valores fora do formato seguro são substituídos por um UUID gerado no servidor.
- Em produção defina `FRONTEND_URL` com as origens permitidas (separadas por
  vírgula). A API falha no startup se a variável estiver ausente.
- A API aplica rate limit global (100 req/min) e 5 req/15 min em rotas de auth,
  além de headers de segurança (`CSP`, `nosniff`, `X-Frame-Options`, HSTS).
- Erros internos são logados com detalhe completo e devolvidos ao cliente como
  mensagem genérica — nunca exponha `error.message` do Prisma.

## 5. Configurações obrigatórias em produção

| Variável | Regra |
|---|---|
| `DATABASE_URL` | PostgreSQL com TLS quando aplicável |
| `JWT_SECRET` | aleatório, ≥ 32 caracteres (`openssl rand -hex 32`); placeholders são rejeitados |
| `JWT_EXPIRES_IN` | `15m`, `1h` ou `1d` (outros valores falham no startup) |
| `FRONTEND_URL` | obrigatório: origem(ens) exata(s) do frontend |
| `ENABLE_DEV_RESET_TOKEN` | `false`; só use `true` em testes locais sem exposição |
| `WHATSAPP_ENABLED` | `false` até credenciais e consentimento estarem prontos |
| `APP_VERSION` | versão exibida em `/health` |

O seed define `NODE_ENV=development` automaticamente; nunca aponte o seed para
um banco de staging/produção.

## 5.1 Recuperação de senha em desenvolvimento

Como não há provedor de e-mail, para obter o token localmente:

```sh
cd backend
ENABLE_DEV_RESET_TOKEN=true npm run dev
# POST /auth/forgot-password -> { devToken: "<token>" }
# POST /auth/reset-password  -> { token, password }
```

O token **não** é logado em nenhum ambiente. Apenas um token por usuário fica
válido por vez e todos são invalidados após a troca de senha.

## 6. Backup e recuperação

- Fazer backup do PostgreSQL antes de cada migração.
- Para reverter uma migração, restaure o backup — não edite o histórico.
- Após restauro, valide `/health`, login e `GET /admin/overview` com ADMIN.

## 7. Problemas comuns

| Sintoma | Ação |
|---|---|
| `JWT_SECRET obrigatório` | configure variável com ≥ 32 caracteres aleatórios |
| Build reclama de tipos Prisma | rode `npx prisma generate` com `DATABASE_URL` definida |
| `/admin/*` retorna 403 | confirme `role = ADMIN`; use bootstrap ou `PATCH /admin/users/:id/role` |
| Seed recusa rodar | use `npm run db:seed` (define `NODE_ENV=development`) |
| CORS negado no navegador | ajuste `FRONTEND_URL` e reinicie a API |

## Related Documents

- [Status do projeto](STATUS.md)
- [API](10-api.md)
- [ADR-021](decisions/ADR-021-admin-bootstrap.md)
- [Deployment](19-deployment.md)
