# LIA — Local Intelligence for Assistance

**Uma plataforma de empregabilidade comunitária para conectar pessoas, talentos, serviços e oportunidades locais.**

O LIA nasce para resolver um problema simples e muito comum: em muitas comunidades, quem precisa trabalhar, contratar ou encontrar um prestador confiável depende de indicações soltas, grupos desorganizados e oportunidades que se perdem antes de chegar às pessoas certas.

A primeira validação do produto será feita em **Mambucaba**, com foco em construir confiança local antes de escalar para outras regiões.

---

## O problema

Em comunidades locais, oportunidades existem, mas nem sempre são visíveis.

Trabalhadores deixam de encontrar vagas porque não existe um canal centralizado. Pequenos comerciantes levam tempo para contratar porque dependem de indicações informais. Prestadores de serviço têm dificuldade para construir reputação fora do boca a boca. Moradores, por sua vez, nem sempre sabem em quem confiar.

O resultado é um mercado local fragmentado, onde talento e demanda estão próximos, mas desconectados.

---

## A solução

O LIA propõe uma plataforma digital para aproximar quem oferece trabalho, quem procura oportunidades e quem precisa contratar serviços.

No MVP, o produto será focado em:

- Cadastro e login (com escolha de perfil: trabalhador ou recrutador)
- Perfis profissionais (localização, WhatsApp, habilidades e interesses)
- Publicação de oportunidades
- Recomendações de oportunidades por local e habilidades
- Candidatura/interesse com acionamento do recrutador via WhatsApp
- Lista de interessados para o recrutador
- Notificações por e-mail/WhatsApp (infraestrutura preparada)

A proposta é começar pequeno, validar o uso real e evoluir com base nas necessidades da comunidade.

---

## Visão do produto

O LIA não pretende competir por volume com grandes plataformas nacionais de recrutamento.

O foco é local: fortalecer relações de confiança, dar visibilidade a talentos próximos e criar um ponto central para oportunidades da comunidade.

Mais do que gerar cadastros, o objetivo é gerar conexões úteis:

- pessoas encontrando trabalho;
- comerciantes contratando com mais rapidez;
- prestadores construindo reputação;
- moradores encontrando ajuda com mais confiança.

---

## Fundação técnica

O projeto foi estruturado com documentação, arquitetura e decisões técnicas desde a fundação.

Princípios adotados:

- Simplicidade antes de escala
- Separação de responsabilidades
- Regras de negócio centralizadas no Backend
- API REST como contrato entre aplicações
- Evolução gradual da arquitetura
- Documentação e ADRs para decisões relevantes

---

## Stack atual

| Camada | Tecnologia |
|--------|------------|
| Frontend Web | React (Vite) + React Router + TanStack Query |
| Backend | Node.js + Fastify |
| Linguagem | TypeScript |
| Banco de Dados | PostgreSQL |
| ORM | Prisma |
| API | REST |
| Autenticação | JWT |
| Formulários | React Hook Form + Zod |
| Estilo | Tailwind CSS |
| CI | GitHub Actions |
| Versionamento | Git + GitHub |

---

## Como rodar localmente

### Pré-requisitos

- Node.js 22+
- PostgreSQL **ou** `npm run dev:local` (PGlite efêmero, sem Docker)

### Backend

```bash
cd backend
cp .env.example .env   # preencha DATABASE_URL e gere JWT_SECRET com `openssl rand -hex 32`
npm ci
npx prisma generate
npx prisma migrate deploy   # aplicar migrations no banco
npm run db:seed            # opcional, APENAS desenvolvimento (cria contas demo)
npm run dev                # sobe a API em http://localhost:3333
```

Sem PostgreSQL/Docker na máquina, use `npm run dev:local`: ele sobe o banco
PGlite em `.local-db/`, aplica migrações, roda o seed e inicia a API na `:3333`.
O segredo local é gerado automaticamente e nunca é versionado (ADR-025).

Variáveis de ambiente (backend/.env):

- `DATABASE_URL` — conexão com o PostgreSQL
- `JWT_SECRET` — aleatório, ≥32 caracteres; placeholders são rejeitados no startup
- `JWT_EXPIRES_IN` — `15m`, `1h` ou `1d`
- `FRONTEND_URL` — origens permitidas no CORS; obrigatório em produção
- `ENABLE_DEV_RESET_TOKEN` — `true` apenas em testes locais de recuperação de senha
- `WHATSAPP_ENABLED` — `false` deixa as notificações em modo simulado (padrão)

> **Seed DEV ONLY**: `npm run db:seed` cria `demo@liahona.app`,
> `recrutador.demo@liahona.app` e `admin@liahona.app` (senha `demo123`), e só roda
> com `NODE_ENV=development`. Em instalações reais, use
> `npm run db:bootstrap-admin` — veja o [runbook](docs/13-runbook.md) e a ADR-021.

### Frontend

```bash
cd frontend
cp .env.example .env   # aponta VITE_API_URL para o backend
npm install
npm run dev            # sobe o app em http://localhost:5173
```

