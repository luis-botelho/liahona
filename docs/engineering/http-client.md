---
title: HTTP Client do frontend
description: Configuração real do cliente Axios, interceptores e tratamento de erros do LIA
area: engineering
tags: [frontend, http, axios, api]
used-by: [development, review, debug]
priority: high
last-reviewed: 2026-11-28
---

# HTTP Client

Fonte: `frontend/src/services/api.ts` (Axios) e `frontend/src/services/auth-storage.ts`.

- **Base URL:** `import.meta.env.VITE_API_URL` ou `http://localhost:3344`.
- **Timeout:** 15 s.
- **Header padrão:** `Content-Type: application/json`.
- **Sessão:** lida de `localStorage` apenas por `auth-storage.ts`; o interceptor de
  request injeta `Authorization: Bearer <token>` quando existe sessão válida.
- **401:** em rotas que não sejam `/login` nem `/auth/*`, a sessão é limpa e o
  navegador vai para `/login?returnTo=<rota-atual>`, preservando o destino.
- **Erros de API:** use `getApiErrorMessage(error, fallback)` de
  `frontend/src/lib/api-error.ts` antes de exibir toast/mensagem inline.
- **Segurança:** nunca logue `config.headers`; a API devolve mensagens genéricas
  para erros 500 (ADR-024).

## Convenções para novos serviços

```ts
import { api } from '@/services/api';

export async function getExemplo(): Promise<Exemplo> {
  const { data } = await api.get<{ success: true; data: Exemplo }>('/exemplo');
  return data.data;
}
```

Chamadas ficam em `src/features/<dominio>/services/*.service.ts` e são consumidas
por hooks React Query — nunca diretamente por componentes de página.

## Related Documents

- [Arquitetura do frontend](frontend-architecture.md)
- [Autenticação](authentication.md)
- [API](../10-api.md)
