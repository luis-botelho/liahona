---
name: "LIA — Praça Digital"
description: "Design system acolhedor, confiável e comunitário para o LIA (Local Intelligence for Assistance), conectando trabalhadores, comerciantes e oportunidades locais em Mambucaba."
---

## Overview

O **LIA (Local Intelligence for Assistance)** é uma praça digital bem cuidada para a comunidade de Parque Mambucaba (Angra dos Reis). O sistema visual equilibra **proximidade humana** e **confiança profissional**: evita a frieza de dashboards corporativos cinzas e abraça uma paleta quente e natural inspirada no litoral e na vizinhança.

- **Personalidade:** Acolhedora, prática, confiável e direta.
- **Público-alvo:** Jovens em busca do primeiro emprego (uso exclusivo no celular), comerciantes locais com pouco tempo, profissionais autônomos construindo reputação e recrutadores regionais.
- **Estilo:** Minimalismo orgânico e funcional — superfícies em areia clara (`#FBF9F5`), hierarquia tipográfica clara, cartões com respiro e metáfora sutil de bússola e caminho (orientação sem conotação religiosa).

## Colors

A paleta combina um azul-petróleo profundo (`primary`) para transmitir estabilidade e confiança institucional, com terracota suave (`secondary`) para calor humano e destaques de comunidade, e verde-lagoa (`tertiary`) para ações de sucesso e crescimento. Os fundos usam tons de areia quente em vez de cinza industrial.

- **Primary (Azul-Petróleo):** Âncora de confiança para cabeçalhos, navegação ativa e ações principais.
- **Secondary (Terracota):** Acento acolhedor para badges de destaque, recomendações e momentos de conexão.
- **Tertiary (Verde-Lagoa):** Sinaliza progresso, vagas compatíveis, certificados e confirmações positivas.
- **Neutral (Areia Quente):** Superfícies respiráveis que garantem conforto de leitura sob luz natural no celular.

```yaml
colors:
  success: "#1E7A6E"
  warning: "#B45309"
  light:
    primary: "#003441"
    on-primary: "#FFFFFF"
    primary-container: "#0F4C5C"
    on-primary-container: "#87BBCE"
    secondary: "#97472E"
    on-secondary: "#FFFFFF"
    secondary-container: "#FE997A"
    on-secondary-container: "#772F18"
    tertiary: "#003630"
    on-tertiary: "#FFFFFF"
    tertiary-container: "#004F46"
    on-tertiary-container: "#6FC2B4"
    error: "#BA1A1A"
    on-error: "#FFFFFF"
    error-container: "#FFDAD6"
    on-error-container: "#93000A"
    background: "#FBF9F5"
    on-background: "#1B1C1A"
    surface: "#FBF9F5"
    surface-dim: "#DBDAD6"
    surface-bright: "#FBF9F5"
    surface-container-lowest: "#FFFFFF"
    surface-container-low: "#F5F3EF"
    surface-container: "#EFEEEA"
    surface-container-high: "#EAE8E4"
    surface-container-highest: "#E4E2DE"
    on-surface: "#1B1C1A"
    surface-variant: "#DCE4E7"
    on-surface-variant: "#40484B"
    outline: "#70787C"
    outline-variant: "#C0C8CB"
    inverse-surface: "#30312E"
    inverse-on-surface: "#F2F0ED"
    inverse-primary: "#9ACEE1"
    shadow: "#000000"
    scrim: "#000000"
  dark:
    primary: "#9ACEE1"
    on-primary: "#003542"
    primary-container: "#0F4C5C"
    on-primary-container: "#87BBCE"
    secondary: "#FFB59F"
    on-secondary: "#5B1A05"
    secondary-container: "#793019"
    on-secondary-container: "#FF9B7D"
    tertiary: "#82D5C7"
    on-tertiary: "#003731"
    tertiary-container: "#004F46"
    on-tertiary-container: "#6FC2B4"
    error: "#FFB4AB"
    on-error: "#690005"
    error-container: "#93000A"
    on-error-container: "#FFDAD6"
    background: "#131412"
    on-background: "#E4E2DE"
    surface: "#131412"
    surface-dim: "#131412"
    surface-bright: "#393937"
    surface-container-lowest: "#0E0E0D"
    surface-container-low: "#1B1C1A"
    surface-container: "#1F201E"
    surface-container-high: "#2A2A28"
    surface-container-highest: "#343533"
    on-surface: "#E4E2DE"
    surface-variant: "#40484B"
    on-surface-variant: "#C0C8CB"
    outline: "#8A9295"
    outline-variant: "#40484B"
    inverse-surface: "#E4E2DE"
    inverse-on-surface: "#30312E"
    inverse-primary: "#306576"
    shadow: "#000000"
    scrim: "#000000"
```

## Typography

A tipografia une **Instrument Serif** para títulos de impacto e aberturas editoriais com **Instrument Sans** para toda a leitura funcional, botões, filtros e cartões — garantindo legibilidade imediata em telas de 360px. **Spline Sans Mono** é reservada para códigos de verificação de certificados e identificadores técnicos.