Variáveis de ambiente (frontend/.env):

- `VITE_API_URL` — endereço da API (padrão de desenvolvimento: `http://localhost:3333`)

---

## Fluxo atual do MVP

**Trabalhador**

```text
Cadastro/Login
→ Completa o perfil (título profissional, cidade, habilidades, interesses, cargos desejados, WhatsApp)
→ Vê oportunidades recomendadas por ele
→ Abre uma oportunidade e registra interesse
→ O recrutador recebe o contato e chama no WhatsApp
```

**Recrutador**

```text
Cadastro/Login
→ Completa o perfil do negócio (organização, WhatsApp, cidade)
→ Publica uma oportunidade
→ Vê suas oportunidades e a lista de interessados
→ Conversa com o candidato no WhatsApp
```

---

## Status atual

**MVP completo.** Fluxo ponta a ponta de trabalhador e recrutador funcionando em
ambiente local. O trabalhador acompanha suas candidaturas e status, baixa o
currículo em PDF (inclusive a versão preparada para uma vaga específica),
aprende em uma mini-plataforma de cursos com progresso e certificados
verificáveis, publica serviços, busca oportunidades e profissionais, recebe
avaliações e notificações e mantém perfil público com foto por URL. O
recrutador conduz o pipeline (em análise, entrevista, aprovado/rejeitado),
conversa no WhatsApp e controla seus dados com exportação e exclusão de conta
(LGPD). Administradores gerenciam usuários, publicações, configurações e
indicadores. CI valida lint, build e testes do backend e do frontend.

Próximas missões: validação de integração com PostgreSQL, integração real do
WhatsApp, criação interna de cursos (educador) e ingestão de oportunidades
externas.

## Arquitetura

A arquitetura do LIA segue uma organização em camadas:

```text
Presentation
Application
Domain
Infrastructure
```

As aplicações Web, Mobile e o Painel Administrativo se comunicam através da mesma API REST. Nenhuma aplicação acessa diretamente o banco de dados.

Essa abordagem mantém as regras de negócio protegidas, reduz acoplamento e permite que o produto cresça de forma gradual.

---

## Estrutura real

```text
backend/     API Fastify + Prisma/PostgreSQL (camadas domain/application/infrastructure/presentation/shared)
frontend/    app web React + Vite + React Query
docs/        produto, API, ADRs, epics, STATUS e base RAG (docs/ai/)
scripts/     gerador determinístico do índice de conhecimento
.opencode/   agentes, comandos e skills para agentes de IA
.github/     CI, templates de issue/PR e CODEOWNERS
```

Mobile (`mobile/`) e painel separado (`web/`) são planos futuros (ADR-004), não
existem no repositório. O painel administrativo é uma feature do `frontend/`.

---

## Documentação

Comece pelo [status atual](docs/STATUS.md). Demais índices:

- [Runbook operacional](docs/13-runbook.md) e [guia de desenvolvimento](docs/15-development-guide.md)
- [API](docs/10-api.md) e [contratos de autenticação](docs/api/auth.md)
- [ADRs](docs/decisions/INDEX.md) — inclui ADR-019 a ADR-024
- [Epics](docs/epics/INDEX.md), [histórias](docs/stories/INDEX.md), [roadmap](docs/03-roadmap.md) e [changelog](docs/12-changelog.md)
- [Segurança](docs/18-security.md), [deploy](docs/19-deployment.md) e [testes](docs/20-testing.md)
- [Worker agents](docs/agents/INDEX.md), [mapa de contexto](docs/context-map.yaml) e [manifest](docs/repository-manifest.yaml)
- [Base de conhecimento RAG](docs/ai/README.md) — índice gerado por `scripts/build-knowledge-index.mjs`

`docs/knowledge/knowledge-gaps.md` registra as dívidas restantes; documentos
antigos que contradizem o STATUS devem ser corrigidos na mesma PR.

---

## Roadmap resumido

| Fase | Objetivo |
|------|----------|
| Foundation | Base documental, arquitetural e visual |
| MVP | Validar o conceito em Mambucaba |
| Beta | Melhorar experiência com base no uso real |
| RH Central | Evoluir recrutamento e banco de talentos |
| Expansão Regional | Levar o modelo para novas comunidades |
| Plataforma Completa | Consolidar o ecossistema de empregabilidade |

---

## Contribuição

Contribuições externas serão abertas futuramente.

Por enquanto, o foco é consolidar o núcleo funcional do produto e preservar a coerência entre visão, arquitetura, backlog e execução.

---

## Licença

A licença será definida antes da primeira versão pública de uso do produto.

---

## Propósito

O LIA é construído sobre uma ideia simples:

> oportunidades locais não deveriam depender apenas de sorte, contatos ou mensagens perdidas em grupos.

Tecnologia, quando bem aplicada, pode aproximar pessoas, fortalecer comunidades e transformar pequenas oportunidades em caminhos reais de crescimento.
