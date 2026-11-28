---
title: Especificação frontDoFront
description: Material original entregue para a reformulação do frontend do LIA
area: product
tags: [frontend, design, ux, specification, handoff]
used-by: [development, analysis, review]
priority: high
last-reviewed: 2026-11-28
---

# Especificação `frontDoFront`

Este diretório guarda o material original usado como direção da reformulação do
frontend. Ele é **referência de produto e linguagem visual**, não fonte
autoritativa de contrato de API nem de estado do código.

## Material entregue

| Arquivo/diretório | Papel |
|---|---|
| [`o site novo/`](o%20site%20novo/) | **Código-fonte Next.js entregue pelo dono**: identidade visual vigente e páginas de referência. Pasta preservada na máquina e versionada; não remover nem renomear. |
| [`CONTEXTO_IA_LIAHONA.txt`](CONTEXTO_IA_LIAHONA.txt) | Travas de segurança, LGPD, menores, moderação e formato `[BLOQUEIO]`/`[ALERTA]`. |
| [`pi.txt`](pi.txt) | Especificação original do produto (1024 linhas). Usar como histórico de intenção. |
| `stitch_powerhouse_workspace_ready/pi_13a241.txt` | Cópia idêntica de `pi.txt`; não é uma versão alternativa. |
| [`stitch_powerhouse_workspace_ready/lia_design_system.md`](stitch_powerhouse_workspace_ready/lia_design_system.md) | Design system “Praça Digital”: paleta, tipografia, espaçamento, raios e motion. |
| [`stitch_powerhouse_workspace_ready/frontend_brief_d23630.md`](stitch_powerhouse_workspace_ready/frontend_brief_d23630.md) | Resumo executivo com essência, personas, rotas e restrições. |
| `stitch_powerhouse_workspace_ready/*/code.html` | 27 mockups HTML (mural, busca, detalhe, auth, dashboards, perfis, notificações, cursos, admin e estados). |

## Como usar

- Em conflito de **contrato**, prevalecem `docs/STATUS.md`, o código em
  `develop` e `docs/10-api.md`. Em conflito de **identidade visual**, a pasta
  `o site novo/` (`app/globals.css`, `app/lia-pages.css`, `components/`) é a
  fonte autoritativa. Este material orienta **como** mostrar; não cria contratos.
- A pasta `o site novo/` fica na máquina e no repositório como referência
  permanente. Ela é um protótipo Next.js com dados de demonstração: copie o
  visual e a copy, nunca as chamadas de API simuladas nem os dados falsos.
- `pi.txt` mistura o MVP atual com evoluções futuras e blocos genéricos de
  prompt. Papéis `EMPLOYER`/`BOTH`, status `OPEN/IN_PROGRESS`/`PENDING`, chat,
  empresas separadas, ATS e curadoria automática **não** fazem parte do escopo
  implementado.
- O modelo vigente continua `WORKER`/`RECRUITER`/`ADMIN`, com ADR-018 apenas
  proposta.
- O guia consolidado da dinâmica “LIA + classificados” está em
  [`../24-mvp-marketplace-spec.md`](../24-mvp-marketplace-spec.md): ele transforma
  as intenções acima em jornadas, regras e wireframes, marcando o que é real,
  adaptado ou bloqueado antes de qualquer implementação.
- Os mockups de cursos/certificados, moderação/denúncia e “Minha loja” mostram
  intenção de produto, mas não têm contrato confirmado no backend desta entrega.
  Não foram implementados.

## O que foi aproveitado

- Linguagem humana e pt-BR: “Tenho interesse”, “contratante”, “Criar conta”,
  “Ver detalhes” e “Publicar oportunidade”.
- Acesso público às oportunidades: feed, busca, detalhe e avaliações sem login.
- Mobile-first, cards com respiro, contraste real e estados de carregamento,
  erro e vazio.
- Identidade vigente do `o site novo/`: areia `#FBF9F5`, azul-petróleo
  `#003441`, terracota `#97472E`, verde `#1E7A6E`, tinta `#173237`, Arial e
  Georgia para destaques; raios de 9–16 px e área de toque de 48 px. Esse CSS
  substitui o design system “Praça Digital” anterior onde há conflito.
- Metáfora sutil de orientação (bússola/caminho), sem iconografia religiosa.

## Aderência e pendências (para a próxima IA)

