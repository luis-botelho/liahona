---
title: Contrato de API — Autenticação
description: Contratos reais de registro, login, sessão e recuperação de senha do backend LIA
area: api
tags: [api, auth, contract]
used-by: [development, review, debug]
priority: high
last-reviewed: 2026-11-28
---

# Autenticação — contratos reais

Fonte de verdade: `backend/src/presentation/routes/*.routes.ts` e controllers.
Para o índice completo de rotas, veja [10-api.md](../10-api.md).

## POST /register

Body (schema Fastify, `additionalProperties: false`):

```json
{
  "name": "Maria Silva",
  "email": "maria@example.com",
  "password": "senha123",
  "role": "WORKER"
}
```

- `role`: somente `WORKER` ou `RECRUITER`. `ADMIN` **nunca** é aceito (ADR-020).
- `password`: 8–72 caracteres, pelo menos uma letra e um número.
- `201`: resposta legada — o usuário criado **sem envelope** (`id`, `name`,
  `email`, `role`, `createdAt`, `updatedAt`); `password` nunca é devolvido.
- `400`: erro de validação do schema ou regra de negócio (`{ "message": "..." }`).
- `409`: `{ "message": "E-mail já cadastrado." }`.

Campos ausentes são barrados pelo schema antes do caso de uso; mensagens como
“Nome é obrigatório.” ocorrem apenas quando o campo chega vazio ao use case.

## POST /login

```json
{ "email": "maria@example.com", "password": "senha123" }
```

`200`:

```json
{
  "success": true,
  "data": {
    "token": "<jwt>",
    "user": {
      "id": "...", "name": "...", "email": "...", "role": "WORKER",
      "tokenVersion": 0
    }
  }
}
```

`401`: `{ "success": false, "message": "Invalid credentials" }`.
O JWT contém `sub`, `email`, `role`, `tokenVersion` e `jti`, com `iss`, `aud`
e `exp` assinados (ADR-019).

## GET /auth/me

Requer `Authorization: Bearer <token>`. `200`:

```json
{
  "success": true,
  "data": {
    "id": "...", "name": "...", "avatarUrl": null, "email": "...",
    "role": "WORKER", "createdAt": "...", "updatedAt": "..."
  }
}
```

`401` se o token for inválido, expirado, revogado (`jti`) ou se `tokenVersion`
não corresponder ao usuário.

## POST /auth/logout

Requer Bearer token. Grava o `jti` em `RevokedToken` e responde
`{ "success": true, "message": "Sessão encerrada." }`.

## POST /auth/forgot-password

```json
{ "email": "maria@example.com" }
```

Sempre responde `202` com mensagem genérica; o token opaco de 64 hex é armazenado
apenas como hash SHA-256 e expira em 30 minutos. Em desenvolvimento, quando
`ENABLE_DEV_RESET_TOKEN=true`, a resposta inclui `devToken` apenas para testes
locais — nunca em produção.

## POST /auth/reset-password

```json
{ "token": "<64 hex>", "password": "novaSenha123" }
```

`200`: senha alterada, tokens de recuperação do usuário consumidos e
`tokenVersion` incrementado (sessões anteriores revogadas).
`400`: token inválido/expirado ou senha fraca.

## Related Documents

- [API index](../10-api.md)
- [ADR-019](../decisions/ADR-019-session-strategy-revision.md)
- [Security](../18-security.md)
