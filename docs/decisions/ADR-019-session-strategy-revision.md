---
title: ADR-019 - Session Strategy Revision
description: Documento de architecture do projeto LIA.
area: architecture
tags: [architecture, adr-019-session-strategy-revision]
used-by: [development, review, analysis]
priority: high
last-reviewed: 2026-11-27
---

# ADR-019 — Revisão da estratégia de sessão

## Status

✅ Aceita (supersede a [ADR-017](ADR-017-authentication-session-strategy.md))

---

## Contexto

A ADR-017 definiu cookies HTTP-only como estratégia oficial, mas a implementação do MVP evoluiu com `localStorage` + Bearer JWT para atender ao desenvolvimento com frontend e backend em origens diferentes sem configuração de domínio compartilhado.

Manter a documentação divergente do código gerou insegurança operacional: logout não revogava o token, não havia validação da sessão no carregamento e tokens expirados permaneciam na interface até uma requisição falhar.

---

## Decisão

Manter Bearer JWT no MVP, com compensações obrigatórias:

- `jti` em cada token e tabela `RevokedToken` para logout server-side.
- `tokenVersion` no usuário, incrementado em redefinição de senha.
- `iss`/`aud` validados pelo `@fastify/jwt`.
- `exp` validado no frontend antes de considerar a sessão autenticada.
- `GET /auth/me` valida a sessão no bootstrap do app.
- `JWT_SECRET` obrigatório, com pelo menos 32 caracteres.
- Recuperação de senha com token opaco de 30 minutos armazenado como hash.

---

## Consequências

### Positivas

- Logout realmente invalida o token, não apenas o estado local.
- Sessões expiradas deixam de liberar rotas protegidas imediatamente.
- Troca de senha invalida todas as sessões anteriores.
- Erros de autenticação não redirecionam a tela de login nem apagam o `returnTo`.

### Negativas / riscos aceitos

- Bearer em `localStorage` continua exposto a XSS. Mitigação futura: migrar para cookies HTTP-only com `SameSite=Strict`, domínio único e proteção CSRF.
- Revogação exige consulta ao banco em cada requisição autenticada.

---

## Impacto

Backend: novos endpoints `/auth/me`, `/auth/logout`, `/auth/forgot-password`, `/auth/reset-password`; helpers de autenticação centralizados.

Frontend: validação de sessão no bootstrap, logout remoto, telas de recuperação de senha e testes automatizados.

---

## Related Documents

- [ADR-017](ADR-017-authentication-session-strategy.md)
- [API](../10-api.md)
- [Security](../18-security.md)
