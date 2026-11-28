---
title: LIA — Status Atual
description: Snapshot operacional do projeto para agentes de IA e desenvolvedores
area: product
tags: [status, handoff, operations]
used-by: [development, review, debug, analysis]
priority: critical
last-reviewed: 2026-11-28
---

# LIA — Status Atual

> Atualizado em 28/11/2026. Esta é a primeira leitura obrigatória antes de
> qualquer mudança. Em caso de conflito, código + STATUS vencem documentos antigos.

## Resumo

- **Branch de integração:** `develop` (ADR-022). `main` está defasada e não recebe
  trabalho direto.
- **Estado do MVP:** completo. Todas as 9 epics marcadas como implementadas em
  `docs/epics/`. Issues #1–#12, #25 e #30 fechadas com evidência.
- **Backend:** Fastify 5 + Prisma 7 + PostgreSQL; **74 testes**, lint e build OK.
- **Frontend:** React + Vite + React Query; **17 testes**, lint e build OK.
  Correções de UX/acessibilidade aplicadas e validadas.
- **Última entrega integrada em `develop`:** PR #64 —
  `docs: add frontend redesign briefing (#64)`.
- **State:** PRs #61 a #64 mergeados em `develop`; sem trabalho em andamento.
  A linha de base do MVP anterior é `cd121f1` (#60).

## Entregas recentes em `develop`

| PR | Escopo |
|----|--------|
| #52 | Sessão: `jti`, `tokenVersion`, `/auth/me`, recuperação de senha (ADR-019) |
| #53 | Busca de oportunidades e profissionais + `/search` |
| #54 | Ciclo de vida de oportunidades e pipeline de candidaturas |
| #55 | Avaliações verificadas e perfil público |
| #56 | Central de notificações e preferências |
| #57 | Governança `ADMIN` (ADR-020) |
| #58 | Indicadores `/admin/metrics`, health e `requestId` |
| #59 | Foto de perfil por URL e detalhes do perfil público |
| #60 | Sincronização final de documentação |
| #61 | Handoff para IA, ADR-021 a ADR-024, segurança/UX e CI com Postgres |
| #62 | Correção da chave do rate limit, logs ADMIN e Vitest 5 no backend |
| #63 | Sincronização final do STATUS e índice RAG |
| #64 | Briefing de frontend para redesenho da interface |

## Entregas #61 a #64 (mergeadas em `develop`)

- **Handoff para IA:** `AGENTS.md` (raiz/backend/frontend), `.opencode/` com
  agentes, comandos e skills, `docs/STATUS.md`, `docs/13-runbook.md`,
  `docs/15-development-guide.md`, `docs/ai/` e gerador determinístico
  `scripts/build-knowledge-index.mjs`.
- **Bootstrap ADMIN (ADR-021):** `npm run db:bootstrap-admin`, seed demo com
  `admin@liahona.app`, seed bloqueado fora de `NODE_ENV=development`.
- **Briefing de frontend:** `docs/frontend-brief.md` reúne essência, personas,
  rotas obrigatórias, direção visual, regras de acessibilidade/consentimento,
  restrições técnicas e um prompt resumido para redesenhar a interface.
- **Segurança (ADR-024):** segredo JWT validado (placeholder rejeitado),
  `JWT_EXPIRES_IN` restrito, rate limit global e em auth (5/15 min por IP+e-mail),
  headers de segurança, CORS obrigatório em produção, error handler que não vaza
  detalhes de erro, reset de senha atômico e com token único, `devToken` só com
  flag explícita, limpeza de tokens expirados, consentimento de WhatsApp para
  recrutadores, audit logs de ações ADMIN e dependências atualizadas.
- **CI:** jobs de docs (`--check`), auditoria de dependências (backend critical;
  frontend high) e integração com Postgres efêmero (migrate + seed + bootstrap + `/health`).
- **UX/acessibilidade:** `lang`/título pt-BR, tipografia em camada base, skip link e
  foco por rota, `<h1>` real por página, erros inline anunciados, modal com Escape e
  foco, confirmação de ações destrutivas, validação de URLs externas/avatar, rota
  404, estados de carregamento/erro/vazio, ADMIN sem links de WORKER e consentimento
  de WhatsApp do recrutador no formulário de perfil.

## Decisões vigentes

- **ADR-019** — Bearer JWT em `localStorage` com revogação por `jti`/`tokenVersion`.
- **ADR-020** — Papel `ADMIN` transitório para governança; nunca aceito no cadastro.
- **ADR-021** — Bootstrap seguro do primeiro ADMIN.
- **ADR-022** — `develop` como branch de integração.
- **ADR-023** — Índice de conhecimento determinístico para RAG.
- **ADR-024** — Endurecimento de segurança da API.
- **ADR-018** — Modelo de capacidades: proposta, **não implementada**.
- ADR-017 e ADR-009 foram substituídas; consulte `docs/decisions/INDEX.md`.

## O que NÃO foi validado localmente

- **Integração com PostgreSQL:** não há banco/Docker no ambiente local; o novo job
  `integration` do CI cobre migrations/seed/bootstrap.
- **Envio real de WhatsApp/e-mail:** modo simulado; exige credenciais e provedor.
- **Deploy:** `docs/19-deployment.md` descreve o fluxo desejado; não existe workflow
  de deploy no GitHub Actions ainda.
- **`npm audit` do backend:** 3 advisories `high` restantes são da cadeia de
  ferramentas Prisma 7 (`@prisma/config`/`effect`), que é dependência runtime de
  `@prisma/client` 7 e não é expedida como serviço; nenhum advisory `critical`.
- **`npm audit` do frontend:** 0 `high`/`critical`; restam 4 `moderate` monitorados.
- **`npm audit` do backend:** 0 `critical`; restam 3 `high` na cadeia Prisma 7.
- **Build do frontend:** único aviso restante é o tamanho do bundle principal
  (~688 kB); sem erro. Code-splitting fica como melhoria futura.

## Próximos passos priorizados

1. ~~Confirmar o job `integration` no CI com o Postgres efêmero.~~ ✅ confirmado em
   `a056aab` (migrate + seed + bootstrap idempotente + `/health`).
2. Componentes de teste com jsdom/Testing Library para formulários e modal.
3. Provedor de e-mail real para recuperação de senha (hoje simulado).
4. Registro auditável de consentimento LGPD (tabela de consentimentos).
5. Workflow de deploy com health check pós-deploy.
6. Evoluir ADR-018 (modelo de capacidades) — fora do escopo atual.

## Como validar

```sh
cd backend && DATABASE_URL='postgresql://user:password@localhost:5432/lia' npx prisma generate \
  && npm run lint && npm test && npm run build
cd ../frontend && npm run lint && npm test && npm run build
cd .. && node scripts/build-knowledge-index.mjs --check
```

## Related Documents

- [AGENTS.md](../AGENTS.md)
- [Briefing de frontend](frontend-brief.md) — essência, rotas e restrições para redesenhar a UI
- [Runbook](13-runbook.md)
- [Guia de desenvolvimento](15-development-guide.md)
- [API](10-api.md)
- [Segurança](18-security.md)
- [ADR Index](decisions/INDEX.md)
- [Base de conhecimento RAG](ai/README.md)
