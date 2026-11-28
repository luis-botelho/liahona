---
title: Changelog
description: Documento de product do projeto LIA.
area: product
tags: [product, 12-changelog]
used-by: [analysis, development, review]
priority: medium
last-reviewed: 2026-11-28
---

# 📜 Changelog

> **Projeto:** LIA — Local Intelligence for Assistance
>
> Todas as alterações relevantes deste projeto serão documentadas neste arquivo.
>
> Este projeto segue os princípios do **Keep a Changelog** e, futuramente, poderá adotar **Semantic Versioning (SemVer)**.

---

# Filosofia

O Changelog representa a memória evolutiva do LIA.

Mais do que registrar funcionalidades, ele registra a história do projeto.

Cada versão conta um capítulo da construção da plataforma.

---

# Versionamento

Enquanto o projeto estiver em desenvolvimento inicial, utilizaremos versões de pré-lançamento.

Exemplo:

```text
0.1.0

0.2.0

0.3.0

...

1.0.0
```

A versão **1.0.0** representará o primeiro lançamento oficial do produto para uso público.

---

# Estrutura

Cada versão deverá conter:

- Added
- Changed
- Fixed
- Removed
- Deprecated
- Security

Sempre que aplicável.

---

# [Unreleased] - 2026-11-28

### Added

- Busca paginada de oportunidades e profissionais (`GET /search/opportunities`, `GET /search/workers`) e página `/search` com filtros de palavra-chave, tipo, categoria, localização e ordenação.
- Edição, encerramento/reabertura e remoção de oportunidades pelo autor; trabalhadores podem publicar serviços.
- Avaliações 1–5 estrelas vinculadas a conexões aprovadas, média/histórico públicos e perfil público `/users/:id`.
- Central de notificações com caixa de entrada paginada, contador de não lidas e preferências de entrega.
- Painel administrativo com papel `ADMIN` restrito a governança: usuários, publicações e configurações (ADR-020).
- Indicadores administrativos (`GET /admin/metrics`) com crescimento mensal, funil de candidaturas e avaliações; `/health` passa a expor uptime/versão e logs correlacionados por `requestId`.
- Foto de perfil por URL validada (`PUT /account/avatar`) e perfil público com avatar, habilidades, bio e avaliações, respeitando o consentimento de WhatsApp.
- `GET /auth/me` e `POST /auth/logout` com revogação server-side por `jti`.
- Recuperação de senha (`POST /auth/forgot-password`, `POST /auth/reset-password`) com token opaco e `tokenVersion`.
- Validação de sessão no bootstrap do frontend e telas de esqueci/nova senha.
- Testes automatizados no frontend (Vitest) e Quality Gate da US-002.
- ADR-019 substituindo a ADR-017 e documentando a estratégia vigente.

### Changed

- Status de todas as epics, backlog, roadmap e README sincronizados com as entregas do MVP.

### Fixed

- Tokens expirados não liberam rotas protegidas.
- Interceptor 401 não descarta `returnTo` nem quebra a mensagem de erro do login.
- Sessões corrompidas no `localStorage` não derrubam o app.
- Cadastro normaliza e-mail e usa Argon2id explicitamente.

### Security

- `JWT_SECRET` obrigatório (mínimo 32 caracteres) e `iss`/`aud` validados.
- Verificação de senha com tempo constante para e-mails inexistentes.
- Troca de senha invalida todas as sessões anteriores.
- Transições de candidatura passam a respeitar o pipeline (APPLIED → REVIEWING → INTERVIEW → APPROVED/REJECTED).

### Handoff, segurança e acessibilidade (28/11)

