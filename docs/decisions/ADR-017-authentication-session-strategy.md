---
title: ADR-017 - Authentication Session Strategy
description: Documento de architecture do projeto LIA.
area: architecture
tags: [architecture, adr-017-authentication-session-strategy]
used-by: [development, review, analysis]
priority: high
last-reviewed: 2026-07-18
---

# ADR-017 — Authentication Session Strategy

## Status

⚠️ **Superseded by [ADR-019](ADR-019-session-strategy-revision.md)** — a estratégia de cookies HTTP-only não foi adotada no MVP; a decisão vigente usa Bearer JWT com revogação server-side.

---

## Contexto

O LIA utiliza autenticação baseada em JWT.

Era necessário definir a estratégia oficial para persistência da sessão do usuário.

---

## Alternativas

- Local Storage
- Session Storage
- HTTP Only Cookie

---

## Decisão

O LIA utilizará **HTTP Only Cookies** para persistência da sessão autenticada.

O JWT será enviado pelo backend através do header `Set-Cookie`.

O frontend enviará automaticamente o cookie utilizando `credentials: "include"`.

---

## Consequências

### Positivas

- Maior proteção contra XSS.
- Frontend não manipula o token.
- Logout simplificado.
- Compatível com Refresh Token no futuro.

### Negativas

- Requer configuração de CORS com credenciais.
- Requer configuração adequada dos cookies em produção.

---

## Impacto

Backend

- Emissão do JWT via Cookie.

Frontend

- Requisições autenticadas com `credentials: "include"`.

Arquitetura

- Estratégia oficial de sessão definida.

---

## Related Documents

- [Documentation Index](../README.md)
- [Area Index](INDEX.md)
- [Context Map](../context-map.yaml)