A PR #65 entregou a primeira reformulação visual e a PR #66 trocou casca,
tokens, classes e copy pelo CSS do `o site novo/` sem alterar contratos de API.
A PR #68 adapta esse mesmo visual ao formato mobile (navegação inferior
pública, `safe-area`, `dvh`, bottom sheet de prévia no mural) e abre as rotas que
antes eram apenas aliases. O PR #69 refina metadata por
rota, rastreabilidade dos cards/paginação, alvos de toque e o texto de
privacidade para descrever a visibilidade real do perfil. O que restou está
separado abaixo para impedir que intenção de protótipo vire promessa de produto.

| Situação | Itens | Como proceder |
|---|---|---|
| **Aplicado** | Feed com hero/trust strip/filtros/cards laterais, busca avançada, detalhe com “Tenho interesse” e modal de WhatsApp, casca de auth, sidebar workspace e navegação inferior mobile, dashboards, candidaturas, notificações, perfil, interessados, admin/learning e estados 403/404/erro/vazio. | Não refazer. Revisar apenas se houver regressão ou decisão nova. |
| **Rotas do protótipo** | `/recruiter`, `/recruiter/profile` e `/privacy` agora têm página própria. | Continuam sem contrato novo: reaproveitam dashboard, perfil de `RECRUITER` e painel LGPD reais. Não viraram “empresas separadas”. |
| **Formato mobile** | Navegação inferior nas áreas pública e autenticada, prévia em bottom sheet no mural, `safe-area`, `dvh` e alvos de 44 px. | Mesma identidade do `o site novo/`; sem PWA, service worker ou app nativo sem ADR. |
| **SEO/LGPD aplicados** | Metadata por rota sem `og:image` inventado, links rastreáveis no mural/busca, `robots.txt`, aviso de privacidade alinhado à API, ADMIN fora da autoexclusão. | Canonical host, `sitemap.xml` e prerender seguem dependendo de deploy/ADR; não afirmar conformidade jurídica. |
| **Pendente, exige decisão** | “Minha loja”, fila de moderação/denúncias, auditoria consultável, autorização/expiração/verificação de vagas externas, notificação “Certificado disponível”. | Não implementar fachada: definir contrato, papéis, responsável e base legal primeiro. |
| **Condicionado a licença** | Imagem editorial de abertura do mural. | Usar apenas asset com origem e licença confirmadas; não copiar URL do protótipo. |

Os títulos e botões dos mockups são referência de texto, não prova de
funcionalidade. “Publicada no LIA” significa **origem da vaga**, não verificação
jurídica. “Simular candidatura enviada” é artefato de protótipo: a ação real é
`POST /opportunities/:id/apply`.

## Riscos registrados para decisão futura

Os itens abaixo vêm do material entregue e **não** foram resolvidos nesta
entrega. Eles ficam registrados aqui para não serem tratados como funcionalidade
pronta.

- `[BLOQUEIO]` Publicar vagas copiadas de grupos sem autorização registrada do
  autor/empresa, criar perfil de terceiro a partir dessas postagens ou expor
  telefone/print sem base legal definida. Alternativa segura: manter origem e
  data visíveis, coletar o mínimo e revisar antes de publicar.
- `[BLOQUEIO]` Não afirmar conformidade com LGPD: inventário de dados, aviso de
  privacidade, canal do titular, retenção/exclusão e análise de fornecedores
  ainda precisam de decisão e revisão jurídica.
- `[BLOQUEIO]` Não lançar para menores sem análise de acesso provável prevista
  no ECA Digital. A recomendação do material é MVP 18+, sem jovem aprendiz e sem
  chat; autodeclaração não basta para conteúdo proibido a menores.
- `[BLOQUEIO]` Não implementar denúncia/moderação “de fachada”: sem fila,
  protocolo, histórico, motivo, contestação e responsável, o botão não protege
  ninguém. Requer contrato, backend e decisão operacional.
- `[ALERTA]` ADR-019 mantém Bearer JWT em `localStorage`; o material recomenda
  cookie HttpOnly + Secure + SameSite com CSRF. Não alterar a auth sem uma ADR
  nova e plano de revogação de sessões.
- `[ALERTA]` O dono prefere Sass/CSS puro; o projeto usa Tailwind 4 + shadcn/ui
  sobre `@base-ui/react`. Migrar agora exige substituir primitivos, tokens e
  utilitários. Custo/benefício deve ser apresentado antes de qualquer migração.
- `[ALERTA]` Cursos, certificados e “Minha loja” aparecem nos mockups/spec;
  implementação depende de contrato, licença de conteúdo e decisão de produto.

## Related Documents

- [Briefing de frontend](../frontend-brief.md)
- [Design System](../08-design-system.md)
- [Status](../STATUS.md)
- [API](../10-api.md)
- [Segurança](../18-security.md)
