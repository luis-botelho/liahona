---
title: API
description: Documento de product do projeto LIA.
area: product
tags: [product, 10-api]
used-by: [analysis, development, review]
priority: high
last-reviewed: 2026-11-28
---

# 📡 API

> **Projeto:** LIA — Local Intelligence for Assistance
>
> **Versão:** 1.2.0
>
> **Status:** Ativo
>
> **Contratos detalhados:** [docs/api/auth.md](api/auth.md)
>
> **Segurança:** rate limit global de 100 req/min por IP; 5 req/15 min em
> `/register`, `/login`, `/auth/forgot-password` e `/auth/reset-password`.
> Em produção, `FRONTEND_URL` é obrigatório e o erro 500 nunca expõe detalhes internos.
>
> **Ambiente local:** `npm run dev:local` sobe a API contra PGlite (protocolo
> Postgres) sem alterar contratos, papéis ou respostas descritas aqui (ADR-025).

---

# Objetivo

Este documento define os princípios da API do LIA.

A API será responsável por conectar todas as aplicações da plataforma, garantindo comunicação consistente, segura e previsível.

Ela representa o contrato oficial entre clientes e servidor.

---

# Filosofia

A API existe para servir o produto.

Não deve refletir a estrutura do banco de dados.

Deve refletir as necessidades do negócio.

Mudanças internas não devem quebrar consumidores da API.

---

# Princípios

## Consistência

Endpoints semelhantes devem possuir comportamento semelhante.

---

## Clareza

Os recursos devem possuir nomes intuitivos.

---

## Versionamento

Mudanças incompatíveis deverão ocorrer através de novas versões.

---

## Segurança

Toda requisição deverá respeitar autenticação e autorização quando necessário.

---

## Performance

A API deve retornar apenas os dados necessários para cada operação.

---

# Arquitetura

A comunicação ocorrerá através de uma API REST.

Todas as aplicações consumirão a mesma API.

```text
Web

↓

REST API

↑

Mobile

↓

Painel Administrativo
```

---

# Recursos

A API será organizada por recursos de negócio.

Exemplos:

- Users
- Profiles
- Jobs
- Companies
- Services
- Categories
- Skills
- Applications
- Ratings
- Messages
- Notifications

Cada recurso possuirá responsabilidades bem definidas.

---

# Convenções

## URLs

Utilizar substantivos.

Exemplo:

```text
/users

/jobs

/companies
```

Evitar verbos na URL.

---

## Métodos HTTP

GET

Consultar informações.

POST

Criar recursos.

PUT

Atualizar completamente.

PATCH

Atualizar parcialmente.

DELETE

Remover recursos.

---

# Formato

Toda comunicação utilizará JSON.

---

# Tratamento de Erros

As respostas de erro deverão conter informações suficientes para auxiliar o consumidor da API.

Mensagens técnicas nunca deverão ser exibidas diretamente ao usuário final.

---

# Paginação

Listagens deverão suportar paginação.

---

# Filtros

Sempre que possível, recursos deverão oferecer filtros para facilitar consultas.

---

# Ordenação

Resultados deverão permitir ordenação quando fizer sentido.

---

# Segurança

A autenticação inicial utilizará JWT.

Todas as permissões serão controladas no Backend.

Nenhuma autorização deverá depender exclusivamente do Frontend.

---

# Documentação

A API deverá possuir documentação clara e atualizada.

Sempre que possível utilizar OpenAPI (Swagger).

Toda alteração de contrato deverá atualizar a documentação correspondente.

---

# Evolução

Novos endpoints deverão respeitar os princípios definidos neste documento.

Mudanças incompatíveis deverão ser evitadas.

Quando inevitáveis, deverão ser planejadas e documentadas.

---

# Filosofia

Uma boa API deve ser previsível.

Quanto menos o desenvolvedor precisar consultar a documentação, melhor será seu design.

---

## Endpoints atuais (MVP)

Referência rápida dos endpoints implementados no MVP.

## Auth

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| POST | `/register` | público | Cria usuário (senha com 8–72 caracteres, letra e número) |
| POST | `/login` | público | Retorna `{ token, user }`; token com `jti`, `iss`, `aud` e `exp` |
| GET | `/auth/me` | autenticado | Valida a sessão e retorna os dados do usuário |
| POST | `/auth/logout` | autenticado | Revoga o `jti` do token atual |
| POST | `/auth/forgot-password` | público | Emite token opaco de 30 min (hash SHA-256 no banco); invalida pedidos anteriores e nunca loga o token |
| POST | `/auth/reset-password` | público | Consome o token de forma atômica, redefine a senha e incrementa `tokenVersion` |

Contratos completos (payloads/respostas) em [docs/api/auth.md](api/auth.md).

