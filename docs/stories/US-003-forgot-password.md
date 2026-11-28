---
title: US 003 forgot password
description: Recuperação de senha do LIA.
area: product
tags: [product, us-003-forgot-password]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-11-27
---

# US 003 forgot password

## Status

✅ Implementada (2026-11-27)

## Comportamento

- `POST /auth/forgot-password` recebe o e-mail e sempre responde `202` com mensagem genérica.
- Quando o e-mail existe, um token opaco de 32 bytes é gerado, armazenado como hash SHA-256 e válido por 30 minutos.
- Sem provedor de e-mail configurado, o link é registrado no log do backend em desenvolvimento (`devToken` na resposta apenas quando `NODE_ENV=development`).
- `POST /auth/reset-password` valida o token e a senha (8–72 caracteres, letra e número), atualiza o hash Argon2id e incrementa `tokenVersion`, invalidando sessões antigas.

---

## Related Documents

- [Documentation Index](../README.md)
- [Area Index](INDEX.md)
- [ADR-019](../decisions/ADR-019-session-strategy-revision.md)
