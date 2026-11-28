---
title: Roadmap
description: Documento de product do projeto LIA.
area: product
tags: [product, 03-roadmap]
used-by: [analysis, development, review]
priority: medium
last-reviewed: 2026-07-18
---

# 🗺 Roadmap

> **Projeto:** LIA — Local Intelligence for Assistance
>
> **Versão:** 2.0.0
>
> **Status:** Ativo

---

# Status de entrega (28/11/2026)

As milestones 1 (OPEN LIA), 2 (PERSONAL LIA) e 3 (RECRUITER LIA) estão
concluídas no MVP, incluindo busca, reputação, notificações, administração e
indicadores. Os próximos passos são validação de integração com PostgreSQL,
evolução de serviços/tarefas locais e criação interna de cursos.
As milestone 4–7 permanecem planejadas conforme descrito abaixo.

---

# Objetivo

Este documento apresenta a evolução planejada do LIA.

O Roadmap organiza a construção da plataforma em fases, permitindo validar hipóteses, entregar valor continuamente e evoluir de forma sustentável.

As funcionalidades descritas representam a visão atual do produto e poderão evoluir conforme aprendizados obtidos durante o desenvolvimento e a utilização da plataforma.

---

# Princípios

Nosso Roadmap segue cinco princípios fundamentais.

## Validar antes de escalar

Primeiro resolvemos um problema.

Depois pensamos em crescer.

---

## Entregar valor continuamente

Cada milestone deve gerar valor para usuários reais.

---

## Crescimento sustentável

Não construiremos funcionalidades que ainda não possuem necessidade comprovada.

---

## Simplicidade

Começaremos pequenos.

A complexidade será adicionada apenas quando fizer sentido.

---

## Comunidade em primeiro lugar

Todas as fases devem fortalecer a comunidade antes de ampliar o alcance da plataforma.

---

# Milestone 0 — Foundation

Objetivo

Construir a base técnica, visual e documental do projeto.

Entregas

- Branding
- Design System
- Arquitetura
- Banco de Dados
- API
- Backlog
- Wireframes
- Infraestrutura
- Setup do projeto

Resultado esperado

Equipe preparada para iniciar o desenvolvimento do produto.

---

# MILESTONE 1 — OPEN LIA

## Objetivo

Permitir descoberta e contato sem barreira de cadastro.

O LIA começa público: qualquer pessoa pode encontrar uma oportunidade e entrar em contato sem precisar criar conta.

## Entregas

- Feed público
- Detalhe público
- WhatsApp sem login
- Candidatura LIA opcional
- Progressive authentication
- Retorno à oportunidade após autenticação

## Princípio

> Você não precisa de uma conta para encontrar uma oportunidade.

---

# MILESTONE 2 — PERSONAL LIA

## Objetivo

Entregar valor personalizado para o trabalhador após autenticação.

## Entregas

- Perfil profissional
- Currículo vivo
- Exportação em PDF
- Histórico
- Matching
- Radar do trabalhador
- Visibilidade para recrutadores (mediante autorização)

---

# MILESTONE 3 — RECRUITER LIA

## Objetivo

Capacitar recrutadores e empresas a encontrar e contratar talentos.

## Entregas

- Publicação
- Candidatos
- Pipeline de recrutamento
- Triagem
- Entrevista
- Aprovado/Rejeitado
- Perfis desejados
- Radar de talentos

---

# MILESTONE 4 — SERVICES LIA

## Objetivo

Habilitar o marketplace de tarefas e serviços locais com segurança.

## Entregas

- Tarefas
- Serviços
- Matching
- Contato
- Regras
- Segurança
- Moderação

---

# MILESTONE 5 — LEARN LIA

## Objetivo

Integrar educação ao ciclo de empregabilidade.

## Entregas

- Catálogo
- Cursos externos
- Trilhas
- EducatorProfile
- Cursos internos
- Progresso
- Certificados

---

# MILESTONE 6 — INTELLIGENCE LIA

## Objetivo

Ampliar a descoberta de oportunidades e a inteligência do matching.

## Entregas

- Curadoria externa
- Agentes
- Normalização
- Deduplicação
- IA de currículo
- Inteligência de matching

---

# MILESTONE 7 — ECOSYSTEM

## Objetivo

Consolidar o LIA como ecossistema local completo.

## Entregas

- Instituições de ensino
- Associação de comerciantes
- Parceiros
- Reputação
- Recompensas
- Benefícios
- Monetização

---

# Roadmap até 31/12/2026

Os prazos abaixo são **direção e prioridade, não contrato rígido**.

O LIA deve evoluir de forma orientada por aprendizados e prioridades.

## Setembro 2026 — Open LIA

- Acesso público
- Interesse via WhatsApp
- Progressive auth

## Outubro 2026 — Career + Recruiter

- Perfil profissional fortalecido
- Currículo PDF
- Histórico
- Pipeline de recrutamento inicial

## Novembro 2026 — Radar + Services

- Radar do trabalhador
- Radar de talentos v1
- Tarefas/serviços v1
- Curadoria manual de oportunidades externas

## Dezembro 2026 — Learning + Intelligence + Release Readiness

- Catálogo/trilhas v1
- EducatorProfile básico (se viável)
- IA de currículo em versão inicial
- Primeira ingestão externa automatizada (se viável)
- Privacidade/revisão de lançamento
- Deploy quando o fluxo estiver estável

---

# Filosofia do Roadmap

Não buscamos construir todas as funcionalidades rapidamente.

Buscamos construir as funcionalidades certas no momento certo.

Cada etapa existe para validar aprendizados e reduzir riscos antes da próxima evolução.

A prioridade imediata é alinhar o fluxo público e o progressive auth antes de retomar o deploy.

---

## Documentos Relacionados

- 01-vision.md
- 02-branding.md
- 04-backlog.md
- 07-business-model.md

---

## Histórico de Alterações

| Data | Versão | Alteração |
|-------|---------|-----------|
| 03/07/2026 | 1.0.0 | Criação do documento |
| 08/09/2026 | 2.0.0 | Reestruturação do roadmap em 7 milestones (OPEN, PERSONAL, RECRUITER, SERVICES, LEARN, INTELLIGENCE, ECOSYSTEM). Adição de plano temporal orientativo até 31/12/2026. |
| 28/11/2026 | 2.1.0 | Registro do status de entrega: milestones 1–3 concluídas no MVP; próximos passos atualizados. |

---

## Related Documents

- [Documentation Index](README.md)
- [Area Index](README.md)
- [Context Map](context-map.yaml)
