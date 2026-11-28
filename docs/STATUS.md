---
title: LIA — Status Atual
description: Snapshot operacional do projeto para agentes de IA e desenvolvedores
area: product
tags: [status, handoff, operations]
used-by: [development, review, debug, analysis]
priority: critical
last-reviewed: 2026-11-28
---

# LIA — Status Atual

> Atualizado em 28/11/2026. Esta é a primeira leitura obrigatória antes de
> qualquer mudança. Em caso de conflito, código + STATUS vencem documentos antigos.

## Resumo

- **Branch de integração:** `develop` (ADR-022). `main` está defasada e não recebe
  trabalho direto.
- **Estado do MVP:** completo. Todas as 9 epics marcadas como implementadas em
  `docs/epics/`. Issues #1–#12, #25 e #30 fechadas com evidência.
- **Backend:** Fastify 5 + Prisma 7 + PostgreSQL (PGlite no dev local); **77 testes**, lint e build OK.
- **Frontend:** React + Vite + React Query; **24 testes**, lint sem erros e build
  OK. O redesenho para paridade visual com o `o site novo/` foi integrado em
  `develop` pelo PR #66 e o formato mobile pelo PR #68. Restam apenas 3 avisos
  preexistentes do React Compiler em `watch()` do React Hook Form.
- **Última entrega integrada em `develop`:** PR #72 —
  `docs: registra handoff operacional para retomada (#72)`.
