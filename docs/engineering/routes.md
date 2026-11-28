---
title: Routes Configuration
description: Mapeamento das rotas do frontend e do backend do LIA.
area: engineering
tags: [engineering, routes]
used-by: [development, review]
priority: medium
last-reviewed: 2026-11-27
---

# Routes Configuration

- **Biblioteca de Roteamento:** `react-router-dom` (instalada e em uso)
- **Router principal:** `frontend/src/app/router.tsx`
- **Guard de autenticação:** `frontend/src/components/routes/protected-route.tsx`
- **Guard de recrutador:** `frontend/src/components/routes/recruiter-route.tsx`
- **Layouts:** `frontend/src/components/layout/public-layout.tsx` e `app-layout.tsx`

---

## Rotas públicas (frontend)

| Rota | Página | Observações |
|------|--------|-------------|
| `/` | `public-feed.page.tsx` | Feed público de oportunidades |
| `/opportunities/:id` | `opportunity-detail.page.tsx` | Detalhe, candidatura e contato |
| `/login` | `login.page.tsx` | Login com `returnTo` validado |
| `/register` | `register.page.tsx` | Cadastro de WORKER/RECRUITER |
| `/forgot-password` | `forgot-password.page.tsx` | Recuperação de senha |
| `/reset-password` | `reset-password.page.tsx` | Nova senha via token opaco |
| `/certificates/:code` | `certificate-public.page.tsx` | Verificação pública de certificado |

## Rotas protegidas (frontend)

Todas usam `ProtectedRoute`, que valida a sessão no bootstrap (`GET /auth/me`) e preserva `returnTo`.

| Rota | Página | Restrição |
|------|--------|-----------|
| `/dashboard` | `dashboard.page.tsx` | — |
| `/profile` | `profile.page.tsx` | — |
| `/applications` | `my-applications.page.tsx` | WORKER |
| `/learning` | `learning-catalog.page.tsx` | — |
| `/learning/:id` | `course-detail.page.tsx` | — |
| `/opportunities/new` | `new-opportunity.page.tsx` | RECRUITER |
| `/opportunities/:id/applications` | `opportunity-applications.page.tsx` | RECRUITER (autor) |

## Rotas da API (backend)

A lista completa e atualizada está em [10-api.md](../10-api.md). Resumo dos grupos:

- **Auth:** `/register`, `/login`, `/auth/me`, `/auth/logout`, `/auth/forgot-password`, `/auth/reset-password`
- **Oportunidades:** `/opportunities`, `/opportunities/:id`, `/opportunities/mine`, `/opportunities/recommended`, `/opportunities/:id/apply`, `/opportunities/:id/applications`
- **Perfis:** `/profile/worker`, `/profile/recruiter`
- **Candidaturas:** `/applications/mine`, `/applications/:id/status`, `/applications/:id/withdraw`
- **Aprendizado:** `/courses`, `/courses/:id`, `/learning/recommended`, `/learning/mine`, `/learning/...`, `/certificates/:code`
- **Conta:** `/account/data`, `/account/delete`
- **Operações:** `/health`