## Avaliações e usuários

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/users/:id` | público | Dados públicos de perfil (avatar, título, cidade, bio, habilidades); WhatsApp do trabalhador aparece apenas com `whatsappOptIn` **e** `discoverableByRecruiters` |
| POST | `/reviews` | autenticado | Avalia conexão aprovada (nota 1–5, comentário); uma por oportunidade |
| GET | `/reviews?userId=` | público | Histórico de avaliações recebidas + `summary` (média e total) |
| GET | `/reviews/mine` | autenticado | Avaliações recebidas pelo usuário atual |
| DELETE | `/reviews/:id` | autor da avaliação | Exclui a própria avaliação |

## Busca

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/search/opportunities` | público | Busca paginada por `q`, `type`, `category`, `location` e `sort` (`recent`, `oldest`, `title`); resposta inclui `meta` |
| GET | `/search/workers` | RECRUITER | Busca de profissionais com `discoverableByRecruiters = true`, por `q`, `skills` (separadas por vírgula) e `city` |

## Notificações

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/notifications?page=&pageSize=` | autenticado | Caixa de entrada paginada; `meta.unread` traz o total de não lidas |
| GET | `/notifications/unread-count` | autenticado | Contador de não lidas (atualizado a cada 60 s no front) |
| PATCH | `/notifications/:id/read` | dono da notificação | Marca como lida |
| PATCH | `/notifications/read-all` | autenticado | Marca todas como lidas |
| DELETE | `/notifications/:id` | dono da notificação | Exclui a notificação |
| GET | `/account/notification-preferences` | autenticado | Lê preferências de e-mail/WhatsApp |
| PUT | `/account/notification-preferences` | autenticado | Atualiza preferências de e-mail/WhatsApp |

Notificações internas são geradas para novas oportunidades compatíveis, novas candidaturas, mudanças de status e avaliações recebidas. O envio pelo WhatsApp continua restrito ao consentimento do perfil **e** à preferência `notifyByWhatsapp`.

## Opportunities

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/opportunities` | público | Lista oportunidades ativas (mais recentes primeiro) |
| GET | `/opportunities/:id` | público | Detalhe; expõe `authorWhatsapp` apenas para origem LIA |
| GET | `/opportunities/recommended` | WORKER | Oportunidades pontuadas por matching (score + motivos) |
| GET | `/opportunities/mine` | autenticado | Oportunidades/publicações do próprio usuário |
| POST | `/opportunities` | RECRUITER (JOB/SERVICE) ou WORKER (SERVICE) | Cria oportunidade (origem `LIA`) |
| PATCH | `/opportunities/:id` | autor | Edita campos da própria oportunidade |
| PATCH | `/opportunities/:id/status` | autor | Reabre (`ACTIVE`) ou encerra (`CLOSED`) |
| DELETE | `/opportunities/:id` | autor | Remove do mural preservando o histórico (`CLOSED`) |
| POST | `/opportunities/:id/apply` | WORKER | Candidatura única (`opportunityId + workerId`) |
| GET | `/opportunities/:id/applications` | RECRUITER (autor) | Candidatos da oportunidade |

## Profiles

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/profile/worker` | WORKER | Retorna `{ profile, completion }` |
| PUT | `/profile/worker` | WORKER | Upsert do perfil; retorna `{ profile, completion }` |
| GET | `/profile/recruiter` | RECRUITER | Retorna perfil do recrutador |
| PUT | `/profile/recruiter` | RECRUITER | Upsert do perfil do recrutador |

### WorkerProfile

Campos suportados:

- `whatsapp`, `city`, `neighborhood`, `bio`
- `skills[]`, `interests[]`
- `professionalTitle`, `availability`
- `desiredRoles[]`, `workPreferences[]`
- `discoverableByRecruiters` (boolean)
- `whatsappOptIn` (boolean)

O campo `completion` indica a completude do perfil:

```json
{
  "profile": { "...": "..." },
  "completion": {
    "isComplete": false,
    "completionPercentage": 60,
    "missingFields": ["professionalTitle", "whatsapp"]
  }
}
```

## Applications

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/applications/mine` | WORKER | Histórico de candidaturas do trabalhador com status |
| PATCH | `/applications/:id/status` | RECRUITER (dono da vaga) | Altera status do candidato (`REVIEWING`, `INTERVIEW`, `APPROVED`, `REJECTED`) |
| POST | `/applications/:id/withdraw` | WORKER (dono da candidatura) | Retira a candidatura (`WITHDRAWN`) |

### Status de candidatura

`APPLIED`, `REVIEWING`, `INTERVIEW`, `APPROVED`, `REJECTED`, `WITHDRAWN`.

- O recrutador controla `REVIEWING`, `INTERVIEW`, `APPROVED`, `REJECTED`.
- O trabalhador controla `WITHDRAWN` (somente enquanto a candidatura não estiver em estado final).