- **Added:** `AGENTS.md` (raiz/backend/frontend), `.opencode/` com agentes, comandos e skills; `docs/STATUS.md`, `docs/13-runbook.md`, `docs/15-development-guide.md`, `docs/ai/` e `scripts/build-knowledge-index.mjs` com modo `--check`.
- **Added:** bootstrap operacional do primeiro ADMIN (`npm run db:bootstrap-admin`, ADR-021), seed demo com ADMIN e CI com Postgres efêmero.
- **Added:** rate limiting global e em rotas de auth, headers de segurança, error handler sem vazamento de erros, limpeza de tokens expirados e logs de auditoria ADMIN.
- **Added:** ADR-022 (`develop` como integração), ADR-023 (índice RAG) e ADR-024 (endurecimento da API); templates do GitHub preenchidos.
- **Changed:** Fastify, `@fastify/jwt`, Prisma e `@fastify/rate-limit` atualizados; `fastify-plugin` declarado; CORS fail-fast em produção; `whatsappOptIn` do recrutador passa a proteger o contato público.
- **Fixed:** token de recuperação não é mais logado, `devToken` exige flag explícita, consumo do token é atômico e pedidos anteriores são invalidados; exportação LGPD não expõe e-mail de terceiros; seed bloqueado fora de `NODE_ENV=development`.
- **Fixed:** documentação legada sincronizada (`knowledge-gaps`, `api/auth`, `repository-manifest`, rotas, testes, estratégia de branches, contratos de API); README do frontend substituído.
- **Fixed (UX/a11y):** `lang`/título pt-BR, CSS global em `@layer base`, skip links e foco após navegação, `<h1>` por página, erros inline com `aria-invalid`/`role="alert"`, modal com Escape e foco, confirmação antes de exclusões, URLs externas validadas, rota 404 e estados de carregamento/erro/vazio anunciados.
- **Fixed (review pós-merge #61):** rate limit de auth passa a rodar em `preValidation`, separando o limite por IP + hash do e-mail (com teste de ciclo do Fastify); logs de auditoria nas ações ADMIN em oportunidades; WhatsApp público exige consentimento explícito (`=== true`); `knowledge-gaps` sincronizado com o CI verde.
- **Security:** placeholders de `JWT_SECRET` rejeitados no startup; `JWT_EXPIRES_IN` restrito; número de WhatsApp mascarado em logs; CI falha em advisories `critical` no backend e `high` no frontend.
- **Changed:** dependências do frontend atualizadas (Vitest 5, Zod 4.6.7 com override, Vite 8.4, React Router 7.18.7); nenhum advisory `high`/`critical` restante no frontend.
- **Changed:** Vitest 5 no backend (0 advisories `critical`) e `vitest.config.ts` restringindo testes a `src/**/*.test.ts`; restam 3 advisories `high` aceitos na cadeia Prisma 7.
- **Added:** `docs/frontend-brief.md` com a essência do produto, personas, rotas, direção visual, regras de acessibilidade/consentimento, restrições técnicas e prompt resumido para redesenhar o frontend.

### Reformulação do front e stack local (28/11) — PR #65

- **Added:** handoff para outras IAs em `docs/STATUS.md` e
  `docs/frontDoFront/README.md`, separando o que já foi aplicado dos ajustes
  visuais pendentes e das funcionalidades que exigem contrato/decisão.
- **Added:** `npm run dev:local` no backend — PGlite com protocolo Postgres, migrações, seed e API locais sem Docker (ADR-025); `PORT` configurável.
- **Added:** tokens do design system “Praça Digital” (areia, azul-petróleo, terracota, verde-lagoa; Instrument Serif/Sans e Spline Sans Mono), mobile-first real, menu responsivo, rodapé, página 403 e `EmptyState`.
- **Added:** material completo em `docs/frontDoFront/`: `CONTEXTO_IA_LIAHONA.txt`, `pi.txt` e 27 mockups HTML, com README que separa referência visual de contrato implementado.
- **Changed:** feed inicial com herói, busca simples e atalhos para empregos/serviços; cópia pt-BR uniformizada (“Emprego”, “Criar conta”, “Candidatura enviada”, “Habilidades”).
- **Changed:** botões, campos e cards com raios de 12/16 px, áreas de toque de 44 px e estados de erro/vazio padronizados.
- **Changed:** riscos de LGPD, menores, moderação, `localStorage` vs cookie HttpOnly e Tailwind vs Sass registrados como `[ALERTA]`/`[BLOQUEIO]`; cursos, certificados e “Minha loja” permanecem fora desta entrega por falta de contrato.
- **Security:** auditoria de segredos no histórico completo sem achados de alta confiança; `.gitignore` endurecido; `JWT_SECRET` do CI gerado em tempo de execução; nenhum segredo local versionado.

### Paridade visual com o site novo (28/11) — PR #66

- **Added:** fonte visual autoritativa versionada em `docs/frontDoFront/o site novo/` e CSS portado para `frontend/src/styles/site.css`, com Arial/Georgia, azul-petróleo, terracota e verde do protótipo; `lucide-react` passa a compor os ícones.
- **Changed:** shells públicas, workspace e auth reconstruídas com `.topbar`, `.lia-workspace`, `.lia-sidebar`, `.mobile-bottom-nav` e `.auth-page`; botões, campos, badges e estados de carregamento/erro/vazio alinhados ao site novo.
- **Changed:** mural, busca, detalhe de oportunidade, candidaturas, dashboards, notificações, perfil, interessados, avaliações, admin, aprendizado e páginas 403/404 convertidos para as classes e a copy do protótipo, preservando dados reais e pt-BR.
- **Added:** aliases de rota sem contrato novo (`/recruiter`, `/recruiter/profile`, `/privacy`) redirecionando para equivalentes reais; rotas administrativas e de recuperação de senha permanecem intactas.
- **Fixed:** títulos pedidos no perfil (“Meu perfil profissional”, “Informações básicas”, “Habilidades e interesses”, “WhatsApp e privacidade”) e ação “Criar conta grátis” no login.
- **Security:** nenhum dado, contador, fluxo simulado ou texto “demonstrativo” do protótipo foi copiado para o frontend real; consentimento de WhatsApp, LGPD, papéis, guards, query keys e mutations permanecem inalterados.
- **Documentação:** `docs/STATUS.md`, `docs/08-design-system.md`, `docs/frontend-brief.md` e `docs/frontDoFront/README.md` passam a apontar o CSS do site novo como identidade vigente e registram as travas `[BLOQUEIO]`/`[ALERTA]` existentes.
- **Validação:** `npm run lint` (0 erros; 3 avisos preexistentes de `watch()` no React Hook Form), `npm test` (17/17) e `npm run build` OK no frontend.

 ### Formato mobile e telas adicionais (28/11) — branch `feature/mobile-flow`

 - **Added:** navegação inferior também nas páginas públicas (Início, Buscar, Privacidade e Entrar/Para você/Perfil conforme a sessão), com `safe-area` e alvos de 48 px.
 - **Added:** prévia de oportunidade em bottom sheet no mural mobile, carregada por `GET /opportunities/:id`, com loading/erro, foco inicial, `Escape`, link para o detalhe e apenas leitura de dados reais.
 - **Changed:** `/privacy` deixa de ser alias e vira página pública sobre dados e consentimento; com sessão, reaproveita o painel LGPD real de exportação/exclusão.
 - **Changed:** `/recruiter` e `/recruiter/profile` viram rotas protegidas para `RECRUITER`, usando dashboard e perfil existentes; nenhuma empresa separada ou contrato novo foi criado.
 - **Changed:** `site.css` adiciona `100dvh`, `safe-area` em topbar/sidebar/navegação inferior, toques de 44 px, filtros roláveis e ajustes em 480/320 px; `index.html` recebe `viewport-fit=cover` e `theme-color`.
 - **Fixed:** busca de profissionais não quebra mais quando o nome volta vazio da API.
 - **Security:** nada de PWA, service worker, app nativo, “Minha loja”, moderação, auditoria ou chat foi introduzido; nenhum dado ou contador simulado foi copiado do protótipo.
 - **Validação:** `npm run lint` (0 erros; 3 avisos preexistentes), `npm test` (19/19) e `npm run build` OK no frontend.

### SEO, privacidade e refinamento mobile (28/11) — PR #69

- **Added:** `usePageMeta`/`lib/seo.ts` com título, descrição, canonical, `robots`, Open Graph e Twitter Cards por rota; metadados genéricos no `index.html` e `robots.txt` em `frontend/public/`.
- **Added:** `useHashFocus` para foco/rolagem de âncoras, regra pura `canDeleteOwnAccount` no backend e testes de SEO, erro de API e exclusão de ADMIN.
- **Changed:** cards do mural mantêm `<a href>` no mobile (prévia abre com `preventDefault` apenas para clique simples); paginação da busca usa `<Link>`; mural exibe todas as oportunidades retornadas, sem limite fixo de 5.
- **Changed:** `/privacy` descreve a visibilidade real do perfil e leva ao painel LGPD na própria página; painel mostra consentimentos de worker/recrutador e só consulta o perfil do papel atual.
- **Changed:** `returnTo` não preserva parâmetros de busca; cadastro mascara erro 409 para não confirmar e-mail de terceiro; download de JSON/currículo revoga a URL temporária com atraso (Safari mobile).
- **Fixed:** `<h1>` no certificado emitido, avatar sem `aria-hidden` no perfil público, metadados `noindex` em rotas privadas/403/404, alvos de toque ≥44 px e piso de 11–12 px nos textos de apoio do mobile (micro-rótulos decorativos não foram forçados).
- **Security:** `POST /account/delete` rejeita `ADMIN` e a UI oculta a ação; documentação de exportação deixa de afirmar que não há dados de terceiros (há identificadores opacos e comentários, nunca e-mail/senha). ADR-019, papéis e contratos da API permanecem intactos.
- **Validação:** frontend `npm run lint` (0 erros; 3 avisos preexistentes), `npm test` (24/24) e `npm run build` OK; backend `npm run lint`, `npm test` (77/77) e build OK; `git diff --check` e índice RAG com `--check` OK. QA headless em 375×812 cobriu 19 rotas e os fluxos de prévia/ância, sem overflow, títulos/canonical ausentes ou erros de console inesperados.
- **Não feito:** `og:image`, JSON-LD de vaga/curso, `sitemap.xml`, prerender/SSR e PWA — dependem de origem/licença, host de deploy ou ADR própria.

### Configuração local da API (28/11)

- **Fixed:** frontend e backend passam a usar `http://localhost:3344` por padrão no desenvolvimento; a porta `3333` estava ocupada por outro projeto nesta máquina, fazendo `/auth/me` falhar, a sessão ser limpa e as telas autenticadas parecerem vazias/quebradas no `localhost:5173`.
- **Added:** `frontend/.env.development` versionado (com exceção no `.gitignore`) e fallback atualizado em `src/services/api.ts`; `.env.local` continua disponível para sobrescrever a origem sem versionar segredos.
- **Changed:** README, runbook, guias, ADR-025, CI e documentação de arquitetura/API atualizados para a nova porta padrão; `PORT`/`VITE_API_URL` seguem configuráveis se `3344` estiver ocupada.
- **Security:** nenhum token, segredo ou valor de `.env.local` foi versionado; contratos de API, papéis, ADR-019 e auth permanecem intactos.

### Dinâmica híbrida de busca e publicação (28/11) — PR #71

- **Added:** `docs/24-mvp-marketplace-spec.md` com posicionamento “LIA + classificados”, mapas das jornadas de candidato, empresa, prestador e visitante, fluxograma, arquitetura de informação, regras de negócio, 22 wireframes textuais, microcopy pt-BR, modelo de dados, roadmap e riscos.
- **Changed:** `docs/README.md`, `docs/STATUS.md`, `docs/frontDoFront/README.md` e o índice RAG passam a apontar a especificação como guia vigente; o material original de frontDoFront continua como referência visual, não contrato.
- **Changed:** `WORKER` passa a ter atalho explícito “Publicar serviço” no dashboard, no menu lateral, no topo do workspace e na navegação inferior das páginas públicas quando autenticado; `RECRUITER` mantém atalhos equivalentes e `ADMIN` continua sem publicação.
- **Fixed:** a ação de publicar permanece a real (`POST /opportunities`) e o formulário continua escolhendo `SERVICE` por padrão para `WORKER`; nenhum contrato, papel, enum ou campo novo foi criado.
- **Security:** itens do guia sem contrato ou decisão — empresas separadas, mensagens, demandas/propostas, salvar/alertas, moderação, blog, salário, status novos, múltiplos papéis e PWA — foram registrados como `[BLOQUEIO]`/`[FASE 2]`, sem fachada. ADR-019 e a migração Tailwind→Sass não foram alterados.
- **Validação:** frontend `npm run lint` (0 erros; 3 avisos preexistentes), `npm test` (24/24) e `npm run build` OK; QA headless em 375×812 e 320×700 com overflow/títulos/canonical/alvos/console OK (exceto o piso de 11–12 px já registrado); `git diff --check` e índice RAG atualizados.

### Handoff operacional para a próxima IA (28/11) — PR #72

- **Added:** `docs/25-ia-handoff.md` com commit exato do `develop`, estado dos servidores locais, comandos de retomada, leitura obrigatória, decisões vigentes, escopo bloqueado, checklist de execução, validação já feita e próximos passos.
- **Changed:** `docs/STATUS.md` e `docs/README.md` passam a apontar o handoff operacional; índice RAG atualizado.
- **Security:** o handoff reforça que não se deve reabrir auth, ADR-019, migração Tailwind→Sass, PWA ou funcionalidades sem contrato sem decisão explícita; auditoria de segredos continua sem imprimir valores e sem reescrita de histórico.

---

# [0.1.2] - 2026-07-11

### Added

- ADR-014 — Frontend Stack.
- ADR-015 — Design System Foundation.
- ADR-016 — Estratégia de Data Fetching.

### Changed

- Definida stack oficial do frontend.
- Arquitetura atualizada.
- Documento de Wireframes atualizado.
- Documento de Segurança atualizado.

---

# [0.1.1] - 2026-07-11

### Added

- ADR-012 — Fastify como framework HTTP oficial.
- ADR-013 — Estratégia de hash utilizando Argon2id.

### Changed

- Tech Stack atualizado para utilização do Fastify.
- Documento de Arquitetura atualizado.
- Documento de Segurança atualizado.

---

# [0.1.0] - 2026-07-03

## 🎉 Fundação do Projeto

### Added

- Documento de Vision
- Documento de Branding
- Roadmap inicial
- Backlog Master
- Arquitetura da plataforma
- Tech Stack oficial
- Business Model
- Design System
- Diretrizes de Banco de Dados
- Padrões da API
- Guia de Contribuição
- Registro de Decisões (ADR)
- User Flows
- Guia de Wireframes
- Personas iniciais
- KPIs do produto
- Estratégia de Segurança
- Estratégia de Deploy
- Estratégia de Testes
- Glossário oficial

### Changed

- Definição da estrutura completa de documentação.
- Organização dos diretórios do repositório.
- Padronização das convenções do projeto.

### Security

- Definição da estratégia inicial de autenticação.
- Princípios de proteção de dados.
- Adoção de Security by Design.

---

# Próximas Versões

## 0.2.0

Sprint 0

- Revisão da documentação
- README principal
- ADRs iniciais
- Templates do GitHub
- Planejamento do MVP
- Refinamento das Epics
- User Stories
- Definition of Done
- Definition of Ready

---

## 0.3.0

Primeira Sprint de Desenvolvimento

- Estrutura inicial do Backend
- Estrutura inicial do Frontend
- Banco de dados
- Autenticação
- Primeiras funcionalidades

---

# Filosofia

Não celebramos apenas grandes lançamentos.

Celebramos cada passo consistente na construção do produto.

Pequenas entregas constantes criam grandes projetos.

---

## Documentos Relacionados

- 03-roadmap.md
- 04-backlog.md
- 13-decisions.md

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
