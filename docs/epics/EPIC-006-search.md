---
title: EPIC-006 - Busca e Descoberta
description: Documento de product do projeto LIA.
area: product
tags: [product, epic-006-search]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-07-18
---

# 🔍 EPIC-006 — Busca e Descoberta

> 🔍 "Boas oportunidades só geram impacto quando podem ser encontradas."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🟢 **Status**

Implemented (2026-11-27) — busca paginada de oportunidades e profissionais com filtros e ordenação. Feed público passa a oferecer busca simples e atalhos para a busca existente em 2026-11-28.

🏁 **Milestone**

Milestone 1 — MVP

🏷️ **Labels**

feature • P1 - High • backend • frontend-web • mobile • database • api • documentation • XL

📄 **Documento**

docs/epics/EPIC-006-search.md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# 🎯 Objetivo

Permitir que usuários encontrem rapidamente trabalhadores, empresas, serviços e oportunidades através de um mecanismo de busca simples, eficiente e intuitivo.

---

# 💡 Problema

Mesmo com uma grande quantidade de oportunidades cadastradas, sem um mecanismo de busca eficiente os usuários terão dificuldade para localizar aquilo que realmente procuram.

---

# 🚀 Valor de Negócio

Ao concluir esta Epic, o LIA melhora significativamente a experiência do usuário, reduzindo o tempo necessário para encontrar oportunidades relevantes e aumentando a utilização da plataforma.

---

# 📦 Escopo

Esta Epic contempla:

- Busca por vagas
- Busca por serviços
- Busca por usuários
- Filtros básicos
- Ordenação dos resultados
- Pesquisa por palavras-chave

---

# ❌ Fora do Escopo

Esta Epic NÃO contempla:

- Busca por geolocalização
- Recomendações por IA
- Busca por voz
- Pesquisa semântica
- Sugestões inteligentes
- Favoritos

Esses recursos poderão ser implementados em versões futuras.

---

# ✅ Critérios de Aceite

A Epic será considerada concluída quando:

- Usuários conseguirem pesquisar vagas.
- Usuários conseguirem localizar trabalhadores e empresas.
- Os filtros funcionarem corretamente.
- A ordenação apresentar resultados consistentes.
- A busca retornar informações relevantes.

---

# 🔗 Dependências

Depende da conclusão das seguintes Epics:

- 🚀 EPIC-001 — Gestão de Contas e Autenticação
- 👤 EPIC-002 — Perfil do Usuário
- 💼 EPIC-003 — Serviços e Oportunidades
- 🤝 EPIC-004 — Candidaturas e Conexões
- ⭐ EPIC-005 — Reputação e Avaliações

Relaciona-se diretamente com:

- Database
- API
- Architecture

---

# 📚 User Stories

| ID | História | Status |
|----|----------|--------|
| US-026 | Buscar oportunidades | ✅ Done |
| US-027 | Buscar profissionais | ✅ Done |
| US-028 | Aplicar filtros | ✅ Done |
| US-029 | Ordenar resultados | ✅ Done |
| US-030 | Visualizar resultados | ✅ Done |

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

Quanto mais fácil for encontrar oportunidades e profissionais, maior será o potencial do LIA para fortalecer a economia local, reduzir o tempo de busca por trabalho e conectar pessoas que realmente precisam umas das outras.

---

> 🌱 **"Boas oportunidades só geram impacto quando podem ser encontradas."**

---

## Related Documents

- [Documentation Index](../README.md)
- [Area Index](INDEX.md)
- [Context Map](../context-map.yaml)