- **State:** PRs #61 a #72 mergeados em `develop`. A linha de base do MVP
  anterior é `cd121f1` (#60). O material `docs/frontDoFront/` traz intenções
  que não viraram contrato e continuam fora de escopo até decisão explícita.

## Entregas recentes em `develop`

| PR | Escopo |
|----|--------|
| #52 | Sessão: `jti`, `tokenVersion`, `/auth/me`, recuperação de senha (ADR-019) |
| #53 | Busca de oportunidades e profissionais + `/search` |
| #54 | Ciclo de vida de oportunidades e pipeline de candidaturas |
| #55 | Avaliações verificadas e perfil público |
| #56 | Central de notificações e preferências |
| #57 | Governança `ADMIN` (ADR-020) |
| #58 | Indicadores `/admin/metrics`, health e `requestId` |
| #59 | Foto de perfil por URL e detalhes do perfil público |
| #60 | Sincronização final de documentação |
| #61 | Handoff para IA, ADR-021 a ADR-024, segurança/UX e CI com Postgres |
| #62 | Correção da chave do rate limit, logs ADMIN e Vitest 5 no backend |
| #63 | Sincronização final do STATUS e índice RAG |
| #64 | Briefing de frontend para redesenho da interface |
| #65 | Redesenho “Praça Digital” do frontend e stack local com PGlite |
| #66 | Paridade visual com o site novo, preservando contratos e dados reais |
| #67 | Registro do PR #66 no status e no changelog |
| #68 | Formato mobile e telas adicionais (`/privacy`, `/recruiter`) |
| #69 | SEO, privacidade e refinamentos mobile |
| #70 | Alinhamento da API local na porta 3344 e prevenção de telas vazias |
| #71 | Especificação do MVP híbrido e atalhos de publicação para `WORKER`/`RECRUITER` |
| #72 | Handoff operacional para fechar o terminal e retomar em outra IA |

## Entregas #61 a #64 (mergeadas em `develop`)

- **Handoff para IA:** `AGENTS.md` (raiz/backend/frontend), `.opencode/` com
  agentes, comandos e skills, `docs/STATUS.md`, `docs/13-runbook.md`,
  `docs/15-development-guide.md`, `docs/ai/` e gerador determinístico
  `scripts/build-knowledge-index.mjs`.
- **Bootstrap ADMIN (ADR-021):** `npm run db:bootstrap-admin`, seed demo com
  `admin@liahona.app`, seed bloqueado fora de `NODE_ENV=development`.
- **Briefing de frontend:** `docs/frontend-brief.md` reúne essência, personas,
  rotas obrigatórias, direção visual, regras de acessibilidade/consentimento,
  restrições técnicas e um prompt resumido para redesenhar a interface.
- **Segurança (ADR-024):** segredo JWT validado (placeholder rejeitado),
  `JWT_EXPIRES_IN` restrito, rate limit global e em auth (5/15 min por IP+e-mail),
  headers de segurança, CORS obrigatório em produção, error handler que não vaza
  detalhes de erro, reset de senha atômico e com token único, `devToken` só com
  flag explícita, limpeza de tokens expirados, consentimento de WhatsApp para
  recrutadores, audit logs de ações ADMIN e dependências atualizadas.
- **CI:** jobs de docs (`--check`), auditoria de dependências (backend critical;
  frontend high) e integração com Postgres efêmero (migrate + seed + bootstrap + `/health`).
- **UX/acessibilidade:** `lang`/título pt-BR, tipografia em camada base, skip link e
  foco por rota, `<h1>` real por página, erros inline anunciados, modal com Escape e
  foco, confirmação de ações destrutivas, validação de URLs externas/avatar, rota
  404, estados de carregamento/erro/vazio, ADMIN sem links de WORKER e consentimento
  de WhatsApp do recrutador no formulário de perfil.

## Redesenho entregue na #65

- **Material de origem:** `docs/frontDoFront/` contém `CONTEXTO_IA_LIAHONA.txt`,
  `pi.txt`, o design system “Praça Digital”, o briefing resumido e 27 mockups
  HTML. É referência visual/de produto; contratos continuam em `docs/10-api.md`.
- **Frontend:** tokens institucionais, fontes locais (Instrument Serif/Sans e
  Spline Sans Mono), raios de 12/16 px, alvos de toque de 44 px, menu e
  navegação inferior no mobile, feed, busca, detalhe, auth e estados vazios/de
  erro alinhados ao material entregue.
- **Fora de escopo:** “Minha loja”, moderação/denúncia, auditoria consultável e
  campos de autorização/expiração de vagas externas não têm contrato no backend
  e não foram implementados. Cursos, certificados e avaliações já existiam e
  apenas receberam alinhamento de copy visual.
- **Riscos:** `[BLOQUEIO]`/`[ALERTA]` de LGPD, menores, sessão em `localStorage`
  vs cookie HttpOnly e Tailwind vs Sass registrados em
  `docs/frontDoFront/README.md` e `docs/18-security.md`.

## Formato mobile e telas adicionais

- **Navegação:** as áreas pública e autenticada usam navegação inferior mobile.
  Na área pública existem quatro destinos (Início, Buscar, Privacidade e
  Entrar/Para você/Perfil conforme a sessão); no workspace os destinos continuam
  separados por papel `WORKER`/`RECRUITER`/`ADMIN`.
- **Telas com rota real:** `/privacy` passa a ser uma página pública com
  explicação sobre dados, consentimento de WhatsApp e as ações reais de
  exportar/excluir quando há sessão. `/recruiter` e `/recruiter/profile` viram
  rotas protegidas para `RECRUITER`, reaproveitando o dashboard e o perfil
  reais; não criam entidade de empresa nem contrato novo.
- **Mural mobile:** tocar em um card abre prévia em bottom sheet alimentada por
  `GET /opportunities/:id`, com loading/erro/vazio e link para a página de
  detalhe. “Tenho interesse” e WhatsApp continuam apenas no detalhe.
- **CSS:** `site.css` passa a usar `100dvh` quando disponível, `safe-area` em
  topbar/sidebar/navegação inferior, alvos de toque de 44 px e breakpoints
  extras em 480/320 px. Campos usam 16 px no mobile para evitar zoom no iOS.
- **Fora de escopo:** PWA/installável, service worker, app nativo/React Native,
  “Minha loja”, moderação, auditoria, chat e notificação de certificado seguem
  exigindo decisão/ADR própria; a meta `theme-color` no `index.html` não altera
  esse estado.

## SEO, privacidade e refinamento mobile (PR #69)

- **Metadata por rota:** `usePageMeta`/`lib/seo.ts` aplicam `title`, `description`,
  canonical, `robots`, Open Graph e Twitter Cards no cliente; `/login`, `/admin`,
  painéis, perfil, aprendizado e 403/404 ficam com `noindex`. `index.html` mantém
  metadados genéricos para o primeiro HTML. Não há `og:image` sem origem/licença
  confirmada nem JSON-LD de vaga/curso com os contratos atuais.
- **Rastreabilidade:** títulos e “Ver detalhes” dos cards são `<a href>` também no
  mobile (a prévia abre com `preventDefault`); paginação da busca virou `<Link>`.
  O mural mostra todas as oportunidades devolvidas pela API, sem contador fixo.
- **Acessibilidade mobile:** âncoras com foco/rolagem (`useHashFocus`), `<h1>` na
  confirmação do certificado, alvos de toque ≥44 px e piso de 11–12 px nos
  textos de apoio das áreas principais. Micro-rótulos decorativos do CSS
  portado podem permanecer abaixo de 11 px.
- **QA headless (375×812 e 320×700):** 19 rotas e fluxos de prévia/ância LGPD sem
  overflow horizontal, sem título ou canonical ausentes e sem erros de console
  (exceto o 404 esperado em `/certificates/INVALID`).
- **Privacidade:** o aviso de `/privacy` descreve a visibilidade real do perfil
  (busca por recrutadores quando ativada, WhatsApp só com `whatsappOptIn`);
  botões de exportar/excluir são links que chegam ao painel na própria página.
  O painel mostra consentimentos de worker e recrutador e consulta apenas o
  perfil correspondente ao papel. Cadastro com e-mail existente usa mensagem
  genérica (409), e `returnTo` não carrega termos de busca.
- **Governança:** `POST /account/delete` rejeita `ADMIN` (regra pura testada), e
  o painel oculta a autoexclusão para esse papel. A documentação de exportação
  esclarece que identificadores opacos e comentários de terceiros podem aparecer
  no JSON — sem e-mail ou senha de outras pessoas.
- **Download:** a URL temporária do JSON/currículo é revogada com atraso para não
  cancelar o download no Safari mobile.
- **Pendente (decisão):** host canônico, `sitemap.xml` dinâmico, prerender/SSR e
  previews sociais por rota dependem de deploy/ADR. `robots.txt` já existe em
  `frontend/public/` e será ajustado ao host definitivo. Conformidade jurídica,
  canal do titular e retenção seguem como `[BLOQUEIO]`. Nada mudou em ADR-019.

## Dinâmica híbrida de busca e publicação

- A especificação consolidada do MVP está em `docs/24-mvp-marketplace-spec.md`.
  Ela transforma o guia de marketplace enviado pelo dono em jornadas do
  candidato, da empresa, do prestador e do visitante, fluxograma, arquitetura de
  informação, regras, 22 wireframes textuais, microcopy, modelo de dados,
  roadmap e riscos.
- A dinâmica adotada é “LIA + classificados”: identidade visual mantida, busca
  pública primeiro e publicação de oportunidade real (`JOB` ou `SERVICE`) pelo
  próprio usuário autenticado. Não existe post genérico.
- O que o guia pedia e o contrato não suporta ficou marcado como `[BLOQUEIO]` ou
  `[FASE 2]`: empresas separadas, demandas/propostas/contratos, mensagens,
  salvar/alertas, denúncia/moderação, blog, salário, status novos, múltiplos
  papéis no mesmo cadastro, PWA e prerender/SSR. Nenhuma fachada foi criada.
- Para tornar a publicação realmente visível no dia a dia, `WORKER` passa a ter
  “Publicar serviço” no dashboard, no menu lateral, no topo do workspace e na
  navegação inferior das páginas públicas quando autenticado. `RECRUITER`
  mantém os atalhos equivalentes; `ADMIN` continua sem publicação.
- A ação continua chamando `POST /opportunities` com o tipo permitido pelo
  papel. Nenhum campo, enum ou permissão nova foi introduzida no backend.

## Handoff para a próxima IA

Para fechar o terminal e retomar depois, use `docs/25-ia-handoff.md`: ele contém
o commit exato, os comandos de subida dos servidores, as decisões vigentes e os
próximos passos executáveis. Antes de mexer no front, leia nesta ordem:
`AGENTS.md`, este `STATUS.md`, `docs/25-ia-handoff.md`,
`docs/24-mvp-marketplace-spec.md`, `docs/frontDoFront/README.md`,
`docs/frontDoFront/CONTEXTO_IA_LIAHONA.txt` e `docs/10-api.md`. A identidade visual vigente está em
`docs/frontDoFront/o site novo/` (`app/globals.css`, `app/lia-pages.css`,
`components/`); os 27 HTMLs antigos são referência secundária. **Contrato é o
código + API documentada.**

- **Base da entrega atual:** a #65 entregou o primeiro redesenho, a #66 trocou
  shells, tokens, classes e copy pelo CSS do `o site novo/` e a #68 completou o
  formato mobile com navegação inferior, bottom sheet e rotas adicionais —
  sempre mantendo rotas, hooks, mutations, guards e estados reais. O CSS portado
  está em `frontend/src/styles/site.css` e é importado depois de `index.css` em
  `main.tsx`.
- **Regras de conversão:** nunca trazer dados de demonstração, contadores
  (`03`, `65%`, `02/08/36`, `4,8/12`), estados “salvo/interesse registrado” ou
  textos “demonstrativo” do protótipo. Onde o protótipo mostra número fixo, o
  frontend usa o valor do React Query; onde ele simula ação, o frontend chama a
  API real.
- **Rotas do protótipo sem contrato novo:** `/recruiter` e
  `/recruiter/profile` agora são rotas protegidas de `RECRUITER` que reusam
  dashboard/perfil reais; `/privacy` é página pública com as ações LGPD reais
  quando há sessão. Rotas adicionais (`/reset-password`, `/admin`, `/learning`,
  `/certificates/:code`, `/opportunities/:id/edit`, `/403`, `*`) seguem intactas.
- **Revisão responsiva:** conferida em 1920/1440/1024/768/375/320 px nesta
  entrega, sem rolagem horizontal, com navegação inferior apenas até 760 px,
  alvos de toque de 44/48 px e filtros fixos no topo durante a rolagem. Nenhum
  `LoadingState`, `ErrorState`, `EmptyState`, toast ou `returnTo` foi removido.
  Imagem de abertura do mural só com origem/licença confirmada.
- **Exige decisão/contrato antes de implementar:** “Minha loja” (sem rota nem
  modelo), denúncia/moderação com fila/protocolo/responsável, auditoria
  consultável, autorização/expiração/verificação de vagas externas e aviso de
  “Certificado disponível” (fora do enum `NotificationType`). Não criar fachada.
- **Travas que continuam valendo:** `[BLOQUEIO]` de LGPD, menores/ECA Digital e
  publicação de vagas de terceiros; `[ALERTA]` de ADR-019 vs cookie HttpOnly e
  de Tailwind vs Sass. Não migrar auth ou estilos sem ADR nova e custo apresentado.
- **Como continuar:** uma entrega por branch a partir de `develop` atualizado,
  commits convencionais, PR contra `develop`, squash com `(#N)`, docs e índice
  RAG atualizados no mesmo PR. Não implementar ADR-018, chat, empresas, statuses
  novos, cursos/certificados ou moderação sem pedido explícito.

## Decisões vigentes

- **ADR-019** — Bearer JWT em `localStorage` com revogação por `jti`/`tokenVersion`.
- **ADR-020** — Papel `ADMIN` transitório para governança; nunca aceito no cadastro.
- **ADR-021** — Bootstrap seguro do primeiro ADMIN.
- **ADR-022** — `develop` como branch de integração.
- **ADR-023** — Índice de conhecimento determinístico para RAG.
- **ADR-024** — Endurecimento de segurança da API.
- **ADR-025** — PGlite local para desenvolvimento; produção segue em PostgreSQL.
- **ADR-018** — Modelo de capacidades: proposta, **não implementada**.
- ADR-017 e ADR-009 foram substituídas; consulte `docs/decisions/INDEX.md`.

## O que NÃO foi validado localmente

- **Integração com PostgreSQL real:** o ambiente local usa PGlite (ADR-025) com
  o mesmo protocolo; o job `integration` do CI cobre migrations/seed/bootstrap em
  PostgreSQL efêmero real.
- **Envio real de WhatsApp/e-mail:** modo simulado; exige credenciais e provedor.
- **Deploy:** `docs/19-deployment.md` descreve o fluxo desejado; não existe workflow
  de deploy no GitHub Actions ainda.
- **`npm audit` do backend:** 3 advisories `high` restantes são da cadeia de
  ferramentas Prisma 7 (`@prisma/config`/`effect`), que é dependência runtime de
  `@prisma/client` 7 e não é expedida como serviço; nenhum advisory `critical`.
- **`npm audit` do frontend:** 0 `high`/`critical`; restam 4 `moderate` monitorados.
- **`npm audit` do backend:** 0 `critical`; restam 3 `high` na cadeia Prisma 7.
- **Build do frontend:** único aviso restante é o tamanho do bundle principal
  (~713 kB, incluindo fontes locais); sem erro. Code-splitting fica como melhoria futura.

## Próximos passos priorizados

1. ~~Confirmar o job `integration` no CI com o Postgres efêmero.~~ ✅ confirmado em
   `a056aab` (migrate + seed + bootstrap idempotente + `/health`).
2. Ajustes visuais pendentes listados no handoff acima (copy de auth/perfil,
   ação “Ver interessados” e revisão dos 9 mockups desktop).
3. Componentes de teste com jsdom/Testing Library para formulários e modal.
4. Provedor de e-mail real para recuperação de senha (hoje simulado).
5. Registro auditável de consentimento LGPD (tabela de consentimentos).
6. Decisão formal sobre ADR-019 vs cookie HttpOnly e sobre Tailwind vs Sass.
7. Definir contrato para “Minha loja”, moderação/denúncia e auditoria antes de
   qualquer implementação.
8. Workflow de deploy com health check pós-deploy.
9. Evoluir ADR-018 (modelo de capacidades) — fora do escopo atual.
10. Seguir `docs/24-mvp-marketplace-spec.md`: fechar contrato de
    demandas/propostas, alertas e moderação antes de prometer blog, chat ou PWA.

## Como validar

```sh
cd backend && DATABASE_URL='postgresql://localhost:5432/lia' npx prisma generate \
  && npm run lint && npm test && npm run build
cd ../frontend && npm run lint && npm test && npm run build
cd .. && node scripts/build-knowledge-index.mjs --check
```

Para rodar sem PostgreSQL/Docker: `cd backend && npm run dev:local` (API na
`:3344`; use `PORT=3345` se essa porta estiver ocupada) e, em outro terminal,
`cd frontend && npm run dev`. O padrão versionado em
`frontend/.env.development` e no fallback de `src/services/api.ts` já aponta
para `http://localhost:3344`; `.env.local` pode sobrescrever sem ser versionado.

## Related Documents

- [AGENTS.md](../AGENTS.md)
- [Briefing de frontend](frontend-brief.md) — essência, rotas e restrições para redesenhar a UI
- [Runbook](13-runbook.md)
- [Guia de desenvolvimento](15-development-guide.md)
- [API](10-api.md)
- [Segurança](18-security.md)
- [ADR Index](decisions/INDEX.md)
- [Base de conhecimento RAG](ai/README.md)
