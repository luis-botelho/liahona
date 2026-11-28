---
title: 👤 EPIC-002 - Perfil do Usuário
description: Documento de product do projeto LIA.
area: product
tags: [product, epic-002-user-profile]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-07-18
---

# 👤 EPIC-002 — Perfil do Usuário

> 👤 "Toda oportunidade começa por conhecer quem está do outro lado."

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

🟢 **Status**

Implemented (2026-11-28) — perfis de trabalhador e recrutador editáveis, foto por URL validada e perfil público com avaliações e consentimento de WhatsApp preservado. Em 2026-11-28, `/privacy` virou página pública de dados e `/recruiter/profile` passou a servir o perfil real de `RECRUITER`.

🏁 **Milestone**

Milestone 1 — MVP

🏷️ **Labels**

feature • P1 - High • backend • frontend-web • mobile • database • api • documentation • XL

📄 **Documento**

docs/epics/EPIC-002-user-profile.md

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

# 🎯 Objetivo

Permitir que trabalhadores e empresas criem, visualizem e mantenham perfis completos dentro do LIA.

O perfil será a identidade pública de cada usuário, reunindo informações que transmitam confiança e facilitem conexões entre pessoas e oportunidades.

---

# 💡 Problema

Hoje trabalhadores e pequenos negócios apresentam suas informações de forma dispersa, dificultando a avaliação da experiência, disponibilidade e credibilidade.

Sem um perfil estruturado torna-se difícil construir relações de confiança.

---

# 🚀 Valor de Negócio

Ao concluir esta Epic, cada usuário terá uma identidade digital dentro da plataforma.

Isso permitirá que empresas conheçam melhor candidatos e que trabalhadores apresentem suas competências de maneira organizada.

---

# 📦 Escopo

Esta Epic contempla:

- Perfil do Trabalhador
- Perfil da Empresa
- Foto de perfil
- Informações pessoais
- Informações profissionais
- Contatos
- Localização básica
- Edição de perfil
- Preferências básicas

---

# ❌ Fora do Escopo

Esta Epic NÃO contempla:

- Portfólio avançado
- Certificados
- Currículo em PDF
- Redes sociais
- Perfil verificado
- Assinaturas
- Gamificação

Esses recursos poderão ser adicionados em futuras versões.

---

# ✅ Critérios de Aceite

A Epic será considerada concluída quando:

- Um trabalhador conseguir criar seu perfil.
- Uma empresa conseguir criar seu perfil.
- Os perfis puderem ser editados.
- As informações forem persistidas corretamente.
- Fotos puderem ser atualizadas.
- Perfis puderem ser visualizados por outros usuários conforme as regras do sistema.

---

# 🔗 Dependências

Depende da conclusão da:

- EPIC-001 — Gestão de Contas e Autenticação

Relaciona-se diretamente com:

- Database
- API
- Architecture

---

# 📚 User Stories

| ID | História | Status |
|----|----------|--------|
| US-006 | Criar perfil | ✅ Done |
| US-007 | Editar perfil | ✅ Done |
| US-008 | Visualizar perfil | ✅ Done |
| US-009 | Atualizar foto | ✅ Done |
| US-010 | Atualizar informações profissionais | ✅ Done |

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

Perfis completos facilitam conexões mais confiáveis entre trabalhadores, empresas e prestadores de serviço, fortalecendo a economia local através da transparência e da confiança.

---

> 🌱 **"Toda oportunidade começa por conhecer quem está do outro lado."**

---

## Related Documents

- [Documentation Index](../README.md)
- [Area Index](INDEX.md)
- [Context Map](../context-map.yaml)
