---
title: EPIC-003 - Serviços e Oportunidades
description: Documento de product do projeto LIA.
area: product
tags: [product, epic-003-services]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-07-18
---

# 💼 EPIC-003 — Serviços e Oportunidades

> 💼 "Toda oportunidade merece ser encontrada."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🟢 **Status**

Implemented (2026-11-27) — publicação de vagas e serviços, edição/encerramento/remoção pelo autor e mural paginado. Redesenho visual do mural público aplicado em 2026-11-28; em 2026-11-28 o mural mobile passou a abrir prévia em bottom sheet com dados reais antes do detalhe.

🏁 **Milestone**

Milestone 1 — MVP

🏷️ **Labels**

feature • P1 - High • backend • frontend-web • mobile • database • api • documentation • XL

📄 **Documento**

docs/epics/EPIC-003-services.md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# 🎯 Objetivo

Permitir que trabalhadores divulguem seus serviços e que empresas publiquem oportunidades de forma simples, organizada e acessível.

Esta Epic representa o núcleo do MVP e materializa a principal proposta de valor do LIA.

---

# 💡 Problema

Hoje, oportunidades de trabalho e prestação de serviços ficam espalhadas em grupos de mensagens, redes sociais e contatos informais.

Isso dificulta que trabalhadores encontrem oportunidades e que empresas encontrem profissionais qualificados.

---

# 🚀 Valor de Negócio

Ao concluir esta Epic, o LIA passa a cumprir sua principal missão: conectar oferta e demanda dentro da comunidade.

Ela será responsável por gerar movimentação real na plataforma e validar a proposta de valor do produto.

---

# 📦 Escopo

Esta Epic contempla:

- Publicação de serviços
- Publicação de vagas
- Edição de anúncios
- Exclusão de anúncios
- Listagem de oportunidades
- Visualização dos detalhes
- Status da publicação (Ativa / Encerrada)

---

# ❌ Fora do Escopo

Esta Epic NÃO contempla:

- Pagamentos
- Chat interno
- Contratação automática
- Agendamento
- Geolocalização avançada
- Impulsionamento de anúncios
- Destaques patrocinados

Esses recursos poderão ser implementados em versões futuras.

---

# ✅ Critérios de Aceite

A Epic será considerada concluída quando:

- Trabalhadores conseguirem publicar serviços.
- Empresas conseguirem publicar vagas.
- Publicações puderem ser editadas.
- Publicações puderem ser encerradas.
- O mural listar corretamente todas as oportunidades disponíveis.
- Usuários conseguirem visualizar os detalhes de cada publicação.

---

# 🔗 Dependências

Depende da conclusão das seguintes Epics:

- EPIC-001 — Gestão de Contas e Autenticação
- EPIC-002 — Perfil do Usuário

Relaciona-se diretamente com:

- Database
- API
- Architecture

---

# 📚 User Stories

| ID | História | Status |
|----|----------|--------|
| US-011 | Publicar serviço | ✅ Done |
| US-012 | Editar publicação | ✅ Done |
| US-013 | Encerrar publicação | ✅ Done |
| US-014 | Listar oportunidades | ✅ Done |
| US-015 | Visualizar detalhes da publicação | ✅ Done |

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
- [x] Todas as Tasks estiverem concluídas.
- [x] Código revisado.
- [x] Testes aprovados.
- [x] Documentação atualizada.
- [x] Changelog atualizado.
- [x] GitHub Projects atualizado.
- [x] Merge realizado na branch principal.
- [x] Epic movida para **Done**.

---

# 💙 Impacto na Comunidade

Esta Epic representa o momento em que o LIA deixa de ser apenas uma plataforma de cadastro e passa a gerar conexões reais entre pessoas.

É a primeira funcionalidade capaz de movimentar a economia local de forma prática, aproximando trabalhadores, empresas e oportunidades.

---

> 🌱 **"Toda oportunidade merece ser encontrada."**

---

## Related Documents

- [Documentation Index](../README.md)
- [Area Index](INDEX.md)
- [Context Map](../context-map.yaml)
