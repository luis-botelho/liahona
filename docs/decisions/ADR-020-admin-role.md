---
title: ADR-020 - Admin Role and Platform Governance
description: Documento de architecture do projeto LIA.
area: architecture
tags: [architecture, adr-020-admin-role]
used-by: [development, review, analysis]
priority: medium
last-reviewed: 2026-11-27
---

# ADR-020 — Papel ADMIN e governança da plataforma

## Status

✅ Aceita

---

## Contexto

A [ADR-018](ADR-018-user-capability-model.md) propõe modelar capacidades do ecossistema através de perfis, mantendo `User.role` como uma transição temporária (`WORKER | RECRUITER`).

O EPIC-007 exige, no MVP, operações de governança que não são capacidades de negócio: gerenciar usuários, modificar publicações e alterar configurações globais. Expô-las a qualquer usuário autenticado violaria o princípio de menor privilégio, e criar um perfil `AdminProfile` anteciparia a decisão da ADR-018 sem necessidade.

---

## Decisão

Adicionar `ADMIN` ao enum transitório `UserRole`, com as seguintes restrições:

- **Nunca** é aceito em `/register`: a promoção acontece apenas por outro administrador autenticado via `PATCH /admin/users/:id/role`.
- Todas as rotas `/admin/*` exigem `role === ADMIN` no backend; o frontend apenas esconde a navegação, sem conferir autorização.
- Um administrador não pode alterar ou excluir a própria conta, e a plataforma mantém sempre ao menos um `ADMIN`.
- Alterar o papel de um usuário incrementa `tokenVersion`, revogando imediatamente sessões emitidas com o papel anterior.
- Configurações globais ficam em `PlatformSetting`, com chaves fixas e validação no backend (`platformName`, `supportEmail`, `maintenanceMode`).

`ADMIN` é um papel operacional **temporário**, não uma capacidade de negócio. Quando a ADR-018 for executada, a autorização administrativa deverá migrar para um mecanismo separado de permissões.

---

## Consequências

### Positivas

- Governança administrativa disponível no MVP sem alterar o modelo de perfis.
- Escalonamento de privilégio impossível pelo cadastro público.
- Mudança de papel revoga sessões antigas, evitando tokens com papel desatualizado.

### Custos

- `UserRole` continua acoplado à autorização até a migração prevista na ADR-018.
- Operações administrativas destrutivas dependem de confirmação na interface e de auditoria futura (fora do escopo do MVP).

---

## Related Documents

- [ADR-018 - User Identity and Capability Model](ADR-018-user-capability-model.md)
- [ADR-006 - Authentication](ADR-006-authentication.md)
- [EPIC-007 - Administração e Governança](../epics/EPIC-007-administration.md)
- [API](../10-api.md)
