---
name: LIA Architecture Map
description: Use quando precisar localizar onde mudar algo no LIA ou entender o fluxo de uma requisição
---

# Mapa rápido

## Backend

Requisição HTTP → `src/presentation/routes/*.routes.ts` (schemas Fastify) →
`src/presentation/controllers/**` → (`src/application/use-cases/**` quando houver
regra de negócio) → `src/infrastructure/repositories/**`/Prisma.
Autenticação: `resolveAuthenticatedUser` valida JWT e consulta `tokenVersion`.
Autorização: `requireUser` (papel) e `requireAnyUser` (autenticado).
Regras puras e testes: `src/shared/<dominio>/`.

## Frontend

Página (`features/**/pages`) → hook React Query (`hooks`) → service (`services`)
→ `api` (Bearer token, 401 com return-to) → backend.
Sessão global: `src/contexts/auth-context.tsx`. Rotas: `src/app/router.tsx`.
Navegação: `src/components/layout/`.

## Decisões vigentes

- ADR-019: Bearer JWT em `localStorage` com `jti`, `tokenVersion` e `/auth/me`.
- ADR-020: papel `ADMIN` transitório, apenas governança, nunca no cadastro.
- ADR-018: modelo de capacidades — proposto, **não implantado**.

## Onde colocar coisas novas

| Necessidade | Local |
|---|---|
| Nova regra de negócio | `backend/src/shared/<dominio>/` + `.test.ts` |
| Novo endpoint | `backend/src/presentation/routes` + `controllers` + `server.ts` |
| Novo dado persistido | `backend/prisma/schema.prisma` + migração |
| Nova tela | `frontend/src/features/<dominio>/pages` + rota |
| Nova navegação | `frontend/src/components/layout/` |
| Nova decisão | `docs/decisions/ADR-0xx-*.md` + índice |
| Estado do projeto | `docs/STATUS.md` |
