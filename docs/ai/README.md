---
title: Base de conhecimento do LIA para RAG
description: Como gerar e consumir o índice determinístico de documentos do repositório
area: knowledge
tags: [rag, knowledge, ai]
used-by: [development, analysis, review]
priority: high
last-reviewed: 2026-11-28
---

# Base de conhecimento (RAG)

Este diretório é gerado automaticamente. Não edite `knowledge-index.json` à mão.

## Gerar

Na raiz do repositório:

```sh
node scripts/build-knowledge-index.mjs          # regenera índice + export
node scripts/build-knowledge-index.mjs --check  # falha se estiver desatualizado
```

Saídas:

- `knowledge-index.json` — documentos com `id`, `path`, `title`, `description`,
  `area`, `tags`, `usedBy`, `priority`, `lastReviewed`, `status` e `sections`
  (cada seção com ID estável, heading e excerpt).
- `ALL_DOCUMENTS_EXPORT.txt` (na raiz) — corpus concatenado, legível por humano.

## Como consumir

1. Use `docs/STATUS.md` como resumo de estado vigente.
2. Para perguntas específicas, ingira os `sections` do índice; cada chunk traz
  `path` e `id` — cite-os na resposta.
3. Respeite `status`: `implemented` (vigente), `planned` (proposta),
   `superseded` (substituída), `reference` (documentação de apoio).
4. ADRs com `Superseded by` no corpo não devem ser usadas como fonte primária;
   consulte o [índice de ADRs](../decisions/INDEX.md).

## Regras de conteúdo

- Todo Markdown relevante deve ter frontmatter com `title`, `description`,
  `area`, `tags`, `used-by`, `priority` e `last-reviewed`.
- IDs são derivados do caminho POSIX sem extensão; renomear um arquivo muda o ID.
- O CI executa `--check`: mudanças em docs sem regenerar o índice falham o build.

## Related Documents

- [ADR-023](../decisions/ADR-023-knowledge-index.md)
- [Status](../STATUS.md)
- [AGENTS.md](../../AGENTS.md)
