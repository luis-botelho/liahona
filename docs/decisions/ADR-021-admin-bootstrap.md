---
title: ADR-021 - Bootstrap seguro do primeiro ADMIN
description: Documento de architecture do projeto LIA.
area: architecture
tags: [architecture, admin, operations, adr-021-admin-bootstrap]
used-by: [development, review, operations]
priority: high
last-reviewed: 2026-11-28
---

# ADR-021 — Bootstrap seguro do primeiro ADMIN

## Status

✅ Aceita

---

## Contexto

A [ADR-020](ADR-020-admin-role.md) impede que `/register` crie administradores e
exige um `ADMIN` autenticado para promover outros usuários. Isso gera um
impasse operacional: numa instalação nova não existe administrador, e a única
saída seria alterar o banco manualmente — exatamente o que
`docs/19-deployment.md` proíbe em produção.

---

## Decisão

Fornecer um script operacional, executado **uma vez** por quem já tem acesso ao
banco: `npm run db:bootstrap-admin` (`backend/prisma/bootstrap-admin.ts`).

- `ADMIN_BOOTSTRAP_EMAIL` identifica a conta; `ADMIN_BOOTSTRAP_CONFIRM=promote-admin`
  é obrigatório para evitar execução acidental.
- Se a conta ainda não existir, `ADMIN_BOOTSTRAP_PASSWORD` é obrigatório e
  validado pela mesma regra de senha do cadastro.
- A promoção incrementa `tokenVersion`, revogando sessões com o papel antigo.
- Em produção, `ALLOW_PROD_ADMIN_BOOTSTRAP=true` é obrigatório; a operação deve
  ser registrada no log de deploy.
- O script é idempotente e nunca aceita papel via body/API.

Para desenvolvimento, `npm run db:seed` cria `admin@liahona.app` com a senha demo;
o seed é bloqueado fora de `NODE_ENV=development` e não sobrescreve papéis.

---

## Consequências

### Positivas

- Instalações novas podem habilitar governança sem escrita manual no banco.
- Promoção é explícita, auditável e revoga sessões antigas.
- Superfície de escalonamento não passa pela API pública.

### Custos

- Quem executa o script precisa de acesso ao banco — por design, é uma operação
  de operador, não de usuário.
- A senha do bootstrap pode aparecer no histórico do shell; recomenda-se variável
  de ambiente temporária e rotação imediata após o primeiro login.

---

## Related Documents

- [ADR-020 - Admin Role and Platform Governance](ADR-020-admin-role.md)
- [Runbook](../13-runbook.md)
- [API](../10-api.md)
