---
title: Fluxo Git do LIA
description: Fluxo operacional de entrega com develop, PRs e squash merge
area: development
tags: [git, workflow]
used-by: [development, review]
priority: high
last-reviewed: 2026-11-28
---

# Fluxo Git

```text
develop ──> branch semântica ──> PR ──> squash merge em develop ──> develop
                                             │
                                             └──> main (somente em release)
```

## Passo a passo

```sh
git checkout develop
git pull --ff-only
git checkout -b feature/minha-entrega

# implementar, testar, documentar
git add -A
git commit -m "feat(escopo): descrição"

# push autenticado; abrir PR contra develop
# após squash merge:
git checkout develop
git pull --ff-only
```

## Regras

- Uma entrega por branch; mudanças pequenas e coesas.
- PR descreve o que mudou, como validar e quais documentos foram atualizados.
- Título do squash: `tipo(escopo): descrição (#N)`.
- Se o push HTTPS pedir usuário, use GitHub CLI autenticado ou credential helper
  com `x-access-token`; nunca comite tokens.

## Related Documents

- [Estratégia de branches](branch-strategy.md)
- [ADR-022](../decisions/ADR-022-git-develop.md)
- [Guia de desenvolvimento](../15-development-guide.md)
