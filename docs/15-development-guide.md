---
title: Guia de desenvolvimento do LIA
description: Dia 1, convenções de código e checklist de entrega para novos agentes e desenvolvedores
area: development
tags: [development, onboarding, workflow]
used-by: [development, review, analysis]
priority: high
last-reviewed: 2026-11-28
---

# Guia de desenvolvimento

## Dia 1

1. Leia `AGENTS.md` (raiz), `backend/AGENTS.md`, `frontend/AGENTS.md` e
   `docs/STATUS.md`.
2. Clone e entre em `develop`:
   `git checkout develop && git pull --ff-only`.
3. Siga o [runbook](13-runbook.md) para subir API + frontend.
4. Rode a validação baseline:

```sh
cd backend && DATABASE_URL='postgresql://user:password@localhost:5432/lia' npx prisma generate \
  && npm run lint && npm test && npm run build
cd ../frontend && npm run lint && npm test && npm run build
cd .. && node scripts/build-knowledge-index.mjs --check
```

Sem PostgreSQL/Docker na máquina, substitua o comando do backend por
`cd backend && npm run dev:local` (banco PGlite efêmero + migrações + seed +
API). Veja o [runbook](13-runbook.md) e a ADR-025.

## Como entregar uma mudança

1. Confira a epic/issue relacionada e as ADRs vigentes no
   [índice de decisões](decisions/INDEX.md).
2. Crie branch semântica a partir de `develop`:
   `feature/`, `fix/`, `docs/`, `security/`, `test/`, `refactor/`.
3. Implemente code + testes + documentação na mesma branch.
4. Valide com os comandos acima; corrija tudo antes de commitar.
5. Commit convencional: `tipo(escopo): descrição`.
6. Push autenticado, PR contra `develop`, squash merge com `(#N)` no título.
7. Volte a `develop`, pull ff-only, atualize `docs/STATUS.md` e o índice RAG.

## Onde mexer

| Tarefa | Local |
|---|---|
| Regra de negócio | `backend/src/shared/<dominio>/` + `.test.ts` |
| Endpoint | `backend/src/presentation/routes` + `controllers` + `server.ts` |
| Persistência | `backend/prisma/schema.prisma` + migração nova |
| Tela | `frontend/src/features/<dominio>/pages` + `src/app/router.tsx` |
| Navegação | `frontend/src/components/layout/` |
| Decisão | `docs/decisions/ADR-0xx-*.md` + `INDEX.md` |
| Estado do projeto | `docs/STATUS.md` |

## Padrões obrigatórios

- Backend: schemas Fastify com `additionalProperties: false`; autorização com
  `requireUser`/`requireAnyUser`; sucesso `{ success, data }`, erro
  `{ success: false, message }`.
- Frontend: React Query com chaves em array; estados de loading/erro/vazio; UI
  pt-BR e acessível; sem `dangerouslySetInnerHTML`.
- Segurança: consulte a skill `lia-security` e `docs/18-security.md`.
- UX: consulte a skill `lia-ux`.
- Documentação: rode `node scripts/build-knowledge-index.mjs` após qualquer
  alteração em Markdown.

## Definição de pronto

- [ ] Validação local passou (backend e frontend).
- [ ] Testes novos cobrem a regra alterada.
- [ ] API/changelog/epic/STATUS atualizados.
- [ ] Índice RAG regenerado (`--check` passa).
- [ ] PR squash-mergeado em `develop` e issues relacionadas fechadas.

## Related Documents

- [AGENTS.md](../AGENTS.md)
- [Runbook](13-runbook.md)
- [Contribuindo](11-contributing.md)
- [Status](STATUS.md)
