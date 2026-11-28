---
title: LIA — Handoff operacional para a próxima IA
description: Estado exato em 28/11/2026, comandos para retomar, decisões vigentes e próximos passos executáveis
area: workflow
tags: [handoff, status, operations, ai, development]
used-by: [development, analysis, review, debug]
priority: critical
last-reviewed: 2026-11-28
---

# LIA — Handoff operacional para a próxima IA

> Arquivo de retomada rápida. Atualizado em **28/11/2026** após o merge do
> PR **#71**. Em caso de conflito, valem `AGENTS.md`, `docs/STATUS.md`, o código
> em `develop` e `docs/10-api.md`. Este arquivo não cria contrato.

## 1. Estado exato do repositório

| Item | Valor |
|---|---|
| Branch de integração | `develop` |
| Commit de referência ao fechar o terminal | `2e8bd79` — `docs(product): especifica dinâmica híbrida e destaca publicação (#71)` |
| Commit anterior | `49ebc14` — `fix(dev): alinha API local na porta 3344 e evita telas vazias (#70)` |
| Como obter o commit exato na retomada | rode `git rev-parse HEAD` depois de atualizar `develop`; não confie em hash copiado, inclusive neste arquivo |
| Árvore de trabalho | limpa antes de fechar o terminal |
| `main` | defasada; **nunca** trabalhar diretamente nela sem pedido explícito |
| Último PR funcional | #71 — https://github.com/luis-botelho/liahona/pull/71 |
| PRs integrados recentes | #65 visual, #66 paridade com `o site novo/`, #67 docs, #68 mobile, #69 SEO/privacidade, #70 porta da API, #71 especificação e atalhos de publicação, #72 handoff operacional |
| Conferência final | `git log -3 --oneline` e `git status --short` na retomada |

Sequência correta de entrega: branch semântica criada de `develop` atualizado →
commits convencionais → PR contra `develop` → CI verde → squash merge com
`(#N)` no título → `develop` local atualizado → STATUS, changelog e RAG no mesmo
PR.

## 2. Estado do ambiente local antes de fechar o terminal

Estavam respondendo:

```text
http://localhost:5173      frontend 200
http://localhost:3344/health API     200
```

**Não confie nisso depois da retomada.** Processos em background podem ter sido
cancelados quando a sessão/shell reiniciou ou o terminal foi fechado. Isso já
aconteceu uma vez e não foi travamento do PC: foi o harness cancelando os dois
servidores de dev.

Para subir novamente, em dois terminais:

```bash
# terminal 1 — API com PGlite local
cd ~/Documents/GitHub/liahona/backend
npm run dev:local

# terminal 2 — frontend
cd ~/Documents/GitHub/liahona/frontend
npm run dev
```

Se `3344` estiver ocupada por outro projeto:

```bash
cd ~/Documents/GitHub/liahona/backend
PORT=3345 npm run dev:local

cd ~/Documents/GitHub/liahona/frontend
VITE_API_URL=http://localhost:3345 npm run dev
```

O padrão versionado já aponta para `:3344`
(`frontend/.env.development` e fallback em `frontend/src/services/api.ts`).
Não versionar `.env.local`, token, senha nem segredo.

Smoke mínimo:

```bash
curl -sS -o /dev/null -w 'frontend=%{http_code}\n' http://localhost:5173/
curl -sS -o /dev/null -w 'api=%{http_code}\n' http://localhost:3344/health
```

## 3. Leitura obrigatória da próxima IA

Nesta ordem:

1. `/home/luis/Documents/GitHub/liahona/AGENTS.md`
2. `docs/STATUS.md`
3. `docs/25-ia-handoff.md` (este arquivo)
4. `docs/24-mvp-marketplace-spec.md`
5. `docs/frontDoFront/README.md`
6. `docs/frontDoFront/CONTEXTO_IA_LIAHONA.txt`
7. `docs/10-api.md`
8. `backend/prisma/schema.prisma` quando a tarefa tocar dados

Identidade visual vigente: `docs/frontDoFront/o site novo/` e o CSS portado em
`frontend/src/styles/site.css`, importado depois de `index.css`. Os 27 HTMLs
antigos são referência secundária. **Contrato é código + API documentada**;
mockup não cria funcionalidade.

## 4. O que já está pronto e não deve ser refeito

### Produto e API

- Busca pública em `/` e `/search`; detalhe público em `/opportunities/:id`.
- Cadastro/login/recuperação, sessão com `jti`/`tokenVersion`/`/auth/me` e logout
  com revogação.
- Perfis `WORKER` e `RECRUITER`; recomendações; candidatura única por
  oportunidade; acompanhamento e retirada.
- Publicação de `Opportunity` do tipo `JOB` (`RECRUITER`) ou `SERVICE`
  (`WORKER`/`RECRUITER`), com edição, encerramento e reabertura pelo autor.
