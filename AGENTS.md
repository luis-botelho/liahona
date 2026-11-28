# LIA — instruções para agentes de código

Este arquivo é a fonte de verdade operacional do repositório. Leia-o **antes** de
alterar qualquer coisa. Documentos de produto ficam em `docs/`; decisões em
`docs/decisions/`; estado atual em `docs/STATUS.md`.

## Regras de ouro

1. **`develop` é a branch de integração.** `main` está defasada: nunca trabalhe
   diretamente nela nem faça merge nela sem pedido explícito.
2. **Uma entrega = uma branch semântica** (`feature/`, `fix/`, `docs/`,
   `security/`, `refactor/`, `test/`) criada a partir de `develop` atualizada.
3. **Commits convencionais**: `tipo(escopo): descrição imperativa no presente`.
   Tipos: `feat`, `fix`, `docs`, `test`, `refactor`, `security`, `chore`.
4. **Valide antes de abrir PR** (ver checklist abaixo). Abra PR sempre contra
   `develop` e use squash merge com título convencional contendo `(#PR)`.
5. **Documentação acompanha código**: API em `docs/10-api.md`, changelog em
   `docs/12-changelog.md`, status das epics em `docs/epics/`, decisões em
   `docs/decisions/` e estado geral em `docs/STATUS.md`.
6. Não invente funcionalidades "de futuro": ADR-018 (modelo de capacidades) está
   proposta, **não implementada**. O modelo atual é baseado em papéis.
7. Nunca comite segredos, tokens, `.env` ou credenciais de GitHub. Use variáveis
   de ambiente e `{env:...}` em configurações.

## Mapa do repositório

```text
backend/
  src/domain/            entidades e contratos de repositório (sem framework)
  src/application/       casos de uso e DTOs
  src/infrastructure/    Prisma, adaptadores, plugins HTTP
  src/presentation/      Fastify: server, rotas, controllers, helpers
  src/shared/            regras puras + testes unitários (preferir lógica aqui)
  prisma/                schema, migrações, seed e bootstrap de ADMIN
frontend/
  src/app/               router e providers
  src/contexts/          autenticação (sessão, refreshUser)
  src/features/          uma pasta por domínio: pages/components/hooks/services/types
  src/components/        layout e design system
docs/                  produto, API, ADRs, epics, changelog, STATUS, ai/
scripts/               geração do índice de conhecimento e do export de docs
.opencode/              agentes, comandos e skills para agentes de IA
```

## Comandos

### Backend (`cd backend`)

```sh
# Sem PostgreSQL/Docker: sobe PGlite, migra, semeia e inicia a API na :3344
# Se a porta estiver ocupada: PORT=3345 npm run dev:local e ajuste VITE_API_URL no front
npm run dev:local

# Com PostgreSQL disponível:
cp .env.example .env               # ajustar DATABASE_URL, JWT_SECRET (>= 32 chars)
npm ci
DATABASE_URL='postgresql://user:password@localhost:5432/lia' npx prisma generate
npx prisma migrate deploy
npm run db:seed                    # apenas desenvolvimento: usuários demo
npm run db:bootstrap-admin         # cria/promove ADMIN (ver docs/13-runbook.md)
npm run lint && npm test && npm run build
npm run dev                        # http://localhost:3344
```

### Frontend (`cd frontend`)

```sh
npm ci
npm run lint && npm test && npm run build
npm run dev                        # http://localhost:5173 (API padrão na :3344)
# Se a API estiver em outra porta: VITE_API_URL=http://localhost:3345 npm run dev
```

### Conhecimento / RAG

```sh
node scripts/build-knowledge-index.mjs          # atualiza docs/ai/*
node scripts/build-knowledge-index.mjs --check  # falha se estiver desatualizado (CI)
```

## Convenções críticas

- **Autenticação**: Bearer JWT no `localStorage` do frontend (ADR-019), com
  `jti`, `tokenVersion`, `iss`/`aud`/`exp`, `/auth/me` e revogação no logout.
  Toda rota protegida usa `requireUser` / `requireAnyUser` de
  `backend/src/presentation/helpers/require-role.ts`.
- **ADMIN**: papel operacional temporário para governança (ADR-020). Cadastro
  público aceita apenas `WORKER`/`RECRUITER`. Nunca permita auto promoção,
  auto exclusão ou remover o último ADMIN.
- **WhatsApp**: envio exige consentimento (`whatsappOptIn`) **e**
  `notifyByWhatsapp`; perfil público mostra o contato apenas com
  `whatsappOptIn` **e** `discoverableByRecruiters`.
- **LGPD**: exportação em `GET /account/data` e exclusão em cascata em
  `POST /account/delete`; novos dados pessoais devem entrar nos dois fluxos.
  Contato de recrutador em oportunidade pública exige `whatsappOptIn`.
- **Segurança (ADR-024)**: nunca logue token/senha; `JWT_SECRET` deve ser
  aleatório (placeholders falham no startup); `FRONTEND_URL` é obrigatório em
  produção; use rate limit em novas rotas sensíveis; erros 500 são genéricos.
- **Fastify**: todo body de rota usa schema com `additionalProperties: false`.
  Respostas de sucesso seguem `{ success: true, data }`; erros, `{ success: false, message }`.
- **Frontend**: uma feature nova segue o padrão `types → services → hooks → components → pages`,
  registra a rota em `src/app/router.tsx` e usa React Query com chaves em array.
  UI sempre em pt-BR, com estados de loading/erro/vazio e mensagens claras.

## Checklist antes de abrir PR

- [ ] `prisma generate` (se o schema mudou) + `npm run lint && npm test && npm run build` no backend.
- [ ] `npm run lint && npm test && npm run build` no frontend.
- [ ] Migração Prisma criada se o schema mudou (nunca editar migração aplicada).
- [ ] API, changelog, status da epic e `docs/STATUS.md` atualizados.
- [ ] `node scripts/build-knowledge-index.mjs` executado se qualquer doc mudou.
- [ ] Nenhum segredo, arquivo temporário ou log commitado.
- [ ] `git status` limpo após o commit; PR aberto contra `develop`.

## Armadilhas conhecidas

- O cliente Prisma é gerado em `backend/src/generated/prisma` (ignore):
  se o build reclamar de tipos, rode `prisma generate` novamente.
- Não há PostgreSQL/Docker no ambiente local de desenvolvimento atual; use
  `npm run dev:local` (PGlite, ADR-025). CI e produção usam PostgreSQL real.
- O repositório é acessado por HTTPS com token: se `git push` pedir usuário,
  use um helper de credential com `x-access-token` ou o GitHub CLI autenticado.
  Nunca grave o token dentro do repositório.
- Ao retomar o redesenho, comece por `docs/STATUS.md` (seção “Handoff para a
  próxima IA”) e `docs/frontDoFront/README.md` (seção “Aderência e pendências”).
  Lá está o que já foi feito, o que é só copy/layout e o que exige contrato
  antes de qualquer implementação. Mockups não são fonte de contrato.

## Documentos relacionados

- `docs/STATUS.md` — estado atual, handoff, próximos passos e limitações.
- `docs/frontDoFront/README.md` — material visual, aderência e pendências.
- `docs/15-development-guide.md` — guia prático de desenvolvimento e entrega.
- `docs/13-runbook.md` — operação, migrações, seed e bootstrap de ADMIN.
- `docs/18-security.md` — checklist de segurança.
- `docs/ai/README.md` — índice de conhecimento para RAG.
