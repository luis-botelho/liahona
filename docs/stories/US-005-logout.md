---
title: US 005 logout
description: Encerramento de sessão do LIA.
area: product
tags: [product, us-005-logout]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-11-27
---

# US 005 logout

## Status

✅ Implementada (2026-11-27)

## Comportamento

- `POST /auth/logout` grava o `jti` do token atual em `RevokedToken` com a data de expiração original.
- O frontend chama o endpoint antes de limpar a sessão local e o cache do React Query.
- Requisições autenticadas com tokens revogados recebem `401`, mesmo antes da expiração natural.

---

## Related Documents

- [Documentation Index](../README.md)
- [Area Index](INDEX.md)
- [ADR-019](../decisions/ADR-019-session-strategy-revision.md)