- Lista de interessados do próprio autor e transições reais de status.
- Avaliações 1–5 após conexão aprovada; perfil público com consentimento.
- Notificações internas e preferências de e-mail/WhatsApp.
- Cursos, matrículas, progresso e certificados verificáveis.
- LGPD básica real: `GET /account/data`, `POST /account/delete`, avatar por URL,
  painel `/privacy`. `ADMIN` não pode se autoexcluir.
- Governança `ADMIN`, métricas, health e logs com `requestId`.

### Frontend/visual

- Shell pública e workspace com navegação inferior mobile, `safe-area`, `dvh`,
  bottom sheet de prévia no mural e alvos de toque de 44 px.
- Metadata por rota com `usePageMeta`/`lib/seo.ts`; `robots.txt`; links
  rastreáveis no mural/busca; sem `og:image` inventado e sem JSON-LD de vaga ou
  curso.
- `useHashFocus` com `MutationObserver`; `id="privacy-lgpd"` na `<section>` do
  `PrivacyPanel`.
- Cadastro com 409 genérico para e-mail existente; `returnTo` não preserva
  parâmetros de busca.
- Atajos de publicação adicionados no PR #71:
  - `WORKER`: “Publicar serviço” no dashboard, menu lateral, topo do workspace e
    navegação inferior pública quando autenticado;
  - `RECRUITER`: equivalentes para “Publicar oportunidade”;
  - `ADMIN`: sem publicação.
- Nenhum dado demo, contador fixo, texto “demonstrativo” ou ação simulada do
  protótipo foi copiado para o frontend real.

## 5. Decisões que continuam vigentes

| Decisão | Estado |
|---|---|
| `develop` é integração; `main` é release-only defasada | vigente |
| Uma entrega = branch semântica + commits convencionais + PR contra `develop` + squash `(#N)` | vigente |
| PGlite local; produção segue PostgreSQL | ADR-025 |
| API local padrão na porta `3344` | vigente |
| JWT Bearer em `localStorage` com revogação | ADR-019, **não mexer** sem ADR nova |
| Papéis atuais `WORKER`/`RECRUITER`/`ADMIN` | vigente |
| Modelo de capacidades com múltiplos papéis no mesmo cadastro | ADR-018, **proposta, não implementada** |
| `ADMIN` transitório de governança; nunca aceito no cadastro, nunca autoexcluído | ADR-020 |
| WhatsApp exige `whatsappOptIn`; perfil público exige também `discoverableByRecruiters` | vigente |
| SEO no cliente por rota; sem prerender/SSR ainda | decisão vigente |
| Sem `og:image` sem origem/licença confirmada; sem `JobPosting`/salário/`validThrough` inventados | vigente |
| Tailwind 4 + shadcn/ui permanece; migrar para Sass/CSS puro exige apresentar custo | `[ALERTA]` |
| PWA/service worker/app nativo/push exigem ADR própria | fora de escopo |
| Nova migração Prisma sempre em arquivo novo; nunca editar migração aplicada | obrigatório |

## 6. O que está bloqueado ou fora de escopo

Não implementar “de fachada” sem decisão/contrato/ADR:

- “Minha loja”.
- Empresas separadas, CNPJ, verificação de vínculo e selo de empresa verificada.
- Denúncia e moderação com fila, protocolo, responsável, histórico e contestação.
- Auditoria consultável.
- Autorização, expiração e verificação de vagas externas.
- Chat/mensagens/conversas.
- Demandas de serviço, propostas, contratos, aceite/recusa, anexos e pagamento.
- Salvar vaga, alertas persistentes, compartilhar e ocultar empresa.
- Filtros de salário, senioridade, modelo de trabalho, acessibilidade e data.
- Status `DRAFT`/`PAUSED`/`EXPIRED`/`IN_REVIEW`/`REMOVED` e
  `PENDING`/`ACCEPTED`; os enums atuais são `ACTIVE`/`CLOSED` e
  `APPLIED`/`REVIEWING`/`INTERVIEW`/`APPROVED`/`REJECTED`/`WITHDRAWN`.
- Notificação “Certificado disponível” (fora do `NotificationType`).
- Blog/artigos/newsletter/schema markup de `Article` e módulos editoriais.
- Host canônico, `sitemap.xml` dinâmico e fallback HTTP de SPA: dependem de deploy.
- Prerender/SSR para previews sociais por rota: depende de ADR de deploy.
- Conformidade jurídica formal da LGPD, canal do titular, retenção, fornecedores
  e menores/ECA Digital: `[BLOQUEIO]`.
- Jovem aprendiz e produto voltado a menores sem análise de acesso provável.
- Publicar vagas copiadas de grupos sem autorização registrada.

Ao encontrar risco, avisar **antes** do código com `[BLOQUEIO]` ou `[ALERTA]`:
o que pode dar errado, quem é prejudicado, alternativa segura e o que falta
decidir. Nunca dizer “100% seguro” ou “em conformidade com a LGPD”.

## 7. Como executar a próxima tarefa

1. Atualizar a base:

   ```bash
   cd ~/Documents/GitHub/liahona
   git checkout develop
   git pull --ff-only
   git status --short
   ```

