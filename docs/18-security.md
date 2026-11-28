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
- [x] Exportação LGPD sem credenciais de terceiros (pode conter identificadores opacos e comentários de outras pessoas no histórico do titular)
- [x] Autoexclusão bloqueada para `ADMIN`; remoção segue o fluxo de governança
- [x] Cadastro mascara conflito de e-mail e `returnTo` não preserva termos de busca
- [x] Auditoria de ações ADMIN nos logs
- [x] CI com Postgres efêmero, migrations, seed, bootstrap e auditoria de dependências
- [x] Frontend sem advisories `high`/`critical` (Vitest 5, Zod 4.6.7, override de Zod; CI falha em `high`)
- [x] Backend sem advisories `critical` (Vitest 5, CI falha em `critical`)

Pendente / monitorado:

- [ ] Provedor de e-mail real para recuperação de senha
- [ ] Tabela de consentimento com data/fonte (hoje há apenas booleans)
- [ ] Host canônico e `sitemap.xml` definidos com o deploy (hoje há `robots.txt` e canonical relativo no cliente)
- [ ] Prerender/SSR se previews sociais por rota virarem requisito (decisão com custo)
- [ ] 3 advisories `high` na cadeia de ferramentas Prisma 7 (sem `critical`)
- [ ] 4 advisories `moderate` no frontend (sem `high`/`critical`)
- [ ] Um token ativo por usuário no reset de senha não é serializado sob concorrência; impacto limitado porque o consumo é atômico
- [ ] Workflow de deploy e checagem pós-deploy

---

# Auditoria de segredos (28/11)

Varredura somente leitura da árvore rastreada e de todo o histórico Git (46 refs
no momento da checagem), sem imprimir valores:

- **Nenhum segredo de alta confiança vazou**: não há chaves de nuvem, tokens de
  GitHub/Slack/Google/SendGrid, JWTs reais, chaves privadas nem arquivos de
  credencial versionados em qualquer commit.
- Os únicos valores literais encontrados são placeholders de desenvolvimento,
  credenciais dummy de `localhost` no CI e contas demo públicas documentadas.
  Não há evidência que justifique reescrita de histórico.
- `.gitignore` da raiz, backend e frontend agora bloqueia `.env`, `.env.*`
  (exceto `.env.example`), chaves privadas e diretórios de banco local.
- O `JWT_SECRET` do job de integração deixou de ser literal no YAML: é gerado
  por `openssl rand -hex 32` durante o job e injetado em `$GITHUB_ENV`.
- O segredo do `dev:local` é gerado por máquina em `.local-db/jwt-secret`
  (ignorado pelo Git, ADR-025).

Se qualquer valor histórico citado acima tiver sido usado em ambiente real,
rote-o; caso contrário, basta mantê-lo como placeholder.

---

# Riscos de produto registrados (28/11)

O material em `docs/frontDoFront/CONTEXTO_IA_LIAHONA.txt` foi lido como
referência de risco, não como fonte de funcionalidade. Pontos que permanecem em
decisão:

- `[ALERTA]` **Sessão web:** ADR-019 mantém Bearer JWT em `localStorage`; o
  material recomenda cookie HttpOnly + Secure + SameSite com proteção CSRF.
  A troca exige nova ADR, plano de revogação e testes de sessão. Nada mudou nesta
  entrega.
- `[BLOQUEIO]` **Publicações de grupos:** copiar vaga sem autorização
  registrada, criar perfil de terceiro a partir da publicação ou guardar prints
  com dados pessoais. A UI identifica origem e consentimento de WhatsApp, mas o
  processo de autorização ainda é responsabilidade operacional.
- `[BLOQUEIO]` **LGPD e menores:** não há declaração de conformidade. Antes do
  lançamento é preciso inventário de dados, aviso de privacidade, canal do
  titular, política de retenção, análise de fornecedores e análise de acesso
  provável por menores (ECA Digital). O material recomenda MVP 18+, sem chat e
  sem jovem aprendiz.
- `[BLOQUEIO]` **Moderação:** denúncia e remoção não existem no contrato atual.
  Um botão sem fila, protocolo, histórico, motivo e responsável não reduz risco e
  pode criar expectativa falsa.

Nenhum desses pontos foi marcado como implementado. Consulte
`docs/frontDoFront/README.md` para o inventário completo do material entregue.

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