## Resume

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/resume` | WORKER | Baixa o currículo em PDF gerado a partir do perfil real |
| GET | `/resume?opportunityId=:id` | WORKER | Currículo direcionado para a oportunidade (habilidades relevantes priorizadas) |

O currículo usa apenas dados existentes no perfil — nunca inventa experiência ou habilidades.

## Learning

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/courses` | Público | Lista cursos (aulas, provedor; para WORKER autenticado inclui status da matrícula) |
| GET | `/courses/:id` | Público | Detalhe do curso com aulas; para WORKER inclui matrícula e certificado |
| GET | `/learning/recommended` | WORKER | Recomendações de curso por interesses e lacunas de habilidades (score + motivos) |
| POST | `/courses/:id/enroll` | WORKER | Matricula o trabalhador no curso |
| POST | `/courses/:id/lessons/:lessonId/complete` | WORKER | Marca aula como concluída; ao concluir todas, conclui o curso e emite certificado |
| GET | `/learning/mine` | WORKER | Matrículas (com progresso) e certificados do trabalhador |
| GET | `/certificates/:code` | Público | Dados do certificado para verificação (nome, curso, emissão) |

O certificado só é emitido quando todas as aulas do curso são concluídas. O código é único e verificável publicamente.

## Account & Privacy (LGPD)

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/account/data` | Autenticado | Exporta todos os dados do usuário (direito de acesso/portabilidade): perfil, oportunidades, candidaturas, inscrições e certificados |
| POST | `/account/delete` | Autenticado (exceto `ADMIN`) | Exclui a conta e os dados associados (direito ao esquecimento); oportunidades publicadas, aplicações, inscrições e certificados são removidos em cascata. Contas `ADMIN` usam o fluxo de governança `/admin/users` para não remover o último administrador |
| PUT | `/account/avatar` | Autenticado | Define ou remove (`null`) a URL http(s) da foto de perfil |

`GET /account/data` devolve o perfil, oportunidades, candidaturas, inscrições,
cursos, certificados, avaliações escritas/recebidas e notificações do titular.
Não inclui e-mail ou senha de terceiros; candidaturas de recrutador e avaliações
recebidas podem conter identificadores opacos e comentários escritos por outras
pessoas, que fazem parte do histórico do titular.

Consentimentos são mantidos no perfil: Radar por WhatsApp e visibilidade para
recrutadores no perfil de trabalhador; o WhatsApp do recrutador também depende de
`whatsappOptIn`. O painel LGPD do frontend mostra o estado de ambos sem alterar o
contrato.

## Administração (ADMIN)

Todas as rotas exigem `role = ADMIN`. O cadastro público nunca aceita `ADMIN`; a promoção é feita por um administrador autenticado.

| Método | Rota | Descrição |
|--------|------|-----------|
| GET | `/admin/overview` | Contadores gerais (usuários, publicações, candidaturas, avaliações) |
| GET | `/admin/metrics` | Indicadores completos: composição, últimos 30 dias, funil de candidaturas, avaliações e séries mensais dos últimos 6 meses |
| GET | `/admin/users?page=&pageSize=&q=&role=` | Lista usuários (sem senha) com contadores e paginação |
| PATCH | `/admin/users/:id/role` | Altera o papel e revoga sessões via `tokenVersion` |
| DELETE | `/admin/users/:id` | Exclui usuário e dados associados em cascata |
| GET | `/admin/opportunities?page=&pageSize=&q=&status=` | Lista todas as publicações com autor e total de interessados |
| PATCH | `/admin/opportunities/:id/status` | Reabre ou encerra uma publicação |
| DELETE | `/admin/opportunities/:id` | Remove publicação, candidaturas e avaliações associadas |
| GET | `/admin/settings` | Lista configurações (`platformName`, `supportEmail`, `maintenanceMode`) |
| PUT | `/admin/settings` | Atualiza uma configuração permitida, com validação de valor |

Um administrador não pode alterar ou excluir a própria conta, e a plataforma mantém ao menos um `ADMIN` (ADR-020).

## Health

| Método | Rota | Acesso | Descrição |
|--------|------|--------|-----------|
| GET | `/health` | público | `{ status, uptimeSeconds, timestamp, version }`; não consulta o banco, serve para liveness |

Logs estruturados do Fastify incluem `requestId` propagado pelo cabeçalho `x-request-id` quando o cliente o envia.

---

## Documentos Relacionados

- 05-architecture.md
- 06-tech-stack.md
- 09-database.md
- 13-decisions.md

---

## Histórico de Alterações

| Data | Versão | Alteração |
|-------|---------|-----------|
| 03/07/2026 | 1.0.0 | Criação do documento |
| 11/09/2026 | 1.1.0 | Adição de referência dos endpoints atuais do MVP (auth, opportunities, profiles, health) |
| 28/11/2026 | 1.2.0 | Contratos de auth, rate limit, CORS, headers e consentimento de WhatsApp do recrutador |

---

## Related Documents

- [Documentation Index](README.md)
- [Area Index](README.md)
- [Context Map](context-map.yaml)
