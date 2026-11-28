---
title: ADR Index
description: Índice programático das decisões arquiteturais registradas.
area: architecture
tags: [index, architecture]
used-by: [development, review, debug, analysis]
priority: critical
last-reviewed: 2026-11-28
---

# ADR Index

Legenda: `Accepted` = vigente; `Proposed` = proposta não implantada; `Superseded` = substituída (ver última coluna).

| Identificador | Título | Resumo | Status | Substituída por |
|---|---|---|---|---|
| ADR-001 | [ADR-001 - Adoção de uma Stack JavaScript/TypeScript Full Stack](./ADR-001-tech-stack.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-002 | [ADR-002 - PostgreSQL como banco de dados principal](./ADR-002-postgresql.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-003 | [ADR-003 - Node.js como tecnologia de Backend](./ADR-003-nodejs.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-004 | [ADR-004 - React Native como tecnologia Mobile](./ADR-004-react-native.md) | Documento de architecture do projeto LIA. | Proposed | Mobile fora do MVP web |
| ADR-005 | [ADR-005 - Arquitetura em camadas e separação de responsabilidades](./ADR-005-clean-architecture.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-006 | [ADR-006 - Estratégia inicial de autenticação](./ADR-006-authentication.md) | Documento de architecture do projeto LIA. | Superseded | ADR-019 |
| ADR-007 | [ADR-007 - Escopo inicial do MVP](./ADR-007-mvp-scope.md) | Documento de architecture do projeto LIA. | Superseded | Roadmap v2 |
| ADR-008 | [ADR-008 - Estrutura de pastas do projeto](./ADR-008-folder-structure.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-009 | [ADR-009 - Fluxo de trabalho com Git](./ADR-009-git-workflow.md) | Documento de architecture do projeto LIA. | Superseded | ADR-022 |
| ADR-010 | [ADR-010 - Design System inicial](./ADR-010-design-system.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-011 | [ADR-002 - Adequação ao Prisma 7](./ADR-011-prisma.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-012 | [ADR-012 - Fastify como Framework HTTP](./ADR-012-fastify.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-013 | [ADR-013 - Estratégia de Hash de Senhas](./ADR-013-password-hash.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-014 | [ADR-014 - Frontend Stack](./ADR-014-frontend-stack.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-015 | [ADR-015 - Design System Foundation](./ADR-015-design-system.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-016 | [ADR-016 - Estratégia de Data Fetching](./ADR-016-data-fetching.md) | Documento de architecture do projeto LIA. | Accepted | — |
| ADR-017 | [ADR-017 - Authentication Session Strategy](./ADR-017-authentication-session-strategy.md) | Documento de architecture do projeto LIA. | Superseded | ADR-019 |
| ADR-018 | [ADR-018 - User Identity and Capability Model](./ADR-018-user-capability-model.md) | Documento de architecture do projeto LIA. | Proposed | Fora do escopo do MVP |
| ADR-019 | [ADR-019 — Revisão da estratégia de sessão](./ADR-019-session-strategy-revision.md) | Bearer JWT em localStorage com revogação por jti e tokenVersion. | Accepted | — |
| ADR-020 | [ADR-020 — Papel ADMIN e governança da plataforma](./ADR-020-admin-role.md) | Papel ADMIN transitório, restrito à governança, nunca atribuível no cadastro. | Accepted | — |
| ADR-021 | [ADR-021 — Bootstrap seguro do primeiro ADMIN](./ADR-021-admin-bootstrap.md) | Bootstrap operacional do primeiro ADMIN por script idempotente. | Accepted | — |
| ADR-022 | [ADR-022 — `develop` como branch de integração](./ADR-022-git-develop.md) | develop como branch de integração; main reservada para releases. | Accepted | — |
| ADR-023 | [ADR-023 — Índice de conhecimento determinístico para RAG](./ADR-023-knowledge-index.md) | Índice determinístico de documentos para RAG com checagem no CI. | Accepted | — |
| ADR-024 | [ADR-024 - Endurecimento de segurança da API](./ADR-024-api-security-hardening.md) | Rate limit, headers, CORS fail-fast, erros sem vazamento e reset atômico. | Accepted | — |
| ADR-025 | [ADR-025 - Banco local efêmero para desenvolvimento](./ADR-025-local-database.md) | PGlite local com protocolo Postgres; produção continua em PostgreSQL real. | Accepted | — |

---

## Related Documents

- [Documentation Index](../README.md)
- [Context Map](../context-map.yaml)
- [Repository Manifest](../repository-manifest.yaml)
