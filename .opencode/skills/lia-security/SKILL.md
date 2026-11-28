---
name: LIA Security Checklist
description: Use ao tocar em autenticação, autorização, dados pessoais, administração ou configuração de produção do LIA
---

# Checklist de segurança

## Autenticação

- JWT assinado com `JWT_SECRET >= 32`, `iss`/`aud`/`exp` validados, `jti` na
  denylist no logout e `tokenVersion` invalidado por troca de senha/papel.
- Login usa hash dummy para igualar tempo de resposta de e-mails inexistentes.
- `JWT_SECRET` aleatório (≥32) e `JWT_EXPIRES_IN` em `15m|1h|1d`; placeholders
  publicados são rejeitados no startup.
- Reset de senha usa token opaco de 64 hex, consumo atômico, apenas um token
  válido por usuário, sem token em log e `devToken` só com flag explícita.
- Rate limit global 100/min e 5/15 min em rotas de auth (`authRateLimitKey`).

## Autorização

- Toda rota protegida usa `requireUser`/`requireAnyUser`; nunca confie apenas no
  frontend. Em `/admin/*`, exija `ADMIN` e bloqueie auto alteração/exclusão e a
  remoção do último administrador.
- Recursos de Outros usuários (oportunidades, candidaturas, avaliações) exigem
  checagem de posse antes de mutar.

## Dados e infraestrutura

- Schemas Fastify com `additionalProperties: false` e limites de tamanho.
- Nunca retorne `password` ou tokens; use `select` explícito em rotas públicas.
- WhatsApp exige `whatsappOptIn` e `notifyByWhatsapp`; perfil público do worker
  exige `whatsappOptIn` **e** `discoverableByRecruiters`; contato do recrutador em
  oportunidade exige `whatsappOptIn`. Números são mascarados em logs.
- LGPD: novos dados pessoais entram em `GET /account/data` e na cascata de
  `POST /account/delete`, sem incluir terceiros.
- Produção: `FRONTEND_URL` obrigatória no CORS (fail-fast); headers de segurança
  e error handler genérico para 500.
- Bootstrap de ADMIN apenas por `npm run db:bootstrap-admin` (ADR-021).
- Nenhum segredo no repositório; valores sensíveis somente via ambiente.

## Validação

Rode `npm run lint && npm test && npm run build` no backend e use o agente
`lia-security` para uma auditoria somente leitura quando a mudança for sensível.
