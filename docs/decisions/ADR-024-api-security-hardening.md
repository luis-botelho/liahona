---
title: ADR-024 - Endurecimento de segurança da API
description: Documento de architecture do projeto LIA.
area: architecture
tags: [architecture, security, api, adr-024-api-security-hardening]
used-by: [development, review, operations]
priority: high
last-reviewed: 2026-11-28
---

# ADR-024 — Endurecimento de segurança da API

## Status

✅ Aceita

---

## Contexto

A auditoria de segurança pré-release encontrou lacunas concentradas em segredo
JWT, recuperação de senha, ausência de throttling, exposição de erros e CORS
reflexivo. O MVP já tinha autorização e uso do Prisma corretos; o objetivo foi
fechar os caminhos de escalonamento sem mudar o modelo de autenticação da
ADR-019.

---

## Decisão

1. **Segredo JWT:** `JWT_SECRET` aleatório com ≥32 caracteres; placeholders
   publicados e valores repetidos são rejeitados no startup. `JWT_EXPIRES_IN`
   limitado a `15m`, `1h`, `1d`.
2. **CORS:** em produção, `FRONTEND_URL` é obrigatório; em desenvolvimento,
   allowlist fixa `http://localhost:5173`. Nunca `origin: true`.
3. **Rate limiting:** `@fastify/rate-limit` global (100 req/min por IP) e 5
   requisições/15 min em `/register`, `/login`, `/auth/forgot-password` e
   `/auth/reset-password`, com chave `IP + hash(endereço normalizado)`. O hook é
   `preValidation` — em `onRequest` (padrão do plugin) o body ainda não existe e
   todos os usuários atrás do mesmo IP compartilhariam a mesma chave.
4. **Headers de segurança:** `nosniff`, `X-Frame-Options: DENY`,
   `Referrer-Policy: no-referrer`, `Permissions-Policy`, CSP restritiva para API
   JSON e HSTS em produção.
5. **Erros:** handler único registra o erro completo no servidor e devolve apenas
   mensagem genérica para status ≥500; erros 4xx preservam mensagem de validação.
6. **Recuperação de senha:** token nunca aparece em log; `devToken` exige
   `ENABLE_DEV_RESET_TOKEN=true` e `NODE_ENV !== production`; pedido anterior é
   invalidado; consumo do token é atômico (`updateMany` condicional em transação)
   e todos os tokens pendentes do usuário são marcados como usados; `tokenVersion`
   é incrementado.
7. **Dados pessoais:** WhatsApp do recrutador exige `whatsappOptIn`; telefone é
   mascarado em logs; exportação LGPD não inclui e-mail de terceiros.
8. **Higiene:** limites explícitos de body (64 KiB) e parâmetro (100), validação
   do `x-request-id`, limpeza oportunística de tokens expirados no logout e logs
   de auditoria nas ações ADMIN.
9. **Dependências:** Fastify, `@fastify/jwt`, Prisma e `@fastify/rate-limit`
   atualizados; `fastify-plugin` declarado explicitamente; CI falha em advisories
   `critical`.

---

## Consequências

### Positivas

- Caminhos de força bruta, enumeração e takeover por log de recuperação fechados.
- Respostas de erro previsíveis e sem detalhes internos.
- Consentimento de contato do recrutador passa a ser explícito.

### Custos

- Ambientes precisam definir `FRONTEND_URL` e `JWT_SECRET` forte antes de subir.
- Testes locais de reset exigem `ENABLE_DEV_RESET_TOKEN=true`.
- Restam 3 advisories `high` na cadeia de ferramentas Prisma 7 (não exposta como
  serviço); monitorar atualizações upstream.

---

## Alternativas consideradas

- **Helmet completo:** descartado para evitar dependência adicional; os headers
  necessários para uma API JSON são aplicados diretamente.
- **Downgrade do Prisma 6.12:** descartado; exigiria reescrita do cliente gerado
  e do adaptador, com risco maior que o benefício.

---

## Related Documents

- [ADR-019 - Session Strategy Revision](ADR-019-session-strategy-revision.md)
- [Runbook](../13-runbook.md)
- [Security checklist](../18-security.md)
