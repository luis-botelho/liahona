---
title: EPIC-008 - Comunicação e Notificações
description: Documento de product do projeto LIA.
area: product
tags: [product, epic-008-communication]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-07-18
---

# 💬 EPIC-008 — Comunicação e Notificações

> 💬 "Boas conexões também dependem de boa comunicação."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🟢 **Status**

Implemented (2026-11-27) — caixa de entrada, contador de não lidas, preferências e notificações internas de oportunidades, candidaturas e avaliações.

🏁 **Milestone**

Milestone 1 — MVP

🏷️ **Labels**

feature • P2 - Medium • backend • frontend-web • mobile • notifications • api • documentation • XL

📄 **Documento**

docs/epics/EPIC-008-communication.md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# 🎯 Objetivo

Implementar um sistema básico de notificações para manter trabalhadores e empresas informados sobre eventos importantes dentro do LIA.

O foco desta Epic é melhorar a experiência do usuário e reduzir a necessidade de consultas constantes à plataforma.

---

# 💡 Problema

Após uma candidatura ou avaliação, os usuários precisam saber quando algo muda.

Sem notificações, a comunicação se torna lenta e aumenta o risco de oportunidades serem perdidas.

---

# 🚀 Valor de Negócio

Ao concluir esta Epic, o LIA passa a oferecer uma comunicação mais eficiente entre plataforma e usuários, aumentando o engajamento e a taxa de retorno.

---

# 📦 Escopo

Esta Epic contempla:

- Central de notificações
- Notificações de candidaturas
- Atualizações de status
- Notificações de avaliações
- Marcação de notificações como lidas
- Preferências básicas de notificações

---

# ❌ Fora do Escopo

Esta Epic NÃO contempla:

- Chat interno
- Mensagens privadas
- Chamadas de voz
- Chamadas de vídeo
- Push notifications
- Integração com WhatsApp
- E-mail automático

Esses recursos poderão ser implementados em versões futuras.

---

# ✅ Critérios de Aceite

A Epic será considerada concluída quando:

- Usuários receberem notificações relevantes.
- As notificações puderem ser visualizadas.
- As notificações puderem ser marcadas como lidas.
- As preferências básicas funcionarem corretamente.

---

# 🔗 Dependências

Depende da conclusão das seguintes Epics:

- 🚀 EPIC-001
- 👤 EPIC-002
- 💼 EPIC-003
- 🤝 EPIC-004
- ⭐ EPIC-005

Relaciona-se diretamente com:

- API
- Notifications
- Database

---

# 📚 User Stories

| ID | História | Status |
|----|----------|--------|
| US-036 | Receber notificações | ⏳ Planned |
| US-037 | Visualizar notificações | ⏳ Planned |
| US-038 | Marcar notificações como lidas | ⏳ Planned |
| US-039 | Configurar preferências | ⏳ Planned |
| US-040 | Receber atualização de status | ⏳ Planned |

---

# 🔄 Impacto na Documentação

Após concluir esta Epic revisar:

- [ ] API
- [ ] Architecture
- [ ] Security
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

Uma comunicação clara mantém trabalhadores e empresas informados, reduz falhas de acompanhamento e fortalece a confiança na plataforma.

---

> 🌱 **"Boas conexões também dependem de boa comunicação."**

---

## Related Documents

- [Documentation Index](../README.md)
- [Area Index](INDEX.md)
- [Context Map](../context-map.yaml)
