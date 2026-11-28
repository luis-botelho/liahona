---
title: Frontend Architecture — Data Flow
description: Fluxo real de dados e isolamento de camadas do frontend LIA
area: engineering
tags: [frontend, architecture, data-flow]
used-by: [development, review, analysis]
priority: high
last-reviewed: 2026-11-28
---

# Frontend Architecture — Data Flow

Caminhos são relativos a `frontend/`. Fonte de verdade: `src/app/router.tsx`,
`src/contexts/auth-context.tsx` e `src/services/api.ts`.

## Fluxo de vida do dado

`Page → Form (react-hook-form) → Zod → Hook (React Query) → Service → api.ts (Axios) → Backend → UI`

1. **Page** — `src/features/<dominio>/pages/*.page.tsx` monta o container e os providers.
2. **Form** — `src/features/<dominio>/components/*-form.tsx` com `react-hook-form`.
3. **Validação** — schemas em `src/features/<dominio>/schemas/*.schema.ts` (Zod);
   erros aparecem inline com `aria-invalid`/`aria-describedby` e `role="alert"`.
4. **Hook** — `src/features/<dominio>/hooks/use-*.ts` encapsula queries/mutações com
   chaves em array e invalidação de cache.
5. **Service** — `src/features/<dominio>/services/*.service.ts` concentra chamadas HTTP.
6. **HTTP client** — `src/services/api.ts` injeta `Bearer` e trata 401 preservando `returnTo`.
7. **Backend** — Fastify em `:3333` (`VITE_API_URL` aponta para outra origem quando configurado).
8. **UI** — estados `isPending`/`isError`/`data` com componentes acessíveis
   (`src/components/ui/query-state.tsx`, toasts do Sonner).

## Isolamento

- **Permitido instanciar `api`:** apenas `src/features/**/services/*.service.ts`,
  `src/contexts/auth-context.tsx` e helpers que fazem chamadas explícitas.
- **Proibido:** componentes de UI chamando Axios diretamente ou lendo o token do
  `localStorage` — isso é responsabilidade de `src/services/auth-storage.ts` e do interceptor.
- **Rotas:** declaradas em `src/app/router.tsx`, com `ProtectedRoute` para áreas autenticadas.

## Related Documents

- [Guia de desenvolvimento](../15-development-guide.md)
- [HTTP client](http-client.md)
- [Autenticação](authentication.md)
- [Status do projeto](../STATUS.md)
