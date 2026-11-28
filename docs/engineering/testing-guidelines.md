---
title: Diretrizes de testes
description: Como testar o LIA com Vitest no backend e no frontend
area: development
tags: [testing, vitest, development]
used-by: [development, review]
priority: high
last-reviewed: 2026-11-28
---

# Testes

Vitest está instalado nos dois pacotes:

```sh
cd backend && npm test    # 68 testes em 14 arquivos
cd frontend && npm test   # 11 testes em 3 arquivos
```

## O que testar

- **Backend:** regras puras em `src/shared/<dominio>/*.test.ts` (transições de
  candidatura, matching, filtros de busca, sessão, avaliações, configurações,
  métricas, avatar). Helpers com lógica de segurança também devem ser puros.
- **Frontend:** helpers puros (`lib/return-to.ts`, `lib/filters.ts`,
  `lib/api-error.ts`, validações). Componentes podem ser testados com
  `react-dom/server` sem dependências novas.
- **Integração com banco:** é necessária, mas depende de PostgreSQL no CI —
  ainda não implantada (ver `docs/STATUS.md`).

## Convenções

- Nomeie arquivos como `*.test.ts` ao lado do módulo testado.
- Teste comportamento, não detalhes de implementação.
- Cubra casos de borda: lista vazia, token expirado, página inválida, valores
  inválidos e erro de rede.
- Todo bug corrigido deve ganhar um teste de regressão.

## Related Documents

- [Status](../../STATUS.md)
- [Guia de desenvolvimento](../../15-development-guide.md)
- [CI](../../../.github/workflows/ci.yml)
