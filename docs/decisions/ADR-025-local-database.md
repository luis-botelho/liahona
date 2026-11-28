---
title: ADR-025 - Banco local efêmero para desenvolvimento
description: Documento de architecture do projeto LIA.
area: architecture
tags: [architecture, database, local, pglite, adr-025-local-database]
used-by: [development, review, operations]
priority: high
last-reviewed: 2026-11-28
---

# ADR-025 — Banco local efêmero para desenvolvimento

## Status

✅ Aceita

---

## Contexto

O schema do LIA usa PostgreSQL (enums, `String[]`, índices e migrações já
aplicadas). Migrar para SQLite exigiria reescrever o schema, as migrações e as
consultas — risco desnecessário para uma necessidade apenas local. Ao mesmo
tempo, o ambiente de desenvolvimento atual não tem PostgreSQL nem Docker
utilizáveis, o que impedia login, cadastro, busca e seed de funcionarem sem um
serviço externo.

---

## Decisão

1. Manter **PostgreSQL como contrato de banco** (ADR-002), inclusive em produção.
2. Para desenvolvimento local, usar **PGlite** (PostgreSQL em WebAssembly) com o
   adaptador de socket `@electric-sql/pglite-socket`, exposto em
   `127.0.0.1:55432` com o mesmo protocolo wire do Postgres.
3. `npm run dev:local` sobe o banco efêmero em `backend/.local-db/`, injeta
   `DATABASE_URL`, aplica migrações, roda o seed demo e inicia a API na porta
   `3344` (configurável por `PORT`; o frontend segue o mesmo padrão em
   `VITE_API_URL`).
4. O segredo JWT local é gerado no primeiro `dev:local` e guardado apenas em
   `.local-db/jwt-secret` (ignorado pelo Git). Nenhum valor é versionado.
5. O backend continua lendo `DATABASE_URL`/`JWT_SECRET` por ambiente; nenhuma
   mudança de contrato de API, schema ou migração é necessária.
6. CI e produção seguem usando PostgreSQL real — a decisão é estritamente local.

---

## Consequências

### Positivas

- Fluxo completo (registro, login, busca, candidaturas, admin) validável sem
  Docker, serviços externos ou credenciais.
- Migrações e enums continuam idênticos aos de produção.
- Nenhum segredo local entra no repositório.

### Custos

- Dois novos devDependencies no backend (`@electric-sql/pglite` e
  `@electric-sql/pglite-socket`).
- PGlite é mono-processo e não substitui Postgres em carga/concorrência; serve
  apenas para desenvolvimento.
- O banco local é descartável: apagar `.local-db/` recomeça do zero.

---

## Alternativas consideradas

- **SQLite:** rejeitada por não suportar enums nem listas de primitivos do schema
  atual; exigiria migração ampla e risco de divergência com produção.
- **Postgres via Docker:** rejeitada porque Docker não está disponível neste
  ambiente local; continua válido em quem tiver o serviço.
- **Servidor Postgres remoto compartilhado:** rejeitada para manter tudo local,
  conforme pedido do produto.

---

## Related Documents

- [ADR-002 - PostgreSQL](ADR-002-postgresql.md)
- [Runbook](../13-runbook.md)
- [AGENTS.md](../../AGENTS.md)