```yaml
typography:
  display-lg:
    fontFamily: "Instrument Serif"
    fontSize: 44px
    fontWeight: 400
    lineHeight: 48px
    letterSpacing: -0.5px
  display-lg-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 32px
    fontWeight: 400
    lineHeight: 36px
    letterSpacing: -0.25px
  headline-lg:
    fontFamily: "Instrument Serif"
    fontSize: 36px
    fontWeight: 400
    lineHeight: 42px
    letterSpacing: -0.25px
  headline-lg-mobile:
    fontFamily: "Instrument Serif"
    fontSize: 28px
    fontWeight: 400
    lineHeight: 34px
    letterSpacing: -0.25px
  headline-md:
    fontFamily: "Instrument Sans"
    fontSize: 22px
    fontWeight: 600
    lineHeight: 28px
    letterSpacing: -0.2px
  title-lg:
    fontFamily: "Instrument Sans"
    fontSize: 18px
    fontWeight: 600
    lineHeight: 24px
    letterSpacing: 0px
  title-md:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 600
    lineHeight: 22px
    letterSpacing: 0px
  body-lg:
    fontFamily: "Instrument Sans"
    fontSize: 16px
    fontWeight: 400
    lineHeight: 24px
    letterSpacing: 0px
  body-md:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 400
    lineHeight: 20px
    letterSpacing: 0.1px
  label-lg:
    fontFamily: "Instrument Sans"
    fontSize: 14px
    fontWeight: 600
    lineHeight: 20px
    letterSpacing: 0.1px
  label-md:
    fontFamily: "Instrument Sans"
    fontSize: 12px
    fontWeight: 600
    lineHeight: 16px
    letterSpacing: 0.2px
  label-sm:
    fontFamily: "Instrument Sans"
    fontSize: 11px
    fontWeight: 500
    lineHeight: 14px
    letterSpacing: 0.3px
  mono-sm:
    fontFamily: "Spline Sans Mono"
    fontSize: 12px
    fontWeight: 500
    lineHeight: 16px
    letterSpacing: 0.4px
```

## Layout & Spacing

O sistema adota **Mobile-First** estrito em grade fluida de 4 colunas com margens de `16px` (`page-margin`) para smartphones (360px–390px), expandindo para 8 colunas em tablet e 12 colunas centralizadas (máximo `1200px`) em desktop. A escala de espaçamento segue múltiplos de `4px` e `8px`, com áreas de toque mínimas de `44x44px` em todos os controles interativos.

```yaml
spacing:
  gutter-xs: 4px
  gutter-sm: 8px
  gutter-md: 16px
  gutter-lg: 24px
  gutter-xl: 32px
  section: 40px
  page-margin: 16px
```

## Elevation & Depth

A profundidade é construída por **camadas tonais** (`surface` → `surface-container-low` → `surface-container-lowest`) combinadas com bordas sutis (`outline-variant` com baixa opacidade). Cartões principais sobre o fundo de areia utilizam `surface-container-lowest` (`#FFFFFF`) com borda discreta de `1px` e sombra ambiente quase imperceptível, evitando sombras pesadas ou efeitos de vidro borrado (`backdrop-blur`). Modais e folhas de ação usam elevação limpa com scrim escuro semitransparente.

## Shapes

Os cantos são moderadamente arredondados para transmitir acolhimento sem parecerem infantis. Cartões de oportunidade usam `lg` (`16px`), botões e campos de entrada usam `md` (`12px`), e badges/chips de filtro usam `full` (`9999px`) para facilitar a leitura rápida em listas densas.

```yaml
rounded:
  sm: 4px
  DEFAULT: 8px
  md: 12px
  lg: 16px
  xl: 24px
  full: 9999px
```

## Motion & Micro-interaction

As transições são rápidas, funcionais e discretas — apenas `transform`, `opacity` e `color` são animados, respeitando `prefers-reduced-motion`. Feedbacks de toque e hover respondem em `120ms`, enquanto aberturas de modais e gavetas desaceleram em `240ms`. Nenhuma animação decorativa ou em loop é permitida.

```yaml
motion:
  state-change:
    duration: 120ms
    delay: 0ms
    timingFunction: ease-out
  surface-enter:
    duration: 240ms
    delay: 0ms
    timingFunction: cubic-bezier(0.2, 0, 0, 1)
  surface-exit:
    duration: 160ms
    delay: 0ms
    timingFunction: cubic-bezier(0.3, 0, 1, 1)
```

## Voice & Content Strategy

- **Tom de voz:** Brasileiro, direto, humano e respeitoso. Fala como um vizinho prestativo, nunca como um sistema burocrático.
- **Capitalização:** Sentence case em títulos, botões, badges e navegação ("Encontrar oportunidades", "Tenho interesse", "Publicar oportunidade").
- **Terminologia:** Use "Emprego" e "Serviço" (nunca `JOB` ou `SERVICE` na UI); "Trabalhador" e "Recrutador" (nunca `WORKER` ou `RECRUITER`).
- **Botões e ações:** Sempre verbos claros orientados ao resultado ("Tenho interesse", "Ver detalhes", "Entrar no LIA", "Candidatar-se").
- **Estados vazios e erro:** Sempre em pt-BR, explicando o que aconteceu e oferecendo uma ação clara de recuperação ("Tentar novamente", "Limpar filtros").
- **Privacidade e procedência:** Sempre identificar claramente quando uma oportunidade é de fonte externa e nunca expor contato de WhatsApp sem consentimento explícito.

## Components

Component implementations live as individual HTML sticker sheet files in
`components/`. Each file contains the canonical, styled HTML components with
`<!-- COMPONENT: name -->` comment markers. Read each file before use.

- **Badge** → `@components/badge.html` — `badge-numeric`, `badge-dot`
- **Button** → `@components/button.html` — `button-primary`, `button-icon`, `button-with-icon`
- **Card** → `@components/card.html` — `card-elevated`, `card-action`, `card-interactive`, `card-interactive-2`
- **Input Field** → `@components/input-field.html` — `input-field-text`, `input-field-icon`
- **Modal** → `@components/modal.html` — `modal-standard`, `modal-alert`, `modal-drawer`
