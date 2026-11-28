---
name: LIA Knowledge / RAG
description: Use ao atualizar documentação ou quando precisar gerar/consultar o índice de conhecimento do LIA para RAG
---

# Base de conhecimento

O repositório mantém um índice determinístico e pronto para RAG em
`docs/ai/knowledge-index.json` e um corpus concatenado em
`ALL_DOCUMENTS_EXPORT.txt`. Ambos são gerados por:

```sh
node scripts/build-knowledge-index.mjs
node scripts/build-knowledge-index.mjs --check  # CI: falha se desatualizado
```

## Regras

- Cada documento precisa de frontmatter com `title`, `description`, `area`,
  `tags`, `used-by`, `priority` e `last-reviewed`.
- O índice usa IDs estáveis derivados do caminho do arquivo e uma seção por
  heading; cite sempre `path` + `section` ao responder perguntas.
- Depois de **qualquer** mudança em `docs/**`, `README.md` ou `AGENTS.md`, rode
  o gerador e commite os arquivos gerados.
- ADRs superadas devem dizer explicitamente qual ADR as substitui (ex.: ADR-019
  substitui a ADR-017).
- `docs/STATUS.md` é o resumo de estado: atualize-o antes de cada entrega.
