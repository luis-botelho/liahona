---
title: Knowledge Gaps e dívida técnica
description: Dívidas reais do MVP e registro do que já foi resolvido
area: knowledge
tags: [knowledge, technical-debt, status]
used-by: [development, review, analysis]
priority: high
last-reviewed: 2026-11-28
---

# Knowledge Gaps — estado atual

Versão anterior descrevia o projeto pré-MVP (sem roteador, sem testes, sem
interceptors). Esses itens foram **resolvidos** e não devem mais orientar decisões.
Abaixo está a dívida real que resta.

## Resolvido

| Item antigo | Situação |
|---|---|
| Biblioteca de roteamento ausente | React Router instalado; rotas em `frontend/src/app/router.tsx` |
| Nenhuma biblioteca de testes | Vitest no backend e no frontend; 74 + 17 testes aprovando |
| `auth.service.ts` órfão / `LoginPage.tsx` fora do padrão | Fluxo unificado em `features/auth` |
| Interceptors e `returnTo` ausentes | `frontend/src/services/api.ts` e `lib/return-to.ts` |
| `ProtectedRoute` ausente | `frontend/src/app/router.tsx` |
| `VITE_API_URL` não documentado | `frontend/.env.example` |
| Sem paginação/busca | `GET /search/*` e página `/search` |
| Sem avaliações/notificações/admin | PRs #55, #56 e #57 |

## Dívida real (priorizada)

1. **Bootstrap do primeiro ADMIN** — resolvido com ADR-021 e
   `npm run db:bootstrap-admin`; smoke de idempotência confirmado no CI.
2. **CI com banco de dados** — job `integration` aplica migrations, seed, bootstrap
   e smoke `/health` com Postgres efêmero; validado em `bf81f9f`.
3. **Rate limiting e headers de segurança** — implantados na ADR-024; o limitador
   roda em `preValidation` para separar e-mails no mesmo IP. Monitorar advisories
   `high` da cadeia Prisma 7 (sem `critical`).
4. **Documentação histórica** — `docs/09-database.md`, `repository-manifest.yaml`
   e `engineering/*` ainda contêm trechos do projeto inicial; `docs/STATUS.md`
   prevalece em caso de conflito.
5. **Consentimento auditável (LGPD)** — hoje são booleans; registrar
   quando/como o consentimento foi dado (ADR futura).
6. **WhatsApp real** — modo simulado; exige credenciais e provedor de e-mail
   para o reset de senha em produção.
7. **Testes de componentes (UX/a11y)** — erros inline e foco em modal já estão
   padronizados; falta jsdom/Testing Library para cobri-los com testes.

## Regra de ouro

Se um documento desta pasta contradiz `docs/STATUS.md` ou código atual, o código
e o STATUS vencem. Atualize este arquivo em vez de ignorar a divergência.

## Related Documents

- [Status](../STATUS.md)
- [ADR Index](../decisions/INDEX.md)
- [Development Guide](../15-development-guide.md)
