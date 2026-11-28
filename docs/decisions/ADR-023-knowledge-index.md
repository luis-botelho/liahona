---
title: ADR-023 - Índice de conhecimento determinístico para RAG
description: Documento de architecture do projeto LIA.
area: architecture
tags: [architecture, docs, rag, adr-023-knowledge-index]
used-by: [development, analysis, review]
priority: medium
last-reviewed: 2026-11-28
---

# ADR-023 — Índice de conhecimento determinístico para RAG

## Status

✅ Aceita

---

## Contexto

O repositório tem mais de cem documentos Markdown, alguns desatualizados. Uma IA
que assume o projeto precisa saber quais fontes são vigentes e não pode depender
de um export gigante e irreproduzível.

---

## Decisão

- `scripts/build-knowledge-index.mjs` (somente `node:fs`/`node:path`) gera
  `docs/ai/knowledge-index.json` e `ALL_DOCUMENTS_EXPORT.txt` a partir do
  frontmatter e dos headings dos Markdowns versionados.
- IDs são estáveis (derivados do caminho POSIX sem extensão) e chunks por heading.
- O modo `--check` recomputa e falha se os arquivos gerados divergirem; o CI
  executa essa checagem.
- `docs/STATUS.md` é o resumo de estado vigente; documentos em conflito devem
  ser corrigidos ou marcados como históricos, nunca usados como fonte primária.

---

## Consequências

- Base de conhecimento versionável, auditável e simples de ingerir em RAG.
- Qualquer mudança em docs exige rodar o gerador antes do PR.

---

## Related Documents

- [Base de conhecimento](../ai/README.md)
- [Status do projeto](../STATUS.md)
- [Repository Manifest](../repository-manifest.yaml)
