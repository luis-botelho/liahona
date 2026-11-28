---
title: Diretrizes de autenticação
description: Estratégia vigente de sessão JWT, revogação e recuperação de senha do LIA
area: engineering
tags: [authentication, jwt, session, security]
used-by: [development, review, debug]
priority: high
last-reviewed: 2026-11-28
---

# Autenticação

**Decisão vigente: ADR-019.** ADR-017 está substituída e não deve ser seguida.

## Sessão

- Bearer JWT no `localStorage` (`@lia:token`), lido/escrito somente por
  `frontend/src/services/auth-storage.ts`.
- Payload: `sub`, `email`, `role`, `tokenVersion`, `jti`, `iss`, `aud`, `exp`.
- Validação server-side em `resolveAuthenticatedUser` (`jti` revogado,
  `tokenVersion`, shape e assinatura).
- `GET /auth/me` valida a sessão no bootstrap; `POST /auth/logout` revoga o `jti`.
- Troca de senha ou de papel incrementa `tokenVersion`, encerrando sessões antigas.
- O frontend preserva `returnTo` no login e limpa o cache do React Query ao trocar
  de usuário.

## Recuperação de senha

- `POST /auth/forgot-password` responde sempre `202` com mensagem genérica.
- Token opaco de 64 hex; apenas o hash SHA-256 é persistido; TTL de 30 min.
- Um token válido por usuário; o consumo é atômico e invalida os demais.
- Token nunca é logado. `devToken` na resposta exige `ENABLE_DEV_RESET_TOKEN=true`
  e `NODE_ENV !== production` — nunca habilite em ambiente exposto.

## Rate limit e segredos

- 5 requisições/15 min por IP + hash do e-mail em login/registro/recuperação.
- `JWT_SECRET` aleatório (≥32 caracteres) e `JWT_EXPIRES_IN` em `15m|1h|1d`;
  valores inválidos falham no startup do backend.

## Related Documents

- [ADR-019](../decisions/ADR-019-session-strategy-revision.md)
- [ADR-024](../decisions/ADR-024-api-security-hardening.md)
- [Contratos de API](../api/auth.md)
- [Security checklist](../18-security.md)
