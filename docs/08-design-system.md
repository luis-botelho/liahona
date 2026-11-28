---
title: Design System
description: Documento de product do projeto LIA.
area: product
tags: [product, 08-design-system]
used-by: [analysis, development, review]
priority: medium
last-reviewed: 2026-11-28
---

# 🎨 Design System

> **Projeto:** LIA — Local Intelligence for Assistance
>
> **Versão:** 1.0.0
>
> **Status:** Ativo

---

# Objetivo

O Design System do LIA estabelece os princípios, padrões e componentes visuais utilizados em toda a plataforma.

Seu objetivo é garantir consistência, acessibilidade, escalabilidade e uma experiência de uso simples para todos os usuários.

Mais do que definir cores ou componentes, este documento representa a filosofia visual do produto.

---

# Filosofia

A interface do LIA deve ser uma ferramenta.

Nunca um obstáculo.

Toda decisão de design deve responder à pergunta:

> **Isso facilita ou dificulta a vida do usuário?**

Se dificultar, deve ser repensada.

---

# Princípios

## Simplicidade

Interfaces limpas.

Pouca informação por tela.

Fluxos objetivos.

---

## Clareza

O usuário deve compreender imediatamente:

- Onde está.
- O que pode fazer.
- O que acontecerá ao executar uma ação.

---

## Consistência

Componentes iguais devem possuir o mesmo comportamento em toda a plataforma.

Um botão deve parecer e funcionar como um botão.

Um link deve parecer e funcionar como um link.

---

## Acessibilidade

O LIA será desenvolvido para atender o maior número possível de pessoas.

Sempre considerar:

- Contraste adequado
- Navegação por teclado
- Leitores de tela
- Tamanho mínimo de fonte
- Áreas de toque confortáveis
- Feedback visual e textual

---

## Performance

Interfaces devem carregar rapidamente.

Animações somente quando agregarem valor.

---

# Identidade Visual

A identidade visual deverá transmitir:

- Confiança
- Proximidade
- Organização
- Simplicidade
- Modernidade

O usuário deve sentir que está utilizando uma ferramenta profissional, mas acolhedora.

---

# Linguagem Visual

O design do LIA seguirá uma abordagem minimalista.

Evitar:

- Excesso de cores
- Excesso de sombras
- Muitos elementos decorativos
- Poluição visual

Priorizar:

- Espaçamento
- Hierarquia
- Legibilidade
- Organização

---

# Tokens vigentes (2026-11)

Os tokens abaixo vivem em `frontend/src/index.css` e são mapeados para o
Tailwind em `@theme inline`. Os nomes são estáveis; altere os valores, não os
nomes, ao ajustar a identidade visual.

Fonte visual: `docs/frontDoFront/stitch_powerhouse_workspace_ready/lia_design_system.md`.
Os nomes dos tokens abaixo são os consumidos pelo Tailwind/shadcn; os valores
seguem o design system “Praça Digital”.

| Token | Uso | Valor/direção atual |
|---|---|---|
| `--background` / `--foreground` | fundo e texto | areia `#FBF9F5` / `#1B1C1A` |
| `--card` / `--card-foreground` | superfícies | branco com borda suave e sombra discreta |
| `--primary` / `--primary-foreground` | marca, navegação ativa, CTA principal | azul-petróleo `#003441` / branco |
| `--secondary` / `--secondary-foreground` | acento comunitário e CTA secundário | terracota `#97472E` / branco |
| `--tertiary` / `--tertiary-container` | progresso e confirmação | verde-lagoa `#003630` / `#004F46` |
| `--success` / `--success-foreground` | interesse, compatibilidade, confirmação | `#1E7A6E` / branco |
| `--warning` / `--warning-container` | atenção e origem externa | `#B45309` / `#FFEDD5` |
| `--muted` / `--muted-foreground` | texto de apoio e estados vazios | `#EFEEEA` / `#40484B` |
| `--destructive` | erros e exclusões | `#BA1A1A` / branco |
| `--border` / `--input` / `--ring` | contornos, campos, foco | `#C0C8CB` / `#C0C8CB` / `#003441` |
| `--radius` | raio-base | `0.75rem`; campos/botões `0.75rem`, cards `1rem`, badges `9999px` |
| `--font-display` / `--font-headline` | títulos de impacto | Instrument Serif |
| `--font-title` / `--font-body` / `--font-label` | leitura funcional e ações | Instrument Sans |
| `--font-mono` | códigos e identificadores técnicos | Spline Sans Mono |

Regras de uso:

- Mobile-first: 16 px de margem no celular, 24 px no tablet e no máximo
  1200 px no desktop; sem largura fixa.
- Área de toque mínima de 44 px em todos os controles interativos.
- Um `<h1>` por página; títulos em serif e texto funcional em sans.
- Sentence case em títulos, botões, badges e navegação; “Emprego” e “Serviço”
  na UI, nunca `JOB`/`SERVICE`.
- Identifique oportunidades de fonte externa e nunca exponha WhatsApp sem
  consentimento explícito.
- Transições de estado em 120 ms, entrada/saída de superfície em 240/160 ms,
  sempre respeitando `prefers-reduced-motion`.
- Dark mode usa os mesmos nomes de token, com contraste verificado.
- Estado vazio sempre oferece uma ação; erro sempre oferece nova tentativa.

---

# Componentes

O sistema deverá possuir componentes reutilizáveis para:

- Botões
- Campos de formulário
- Cards
- Modais
- Dialogs
- Toasts
- Badges
- Avatares
- Tabs
- Breadcrumbs
- Paginação
- Tabelas
- Listas
- Skeletons
- Empty States

Sempre reutilizar antes de criar um novo componente.

---

# Feedback ao Usuário

Toda ação deve possuir retorno.

Exemplos:

- Carregando
- Sucesso
- Erro
- Aviso
- Informação

O usuário nunca deve ficar sem saber o que está acontecendo.

---

# Formulários

Os formulários deverão seguir padrões consistentes.

Boas práticas:

- Labels sempre visíveis
- Mensagens de erro claras
- Validação em tempo adequado
- Indicação de campos obrigatórios
- Auto foco apenas quando necessário

---

# Responsividade

A plataforma deverá funcionar adequadamente em:

- Smartphones
- Tablets
- Notebooks
- Monitores

O Mobile First será adotado sempre que possível.

---

# Escrita (UX Writing)

Toda comunicação deve ser:

- Simples
- Objetiva
- Humana
- Respeitosa

Evitar linguagem técnica quando direcionada ao usuário final.

Mensagens devem orientar, nunca culpar.

Exemplo:

❌ "Erro 500."

✅ "Não foi possível concluir sua solicitação. Tente novamente em alguns instantes."

---

# Estados da Interface

Todo componente deve prever:

- Estado padrão
- Hover
- Focus
- Active
- Disabled
- Loading
- Error
- Empty

---

# Ícones

Os ícones deverão:

- Ser consistentes
- Possuir significado claro
- Nunca substituir completamente textos importantes

---

# Evolução

Novos componentes deverão seguir os princípios deste documento.

Antes de criar um novo padrão visual, verificar se um componente existente pode ser reutilizado.

---

# Filosofia do Design

Uma interface bonita chama atenção.

Uma interface simples resolve problemas.

O LIA sempre escolherá simplicidade.

Cada clique deve aproximar o usuário do seu objetivo.

Nunca afastá-lo.

---

## Documentos Relacionados

- 02-branding.md
- 14-user-flows.md
- 15-wireframes.md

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
