---
title: Mapa de rotas do frontend
description: Rotas realmente registradas no roteador do LIA
area: development
tags: [frontend, routes, development]
used-by: [development, review, debug]
priority: high
last-reviewed: 2026-11-28
---

# Rotas do frontend

Fonte: `frontend/src/app/router.tsx`.

## Públicas

- `/` — mural de oportunidades
- `/opportunities/:id` — detalhe da oportunidade
- `/search` — busca de oportunidades e profissionais
- `/users/:userId/reviews` — perfil público e avaliações
- `/login`, `/register`, `/forgot-password`, `/reset-password`
- `/certificates/:code` — certificado verificável
- `/privacy` — privacidade e dados: explicação pública; ações de exportar/excluir exigem sessão

## Protegidas (layout autenticado)

- `/dashboard`
- `/recruiter`, `/recruiter/profile` — somente `RECRUITER`; reaproveitam dashboard e perfil reais
- `/profile` — perfis de trabalhador/recrutador, avatar e privacidade
- `/notifications` — central de notificações
- `/opportunities/new`, `/opportunities/:id/edit`
- `/applications`, `/opportunities/:id/applications`
- `/learning`, `/learning/:courseId`
- `/admin` — somente `ADMIN` (usuários, publicações, configurações, indicadores)

## Convenções

- `ProtectedRoute` verifica sessão; autoridade real está no backend.
- Login/registro preservam `returnTo` para voltar à página de origem.
- Link externo sempre com `rel="noopener noreferrer"`.
- No mobile, o mural abre prévia em bottom sheet (`GET /opportunities/:id`) antes
  de navegar para o detalhe; as cascas pública e workspace têm navegação inferior.

## Related Documents

- [API](../../10-api.md)
- [UX checklist](../../../.opencode/skills/lia-ux/SKILL.md)