2. Criar branch semântica:

   ```bash
   git checkout -b feature/nome-curto   # ou fix/, docs/, test/, refactor/, security/
   ```

3. Antes de mexer no código, responder por escrito:
   - cria, expõe, compartilha ou apaga dado pessoal?
   - mexe em permissão ou papel?
   - publica conteúdo de terceiro?
   - pode atingir menor?
   - envolve dinheiro?
   - há contrato no backend ou é só desejo do protótipo?

4. Implementar no padrão da feature: `types → services → hooks → components →
   pages`; registrar rota em `src/app/router.tsx` e links em
   `src/components/layout/` quando fizer sentido.
5. Manter estados de carregamento, erro com retry, vazio e sucesso; pt-BR;
   `label`, `aria-label`, `aria-live`, foco visível e confirmação em destrutivas.
6. Validar:

   ```bash
   # backend, se houver mudança de código ou schema
   cd backend
   npx prisma generate                 # somente se o schema mudou
   npm run lint && npm test && npm run build

   # frontend
   cd ../frontend
   npm run lint && npm test && npm run build

   # documentação/RAG
   cd ..
   node scripts/build-knowledge-index.mjs
   node scripts/build-knowledge-index.mjs --check
   git diff --check
   ```

7. Atualizar no mesmo PR: `docs/10-api.md` se contrato mudou,
   `docs/12-changelog.md`, `docs/STATUS.md`, epic afetada e índice RAG.
8. Abrir PR contra `develop`; esperar os cinco jobs do CI; fazer squash merge com
   título convencional e `(#N)`; atualizar `develop` local.
9. Auditoria de segredos: reportar apenas tipo/caminho/linha/commit, nunca o
   valor. Não reescrever histórico.

## 8. Validação já executada neste estado

- Backend: lint, **77/77** testes e build OK.
- Frontend: lint com **0 erros** e 3 avisos preexistentes de React Hook Form em
  `watch()`; **24/24** testes; build OK (aviso de bundle >500 kB, sem erro).
- CI do PR #71: Backend, Frontend, Docs/RAG, Dependências e Integração Postgres
  verdes.
- QA headless em **375×812** e **320×700**: `overflow: 0`, títulos e canonical
  presentes, alvos ≥44 px, sem erros de console inesperados; `smallText: 28` são
  micro-rótulos decorativos do CSS de referência.
- Fluxos conferidos por DOM/texto: prévia do mural via `GET /opportunities/:id`,
  foco na âncora LGPD e dados reais vindos da API `:3344`.
- **Limitação honesta:** a IA não conseguiu inspecionar imagem diretamente.
  DOM/console/métricas **não** provam prontidão visual. Se houver relato de tela
  feia ou quebrada, pedir captura ou conferir pessoalmente no navegador.

## 9. Se o usuário disser “está quebrado” de novo

1. Rodar o smoke de `:5173` e `:3344`.
2. Se `:3344` cair ou outro projeto ocupar a porta, seguir a seção 2.
3. Confirmar que `frontend/.env.development` e o fallback em `api.ts` apontam
   para `:3344`; nunca confiar em `:3333`.
4. Recapturar em 375×812 e comparar com `docs/frontDoFront/o site novo/`.
5. Só abrir PR se houver defeito concreto novo. Não reabrir auth, ADR-019,
   Tailwind→Sass, PWA ou escopo bloqueado sem decisão explícita.

## 10. Próximos passos sugeridos, em ordem

1. **Nada de código novo antes do usuário confirmar o visual** nas rotas
   públicas, dashboard `WORKER`, dashboard `RECRUITER` e `/privacy` em 375 px.
2. Se ele aprovar, priorizar contratos que destravam valor real:
   1. demandas/propostas de serviço com statuses, anexos privados e regras de
      conclusão;
   2. salvar vaga e alertas com opt-in explícito;
   3. expiração/revisão de publicações e moderação com responsável;
   4. só depois: blog editorial, chat e PWA/app nativo.
3. Decisões pendentes do dono: host canônico, canal do titular, análise ECA
   Digital, responsável pela moderação, base legal de newsletter e se o MVP é
   explicitamente 18+.
4. Dívida técnica conhecida: code-splitting do bundle, provedor real de e-mail,
   registro auditável de consentimento e workflow de deploy com health check.

## 11. Frase de status para responder ao usuário

> Está salvo em `docs/25-ia-handoff.md`. O `develop` estava limpo em `2e8bd79`
> (#71) quando o terminal foi fechado; rode `git rev-parse HEAD` na retomada para
> pegar o commit exato após o PR #72. CI verde e servidores locais estavam em
> `:5173`/`:3344`. A próxima IA deve começar pela seção 3 e não reabrir contratos
> bloqueados sem decisão.

---

## Related Documents

- [Status](../STATUS.md)
- [Especificação do MVP híbrido](24-mvp-marketplace-spec.md)
- [API](../10-api.md)
- [Regras para agentes](../AGENTS.md)
- [Segurança](../18-security.md)
- [Riscos do material original](frontDoFront/CONTEXTO_IA_LIAHONA.txt)
