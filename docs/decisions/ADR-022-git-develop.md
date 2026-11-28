---
title: ADR-022 - develop como branch de integração
description: Documento de architecture do projeto LIA.
area: architecture
tags: [architecture, git, workflow, adr-022-git-develop]
used-by: [development, review, gitops]
priority: critical
last-reviewed: 2026-11-28
---

# ADR-022 — `develop` como branch de integração

## Status

✅ Aceita — substitui a intenção pendente da [ADR-009](ADR-009-git-workflow.md)

---

## Contexto

Vários documentos antigos descrevem `main` como branch de integração, mas o
histórico real e o CI usam `develop`. Essa ambiguidade já causou issues duplicadas
e PRs com base incorreta.

---

## Decisão

- `develop` é a única branch de integração. Todo trabalho começa nela e volta a
  ela por PR (squash merge com título convencional).
- `main` é uma branch de release, defasada no estado atual; só recebe promoção
  explícita de `develop` quando houver um lançamento formal.
- Branches são semânticas (`feature/`, `fix/`, `docs/`, `security/`, `test/`).
- Nenhuma mudança é commitada diretamente em `develop` ou `main`.

---

## Consequências

- Histórico de integração previsível e documentação alinhada ao CI.
- Documentação antiga que cita `main` como base deve ser corrigida ou marcada
  como histórica.

---

## Related Documents

- [ADR-009 - Git Workflow](ADR-009-git-workflow.md)
- [Contributing](../11-contributing.md)
- [AGENTS.md](../../AGENTS.md)
