---
title: Security
description: Documento de product do projeto LIA.
area: product
tags: [product, 18-security]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-11-28
---

# 🔒 Security

> **Projeto:** LIA — Local Intelligence for Assistance
>
> **Versão:** 1.0.0
>
> **Status:** Ativo

---

# Objetivo

Este documento estabelece os princípios de segurança do LIA.

Segurança não será tratada como uma etapa final do desenvolvimento.

Ela fará parte do produto desde a primeira linha de código.

---

# Filosofia

A confiança da comunidade é um dos maiores ativos do LIA.

Toda decisão técnica deverá considerar a proteção dos usuários, seus dados e sua privacidade.

---

# Princípios

## Security by Design

Segurança será considerada desde o planejamento.

Nunca adicionada apenas após incidentes.

---

## Menor Privilégio

Usuários e sistemas terão apenas as permissões necessárias para executar suas funções.

---

## Defesa em Camadas

Nenhum mecanismo isolado será considerado suficiente.

A segurança será construída em múltiplas camadas.

---

## Privacidade

Coletaremos apenas os dados necessários para o funcionamento do produto.

Evitar armazenamento desnecessário de informações pessoais.

---

# Autenticação

A autenticação utilizará JWT na versão inicial do projeto.

Senhas nunca serão armazenadas em texto puro.

Sempre utilizar algoritmos seguros para hash.

---

## Validação de Dados

A validação ocorrerá em duas camadas.

Frontend:

- React Hook Form
- Zod

Backend:

- validações de domínio
- validações de persistência

A validação no frontend possui caráter de experiência do usuário.

A validação definitiva permanece no backend.

---

## Armazenamento de Senhas

Nenhuma senha será armazenada em texto puro.

O LIA utiliza Argon2id como algoritmo oficial de hash de senhas.

Motivos:

- recomendado pela OWASP;
- resistente a ataques por GPU;
- padrão moderno para novas aplicações.

A estratégia encontra-se registrada na ADR-013.

---

# Autorização

Toda operação sensível deverá validar permissões no Backend.

O Frontend nunca será responsável pela segurança da aplicação.

---

# Proteção de Dados

Dados sensíveis deverão ser protegidos durante armazenamento e transmissão.

Sempre utilizar HTTPS em ambientes públicos.

---

# Logs

Eventos importantes deverão ser registrados.

Nunca registrar:

- Senhas
- Tokens
- Dados sensíveis
- Informações pessoais desnecessárias

---

# Dependências

As bibliotecas utilizadas deverão ser mantidas atualizadas.

Dependências vulneráveis deverão ser corrigidas com prioridade.

---

# Backups

A estratégia de backup deverá ser definida antes da entrada em produção.

Recuperação deverá ser testada periodicamente.

---

# LGPD

O projeto buscará respeitar os princípios da Lei Geral de Proteção de Dados.

Sempre que possível:

- Transparência
- Consentimento
- Minimização de dados
- Direito de exclusão

---

# Incidentes

Problemas de segurança deverão ser tratados com prioridade máxima.

Sempre documentar:

- O ocorrido
- O impacto
- A correção
- As ações preventivas

---

# Evolução

Este documento será atualizado conforme novas necessidades surgirem.

Segurança é um processo contínuo.

---

# Checklist vigente (28/11/2026)

Implementado (ADR-024):

- [x] JWT com `iss`/`aud`/`exp`/`jti`/`tokenVersion` e revogação no logout
- [x] `JWT_SECRET` forte obrigatório; placeholders e valores repetidos rejeitados
- [x] `JWT_EXPIRES_IN` restrito a `15m`/`1h`/`1d`
- [x] Rate limit global (100/min) e em auth (5/15 min por IP + hash do e-mail)
- [x] CORS fail-fast em produção (`FRONTEND_URL` obrigatório)
- [x] Headers: CSP, `nosniff`, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`, HSTS
- [x] Error handler único: 500 genérico, detalhes apenas nos logs do servidor
- [x] Reset de senha atômico, token único por usuário, sem token em logs
- [x] `devToken` apenas com `ENABLE_DEV_RESET_TOKEN=true` e fora de produção
- [x] Bootstrap de ADMIN por script (ADR-021); cadastro nunca aceita `ADMIN`
- [x] Consentimento para WhatsApp de worker e recrutador; telefone mascarado em logs
- [x] Exportação LGPD sem dados de terceiros
- [x] Auditoria de ações ADMIN nos logs
- [x] CI com Postgres efêmero, migrations, seed, bootstrap e auditoria de dependências
- [x] Frontend sem advisories `high`/`critical` (Vitest 5, Zod 4.6.7, override de Zod; CI falha em `high`)
- [x] Backend sem advisories `critical` (Vitest 5, CI falha em `critical`)

Pendente / monitorado:

- [ ] Provedor de e-mail real para recuperação de senha
- [ ] Tabela de consentimento com data/fonte (hoje há apenas booleans)
- [ ] 3 advisories `high` na cadeia de ferramentas Prisma 7 (sem `critical`)
- [ ] 4 advisories `moderate` no frontend (sem `high`/`critical`)
- [ ] Um token ativo por usuário no reset de senha não é serializado sob concorrência; impacto limitado porque o consumo é atômico
- [ ] Workflow de deploy e checagem pós-deploy

---

# Filosofia

A melhor falha de segurança é aquela que nunca chegou à produção.

Construímos confiança antes mesmo de construir funcionalidades.

---

## Documentos Relacionados

- 05-architecture.md
- 09-database.md
- 10-api.md
- 13-decisions.md

---

## Histórico de Alterações

| Data | Versão | Alteração |
|-------|---------|-----------|
| 03/07/2026 | 1.0.0 | Criação do documento |

---

## Related Documents

- [Documentation Index](README.md)
- [Area Index](README.md)
- [Context Map](context-map.yaml)
