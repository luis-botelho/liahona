---
title: Diretrizes do frontend
description: Convenções vigentes de rotas, estado, formulários e acessibilidade do frontend LIA
area: engineering
tags: [frontend, guidelines, accessibility]
used-by: [development, review]
priority: high
last-reviewed: 2026-11-28
---

# Frontend Guidelines

- **Stack:** React 19, Vite, TypeScript, Tailwind CSS 4, Base UI, React Query 5,
  Axios, react-hook-form + Zod, React Router 7.
- **Rotas:** `frontend/src/app/router.tsx` (rotas públicas + `ProtectedRoute` +
  catch-all `*`). Não existe `src/app/routes.tsx`.
- **HTTP:** `frontend/src/services/api.ts`; serviços por feature em
  `src/features/<dominio>/services/*.service.ts`.
- **Estado de servidor:** React Query com chaves em array; invalide após mutações.
- **Estado local:** `useState` para UI; Context apenas para cross-cutting (auth/tema).
- **Formulários:** `react-hook-form` + Zod; erros inline com `aria-invalid`,
  `aria-describedby` e `role="alert"`; toasts para resultados de mutação.
- **Acessibilidade:** UI em pt-BR, `<h1>` por página, skip link nos layouts, foco
  gerenciado em rotas/modais, labels associados, estados de loading/erro/vazio
  anunciados (`role="status"`/`role="alert"`).
- **URLs externas/avatar:** valide com `src/lib/safe-url.ts` e use
  `rel="noopener noreferrer"`.
- **Proibido:** `dangerouslySetInnerHTML`, ler token fora de `auth-storage.ts`,
  chamar Axios diretamente em componentes.

## Estrutura de feature

```text
src/features/<dominio>/
  types/       interfaces do domínio
  schemas/     validação Zod
  services/    chamadas HTTP
  hooks/       React Query
  components/  UI reutilizável da feature
  pages/       páginas registradas no router
```

## Related Documents

- [Arquitetura do frontend](frontend-architecture.md)
- [HTTP client](http-client.md)
- [Rotas](routes.md)
- [Guia de desenvolvimento](../15-development-guide.md)
