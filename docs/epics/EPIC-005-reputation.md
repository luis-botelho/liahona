---
title: EPIC-005 - Reputação e Avaliações
description: Documento de product do projeto LIA.
area: product
tags: [product, epic-005-reputation]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-07-18
---

# ⭐ EPIC-005 — Reputação e Avaliações

> ⭐ "A confiança se constrói a cada serviço realizado."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🟢 **Status**

Implemented (2026-11-27) — avaliações vinculadas a conexões aprovadas, média e histórico público.

🏁 **Milestone**

Milestone 1 — MVP

🏷️ **Labels**

feature • P1 - High • backend • frontend-web • mobile • database • api • documentation • XL

📄 **Documento**

docs/epics/EPIC-005-reputation.md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# 🎯 Objetivo

Permitir que trabalhadores e empresas avaliem suas experiências após uma conexão realizada através do LIA.

O sistema de reputação será um dos principais mecanismos para fortalecer a confiança dentro da plataforma.

---

# 💡 Problema

Em plataformas informais é difícil saber se um profissional é confiável ou se uma empresa cumpre o que promete.

Sem histórico, todas as oportunidades começam do zero.

---

# 🚀 Valor de Negócio

Ao concluir esta Epic, o LIA passa a incentivar boas práticas através de um sistema de reputação transparente.

Isso aumenta a confiança dos usuários e melhora a qualidade das conexões realizadas.

---

# 📦 Escopo

Esta Epic contempla:

- Avaliação de trabalhadores
- Avaliação de empresas
- Comentários
- Nota de 1 a 5 estrelas
- Cálculo da média
- Histórico de avaliações

---

# ❌ Fora do Escopo

Esta Epic NÃO contempla:

- Denúncias
- Moderação automática
- Inteligência artificial para avaliações
- Ranking da comunidade
- Medalhas
- Gamificação

Esses recursos poderão ser implementados em versões futuras.

---

# ✅ Critérios de Aceite

A Epic será considerada concluída quando:

- Usuários conseguirem avaliar experiências.
- Empresas puderem receber avaliações.
- Trabalhadores puderem receber avaliações.
- A nota média for calculada corretamente.
- O histórico de avaliações estiver disponível.

---

# 🔗 Dependências

Depende da conclusão das seguintes Epics:

- 🚀 EPIC-001 — Gestão de Contas e Autenticação
- 👤 EPIC-002 — Perfil do Usuário
- 💼 EPIC-003 — Serviços e Oportunidades
- 🤝 EPIC-004 — Candidaturas e Conexões

Relaciona-se diretamente com:

- Database
- API
- Architecture

---

# 📚 User Stories

| ID | História | Status |
|----|----------|--------|
| US-021 | Avaliar trabalhador | ⏳ Planned |
| US-022 | Avaliar empresa | ⏳ Planned |
| US-023 | Visualizar avaliações | ⏳ Planned |
| US-024 | Calcular nota média | ⏳ Planned |
| US-025 | Consultar histórico de avaliações | ⏳ Planned |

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

- [ ] Todas as User Stories estiverem concluídas.
- [ ] Todas as Tasks concluídas.
- [ ] Código revisado.
- [ ] Testes aprovados.
- [ ] Documentação atualizada.
- [ ] Changelog atualizado.
- [ ] GitHub Projects atualizado.
- [ ] Merge realizado na branch principal.
- [ ] Epic movida para **Done**.

---

# 💙 Impacto na Comunidade

A reputação é um patrimônio coletivo. Ao permitir que trabalhadores e empresas sejam avaliados de forma transparente, o LIA incentiva relações de confiança, valoriza quem presta um bom serviço e ajuda toda a comunidade a tomar decisões mais seguras.

---

> 🌱 **"A confiança se constrói a cada serviço realizado."**

---

## Related Documents

- [Documentation Index](../README.md)
- [Area Index](INDEX.md)
- [Context Map](../context-map.yaml)
