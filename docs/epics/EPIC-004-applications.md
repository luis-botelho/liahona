---
title: EPIC-004 - Candidaturas e Conexões
description: Documento de product do projeto LIA.
area: product
tags: [product, epic-004-applications]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-07-18
---

# 🤝 EPIC-004 — Candidaturas e Conexões

> 🤝 "Grandes oportunidades começam com uma simples conexão."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🟢 **Status**

Implemented (2026-11-27) — candidatura única, pipeline com transições válidas, retirada e histórico do trabalhador.

🏁 **Milestone**

Milestone 1 — MVP

🏷️ **Labels**

feature • P1 - High • backend • frontend-web • mobile • database • api • documentation • XL

📄 **Documento**

docs/epics/EPIC-004-applications.md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# 🎯 Objetivo

Permitir que trabalhadores se candidatem às oportunidades publicadas e que empresas gerenciem seus candidatos de maneira organizada.

Esta Epic representa o momento em que o LIA passa a gerar conexões reais entre pessoas.

---

# 💡 Problema

Hoje muitas oportunidades são divulgadas, mas o contato entre trabalhadores e contratantes acontece de forma desorganizada, dificultando o acompanhamento e a transparência do processo.

---

# 🚀 Valor de Negócio

Ao concluir esta Epic, o LIA deixa de ser apenas um mural de oportunidades e passa a facilitar efetivamente o encontro entre oferta e demanda.

---

# 📦 Escopo

Esta Epic contempla:

- Candidatura em vagas
- Envio de propostas
- Gerenciamento de candidatos
- Alteração de status
- Cancelamento de candidatura
- Histórico de candidaturas

---

# ❌ Fora do Escopo

Esta Epic NÃO contempla:

- Chat interno
- Chamadas de vídeo
- Assinatura digital
- Contratação automática
- Integração com WhatsApp
- Agenda de entrevistas

Esses recursos poderão ser implementados em versões futuras.

---

# ✅ Critérios de Aceite

A Epic será considerada concluída quando:

- Trabalhadores conseguirem se candidatar às vagas.
- Empresas conseguirem visualizar candidatos.
- O status das candidaturas puder ser atualizado.
- Trabalhadores puderem cancelar candidaturas.
- O histórico das candidaturas estiver disponível.

---

# 🔗 Dependências

Depende da conclusão das seguintes Epics:

- EPIC-001 — Gestão de Contas e Autenticação
- EPIC-002 — Perfil do Usuário
- EPIC-003 — Serviços e Oportunidades

Relaciona-se diretamente com:

- Database
- API
- Architecture

---

# 📚 User Stories

| ID | História | Status |
|----|----------|--------|
| US-016 | Candidatar-se a uma vaga | ✅ Done |
| US-017 | Visualizar candidatos | ✅ Done |
| US-018 | Atualizar status da candidatura | ✅ Done |
| US-019 | Cancelar candidatura | ✅ Done |
| US-020 | Consultar histórico de candidaturas | ✅ Done |

---

# 🔄 Impacto na Documentação

Após concluir esta Epic revisar:

- [ ] Database
- [ ] API
- [ ] Architecture
- [ ] Changelog
- [ ] README (se necessário)
- [ ] ADR (caso novas decisões sejam tomadas)

---

# 📈 Definition of Done

Esta Epic somente poderá ser encerrada quando:

- [x] Todas as User Stories estiverem concluídas.
- [x] Todas as Tasks concluídas.
- [x] Código revisado.
- [x] Testes aprovados.
- [x] Documentação atualizada.
- [x] Changelog atualizado.
- [x] GitHub Projects atualizado.
- [x] Merge realizado na branch principal.
- [x] Epic movida para **Done**.

---

# 💙 Impacto na Comunidade

Esta Epic transforma oportunidades em conexões reais, aproximando trabalhadores e empresas através de um processo organizado, transparente e acessível.

---

> 🌱 **"Grandes oportunidades começam com uma simples conexão."**

---

## Related Documents

- [Documentation Index](../README.md)
- [Area Index](INDEX.md)
- [Context Map](../context-map.yaml)
