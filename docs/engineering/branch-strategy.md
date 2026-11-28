---
title: Estratégia de branches
description: Política vigente de branches, commits e PRs do LIA (ADR-022)
area: development
tags: [git, workflow, development]
used-by: [development, review]
priority: critical
last-reviewed: 2026-11-28
---

# Estratégia de branches

**Documento histórico atualizado em 28/11/2026.** A política antiga baseada em
`main` como integração foi substituída pela [ADR-022](../decisions/ADR-022-git-develop.md).

- `develop`: branch de integração; CI roda nela e em PRs contra ela.
- `main`: branch de release, atualmente defasada; não recebe trabalho direto.
- Branches de trabalho: `feature/`, `fix/`, `docs/`, `security/`, `test/`,
  `refactor/`, `chore/`, sempre criadas a partir de `develop`.
- Commits: Conventional Commits (`tipo(escopo): descrição`).
- PR: contra `develop`, squash merge com título convencional e `(#N)`.
- Nunca: commit direto em `develop`/`main`, push force, rebase de branch já publicada.

## Checklist de PR

- [ ] lint + testes + build passaram no backend e no frontend.
- [ ] documentação e ADRs afetados atualizados.
- [ ] `node scripts/build-knowledge-index.mjs` executado se houve mudança em docs.
- [ ] descrição explica o valor e referencia a epic/issue atendida.

## Related Documents

- [ADR-022](../decisions/ADR-022-git-develop.md)
- [Git flow](git-flow.md)
- [AGENTS.md](../../AGENTS.md)
