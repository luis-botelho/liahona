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

Fonte visual vigente: `docs/frontDoFront/o site novo/` (`app/globals.css` e
`app/lia-pages.css`), portada para `frontend/src/styles/site.css` e importada
depois de `index.css`. Os nomes de token em `frontend/src/index.css` são o
contrato consumido pelo Tailwind/shadcn; os valores aplicados em `site.css`
sobrescrevem os antigos valores “Praça Digital” em caso de conflito.

| Token | Uso | Valor vigente (`site.css`) |
|---|---|---|
| `--sand` / `--surface` | fundo e superfície | areia `#FBF9F5` / branco |
| `--ink` / `--deep` / `--deep-soft` | texto, marca e apoio | `#173237` / `#003441` / `#164C53` |
| `--primary` / `--primary-foreground` | marca, navegação ativa, CTA principal | `#003441` / branco |
| `--secondary` / `--secondary-foreground` | acento comunitário e CTA secundário | `#F5F1EA` / `#173237` |
| `--green` / `--terra` | progresso/confirmação e acento quente | `#1E7A6E` / `#97472E` |
| `--accent` / `--accent-foreground` | destaque suave | `#EDF4F0` / `#174B45` |
| `--muted` / `--muted-foreground` | texto de apoio e estados vazios | `#F2F0EB` / `#718083` |
| `--destructive` | erros e exclusões | `#BA1A1A` / branco |
| `--border` / `--input` / `--ring` | contornos, campos, foco | `#E9E7E1` / `#E9E7E1` / `#4E9290` |
| `--radius` | raio-base | `0.75rem`; botões `9px`, cards `9–16px`, badges `9999px` |
| Tipografia | leitura funcional e destaques | Arial/Helvetica; Georgia apenas em `em` de título, citações e notas |

Regras de uso:

- Mobile-first: 16 px de margem no celular, 24 px no tablet e no máximo
  1240 px no mural/1170 px no workspace; sem largura fixa.
- Área de toque mínima de 48 px nos botões principais e 40 px nos compactos;
  alvos de ícone mantêm dimensão confortável no celular. A navegação inferior
  usa alvos de 48 px e `env(safe-area-inset-bottom)`.
- Em telas até 760 px, usa `100dvh` quando disponível, campos com fonte de
  16 px (evita zoom automático no iOS) e filtros com rolagem horizontal que
  ficam fixos no topo durante a rolagem; breakpoints adicionais em 480 e 320 px
  ajustam tipografia e espaçamento.
- Prévia de oportunidade no mural mobile usa bottom sheet com altura máxima de
  `min(82dvh, 720px)`, handle, botão de fechar de 44 px e foco inicial no
  botão de fechar; o fluxo de interesse permanece na página de detalhe.
- Um `<h1>` por página; títulos em Arial com peso alto e destaques em Georgia.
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
