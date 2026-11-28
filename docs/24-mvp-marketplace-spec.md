---
title: LIA — Especificação do MVP híbrido de trabalho e serviços
description: Guia de produto, UX e arquitetura para busca e publicação no LIA, reconciliado com os contratos reais
area: product
tags: [product, mvp, marketplace, jobs, services, ux, specification]
used-by: [product, design, development, review, analysis]
priority: high
last-reviewed: 2026-11-28
---

# LIA — Especificação do MVP híbrido de trabalho e serviços

> Guia operacional para a dinâmica “LIA + classificados”: buscar publicações
> sem login e publicar oportunidades reais com conta. A identidade visual
> continua sendo a de `docs/frontDoFront/o site novo/`. Em conflito de contrato,
> valem o código em `develop`, `docs/10-api.md` e `docs/STATUS.md`.

## 0. Como ler este documento

| Marca | Significado |
|---|---|
| `[HOJE]` | Já implementado e verificável em `develop`. |
| `[ADAPTADO]` | O objetivo do guia é atendido com contrato existente, sem criar entidade nova. |
| `[FASE 2]` | Proposta de evolução; exige contrato, ADR ou decisão antes de código. |
| `[BLOQUEIO]` | Não implementar a versão insegura ou sem contrato. Ver alternativa na seção final. |
| `[ALERTA]` | Trade-off registrado; decisão explícita do dono do projeto. |

Regras de leitura:

1. “Publicação” neste MVP significa **sempre** uma `Opportunity` real do tipo
   `JOB` ou `SERVICE`, criada por `POST /opportunities`. Não existe “post
   genérico”.
2. Busca e leitura são públicas. Publicar, candidatar-se, salvar, alertar e
   acompanhar exigem sessão — salvar e alertar ainda estão `[BLOQUEIO]`.
3. Os papéis são `WORKER`, `RECRUITER` e `ADMIN`. Um usuário possui **um** papel
   por cadastro hoje; a ideia de ativar vários papéis no mesmo cadastro é
   ADR-018, proposta e não implementada `[FASE 2]`.
4. Nenhum número, contador, currículo ou estado “simulado” do protótipo é
   contrato. Onde o guia pede salário, empresa separada, chat, moderação,
   save, alerta, artigo, expiração ou status novo, este documento registra a
   lacuna em vez de inventar tela funcional.

---

## 1. Posicionamento e dinâmica da plataforma

### 1.1 O que o LIA é neste MVP

O LIA é um **mural de oportunidades com busca forte**. Ele combina três
comportamentos sem copiar Catho, Gupy ou LinkedIn:

- **Classificados:** cards claros, filtros rápidos por tipo/categoria/cidade e
  publicação feita pelo próprio usuário.
- **Rede profissional leve:** perfil reutilizável, recomendações por habilidades,
  avaliações após conexão aprovada e busca de profissionais por recrutadores.
- **Editorial de confiança:** hoje limitado ao mural, às páginas de
  oportunidade, cursos e avaliações `[HOJE]`; um blog completo está
  `[BLOQUEIO]`.

### 1.2 Diferença entre os quatro públicos

| Público | Objetivo principal | Como entra no contrato atual |
|---|---|---|
| Candidato | Encontrar vagas e se candidatar | `WORKER` + `GET /opportunities`, `POST /opportunities/:id/apply` |
| Prestador de serviço | Oferecer trabalho pontual ou recorrente | `WORKER` + `POST /opportunities` com `type: SERVICE` |
| Empresa/contratante | Publicar vaga ou demanda e triar interessados | `RECRUITER` + `POST /opportunities`, `GET /opportunities/:id/applications` |
| Visitante | Entender e buscar antes de criar conta | Rotas públicas `/`, `/search`, `/opportunities/:id`, `/courses`, `/reviews` |

`Empresa` como entidade independente não existe `[BLOQUEIO]`. O que existe é
`RecruiterProfile.organizationName`, exibido como “perfil da empresa” na UI
`[ADAPTADO]`.

### 1.3 Princípios de interação

- Busca primeiro, cadastro depois.
- Publicar é uma ação de poucos campos: título, tipo, categoria, habilidades,
  local e descrição.
- Toda ação escreve no backend; nenhum botão é decorativo.
- Linguagem humana: “Tenho interesse”, “contratante”, “Ver detalhes”,
  “Publicar oportunidade”, “Minhas candidaturas”.
- Mobile-first: card abre prévia no celular; ações de escrita ficam na página
  de detalhe ou no formulário, nunca em modal impossível de usar com uma mão.
- Acessibilidade: `<h1>` por página, rótulos associados, `aria-live`, alvos de
  toque de 44 px, foco visível e estados de carregamento/erro/vazio.

---

## 2. Mapa da jornada do candidato/profissional

| Etapa | Tela | Ação do usuário | CTA e microcopy | Estado/API |
|---|---|---|---|---|
| 1. Primeiro acesso | `/` | Lê proposta de valor e busca sem login | “Encontrar oportunidades”, “Criar minha conta grátis”, “Sou empresa” | `GET /opportunities` `[HOJE]` |
| 2. Descoberta | `/`, `/search` | Busca por palavra, tipo, categoria, cidade e ordem | “Buscar oportunidades”, “Filtros avançados” | `GET /search/opportunities` `[HOJE]` |
| 3. Avaliação | `/opportunities/:id` | Lê descrição, autor, local, tags e avaliações | “Ver detalhes”, “Tenho interesse” | `GET /opportunities/:id`, `GET /reviews?userId=` `[HOJE]` |
| 4. Cadastro | `/register` | Cria conta com nome, e-mail e senha | “Criar conta grátis” | `POST /register` `[HOJE]`; login social `[FASE 2]` |
| 5. Perfil | `/profile` | Preenche título, cidade, habilidades, interesses, WhatsApp e consentimentos | “Completar meu perfil”, “Salvar perfil” | `GET/PUT /profile/worker` `[HOJE]` |
| 6. Candidatura | `/opportunities/:id` | Envia interesse em um clique | “Tenho interesse” → “Candidatura enviada” | `POST /opportunities/:id/apply` `[HOJE]` |
| 7. Acompanhamento | `/applications` | Acompanha `APPLIED → REVIEWING → INTERVIEW → APPROVED/REJECTED` | “Acompanhar candidaturas”, “Retirar candidatura” | `GET /applications/mine`, `POST /applications/:id/withdraw` `[HOJE]` |
| 8. Avisos | `/notifications` | Lê mudanças de status e novidades | “Ver avisos”, “Marcar todas como lidas” | `GET /notifications` `[HOJE]`; push `[BLOQUEIO]` |
| 9. Serviço próprio | `/opportunities/new` | Publica serviço com os mesmos dados do perfil | “Publicar serviço” | `POST /opportunities` com `SERVICE` `[HOJE]` |
| 10. Proposta de serviço | — | Enviar orçamento com escopo, prazo e valor | “Enviar proposta” | `[BLOQUEIO]`: não existe modelo de demanda/proposta |

States obrigatórios em cada etapa: carregando, erro com “Tentar novamente”,
vazio com próximo passo claro e sucesso com link para a ação seguinte.

Itens do guia que **não** entram no MVP por falta de contrato ou decisão:
salvar vaga, criar alerta, denunciar, ocultar empresa, compartilhar, filtro de
salário/data/acessibilidade, importar currículo e login social.

---

## 3. Mapa da jornada da empresa/contratante

| Etapa | Tela | Ação do usuário | CTA e microcopy | Estado/API |
|---|---|---|---|---|
| 1. Entrar | `/register` | Escolhe papel `RECRUITER` | “Sou empresa”, “Criar conta grátis” | `POST /register` `[HOJE]` |
| 2. Perfil | `/recruiter/profile` | Informa organização, cidade, descrição e WhatsApp com consentimento | “Salvar perfil da empresa” | `GET/PUT /profile/recruiter` `[ADAPTADO]` |
| 3. Visão geral | `/recruiter` | Vê publicações e atalhos | “Publicar oportunidade”, “Buscar profissionais” | `GET /opportunities/mine` `[HOJE]` |
| 4. Publicar | `/opportunities/new` | Preenche vaga ou serviço e vê prévia do que será enviado | “Publicar oportunidade” | `POST /opportunities` `[HOJE]` |
| 5. Receber | `/opportunities/:id/applications` | Lista interessados da própria publicação | “Ver interessados” | `GET /opportunities/:id/applications` `[HOJE]` |
| 6. Triar | `/opportunities/:id/applications` | Move status e abre perfil público | “Em análise”, “Entrevista”, “Aprovar”, “Não selecionado” | `PATCH /applications/:id/status` `[HOJE]` |
| 7. Buscar | `/search` | Busca profissionais descobertos por cidade/habilidade | “Buscar profissionais” | `GET /search/workers` (somente `RECRUITER`) `[HOJE]` |
| 8. Avaliar | `/users/:id` | Avalia após conexão aprovada | “Avaliar profissional” | `POST /reviews` `[HOJE]` |

Kanban, mensagens, agendamento, solicitação de documentos, verificação de CNPJ,
selo de empresa verificada e pipeline de serviço com propostas estão
`[BLOQUEIO]`. A lista de interessados é a versão real do pipeline neste MVP.

---

## 4. Mapa da jornada do prestador de serviço

| Etapa | Tela | Ação do usuário | CTA e microcopy | Estado/API |
|---|---|---|---|---|
| 1. Perfil | `/profile` | Mostra título, habilidades, cidade e disponibilidade | “Mostrar meu serviço” | `PUT /profile/worker` `[HOJE]` |
| 2. Publicar serviço | `/opportunities/new` | Descreve o que oferece, categoria, habilidades e região | “Publicar serviço” | `POST /opportunities` `SERVICE` `[HOJE]` |
| 3. Gerenciar | `/dashboard` | Acompanha publicação, abre, edita, encerra ou reabre | “Editar”, “Encerrar”, “Reabrir” | `PATCH /opportunities/:id`, `PATCH /opportunities/:id/status` `[HOJE]` |
| 4. Contato | `/opportunities/:id` | Recebe interesse ou contato via WhatsApp quando consentido | “Tenho interesse” / WhatsApp | `POST /opportunities/:id/apply` e consentimento `[HOJE]` |
| 5. Orçamento | — | Enviar proposta com escopo/valor/prazo para uma demanda | “Enviar proposta” | `[BLOQUEIO]`: sem `Demand`/`Proposal` no schema |
| 6. Execução e avaliação | — | Aceitar proposta, acompanhar entrega, avaliar | “Avaliar” | `[BLOQUEIO]` para serviço; avaliação de vaga aprovada existe `[HOJE]` |

O contato em oportunidade pública só aparece com `whatsappOptIn` e, no perfil
público, também com `discoverableByRecruiters`. Isso é privacidade aplicada, não
detalhe de CSS.

---

## 5. Mapa da jornada do visitante/editorial

| Etapa | Tela | O que o visitante faz | Situação |
|---|---|---|---|
| 1. Entender | `/` | Lê proposta de valor e trust strip | `[HOJE]` |
| 2. Descobrir | `/search` | Busca vagas e serviços por cidade/área | `[HOJE]` |
| 3. Comparar | `/opportunities/:id` | Lê detalhe, autor, tags e avaliações | `[HOJE]` |
| 4. Aprender | `/courses`, `/courses/:id` | Explora cursos e aulas | `[HOJE]` |
| 5. Confiar | `/reviews`, `/certificates/:code` | Vê avaliações e verifica certificado | `[HOJE]` |
| 6. Ler conteúdo | `/blog`, `/blog/:slug` | Artigos, sumário, tempo de leitura e CTA contextual | `[BLOQUEIO]`: sem modelo de conteúdo/editoria |
| 7. Assinar newsletter | — | Receber resumo por e-mail | `[BLOQUEIO]`: sem base legal e provedor definidos |

Home editorial, categorias, tagged pages, schema markup de `Article` e módulos
dinâmicos de vagas relacionadas são propostas de `[FASE 2]`, não promessa deste
MVP.

---

## 6. Fluxograma de telas e navegação

```text
                                 [Visitante]
                                      |
                    +-----------------+-----------------+
                    |                                   |
                  [ / ]                            [ /search ]
              mural + busca                    filtros + paginação
                    |                                   |
                    +------------[ /opportunities/:id ]-+
                                      |
                         +------------+------------+
                         |                         |
                   "Tenho interesse"          WhatsApp (opt-in)
                         |                         |
                  [ /login | /register ]            |
                         |                         |
                 +-------+--------+                |
                 |                |                |
             [WORKER]         [RECRUITER]      [ADMIN]
                 |                |                |
       +---------+--------+       |                |
       |          |       |      |                |
  [ /dashboard ] [ /applications ] [ /profile ]  [ /recruiter ]
       |                                  |       [ /recruiter/profile ]
  [ /opportunities/new ]                  |       [ /opportunities/new ]
       |                                  |       [ /opportunities/:id/applications ]
  [ /learning ]                           |       [ /admin ]
       |                                  |
  [ /certificates/:code ]          [ /notifications ]
                         \            /
                          [ /privacy ]
                                 |
                    exportar / excluir conta
```

Regras de navegação:

- Navegação inferior no mobile até 760 px; sidebar no desktop.
- `/privacy` é pública; com sessão, reaproveita o painel LGPD real.
- `/recruiter` e `/recruiter/profile` exigem `RECRUITER`.
- `/admin` exige `ADMIN`, sem autoexclusão e sem remover o último administrador.
- `returnTo` preserva a rota de destino, mas não parâmetros de busca.

---

## 7. Estrutura de informações do MVP

```text
LIA
├── Público
│   ├── /                       mural, busca rápida, tipos, categorias
│   ├── /search                 busca avançada e paginação
│   ├── /opportunities/:id      detalhe da oportunidade
│   ├── /reviews                avaliações recebidas (por userId)
│   ├── /users/:id              perfil público
│   ├── /courses                catálogo de aprendizagem
│   ├── /courses/:id            detalhe de curso
│   ├── /certificates/:code     verificação pública
│   ├── /privacy                dados, consentimento, exportar/excluir
│   └── /login | /register | /forgot-password | /reset-password
├── WORKER
│   ├── /dashboard              recomendações, serviços, progresso do perfil
│   ├── /profile                perfil profissional + currículo PDF
│   ├── /applications           candidaturas e retirada
│   ├── /opportunities/new      publicar serviço
│   ├── /opportunities/:id/edit editar própria publicação
│   ├── /learning               matrículas e certificados
│   └── /notifications          caixa de entrada e preferências
├── RECRUITER
│   ├── /recruiter              visão geral do contratante
│   ├── /recruiter/profile      perfil da organização
│   ├── /opportunities/new      publicar vaga ou serviço
│   ├── /opportunities/:id/applications  interessados e statuses
│   └── /search                 busca de profissionais
└── ADMIN
    ├── /admin                  usuários, publicações, configurações, métricas
    └── /dashboard              visão executiva
```

Fora da árvore, até decisão: `/blog`, `/saved`, `/alerts`, `/messages`,
`/demands`, `/proposals`, `/companies`, `/admin/moderation`.

---

## 8. Regras de negócio detalhadas

| Regra | Estado no MVP | Fonte |
|---|---|---|
| Um usuário pode ser candidato, prestador e contratante no mesmo cadastro | `[FASE 2]` ADR-018; hoje o papel é único | ADR-018, `User.role` |
| Cadastro público aceita apenas `WORKER` ou `RECRUITER` | `[HOJE]` | `POST /register`, ADR-020 |
| `WORKER` publica apenas `SERVICE`; `RECRUITER` publica `JOB` ou `SERVICE` | `[HOJE]` | `canPublishType`, `POST /opportunities` |
| Vaga recebe múltiplas candidaturas; candidato pode se candidatar a várias vagas | `[HOJE]` | `Application` com unique `(opportunityId, workerId)` |
| Uma candidatura por par vaga+pessoa | `[HOJE]` | constraint no banco |
| Status da oportunidade: `ACTIVE` ou `CLOSED` | `[HOJE]` | `OpportunityStatus` |
| Rascunho, pausada, expirada, em revisão e removida | `[BLOQUEIO]` | sem enum/migração; exige contrato e base legal |
| Status da candidatura: `APPLIED`, `REVIEWING`, `INTERVIEW`, `APPROVED`, `REJECTED`, `WITHDRAWN` | `[HOJE]` | `ApplicationStatus` |
| `PENDING` e `ACCEPTED` como status de candidatura | `[BLOQUEIO]` | não existem; usar `REVIEWING` e `APPROVED` |
| Contratante controla `REVIEWING`, `INTERVIEW`, `APPROVED`, `REJECTED` | `[HOJE]` | `PATCH /applications/:id/status` |
| Trabalhador retira apenas antes de estado final | `[HOJE]` | `POST /applications/:id/withdraw` |
| Demanda de serviço com múltiplas propostas | `[BLOQUEIO]` | não há `Demand`/`Proposal` |
| Mensagens só após candidatura, convite ou interesse mútuo | `[BLOQUEIO]` | não há `Message`; chat fora de escopo |
| Avaliação só após conexão real aprovada, uma por oportunidade | `[HOJE]` | `POST /reviews`, `@@unique([authorId, opportunityId])` |
| Salvar, alertar, candidatar-se e acompanhar exigem login | parcial: candidatar/acompanhar `[HOJE]`; salvar/alertar `[BLOQUEIO]` | contratos atuais |
| Busca e leitura públicas | `[HOJE]` | rotas públicas |
| Dados pessoais mínimos; WhatsApp exige `whatsappOptIn` | `[HOJE]` | perfil e API |
| Exportação e exclusão de conta | `[HOJE]`, exceto `ADMIN` | `/account/data`, `/account/delete`, ADR-020 |
| Perfil privado por padrão; descoberta só com `discoverableByRecruiters` | `[HOJE]` | `WorkerProfile` |
| Denúncia, moderação, fila, protocolo e contestação | `[BLOQUEIO]` | exige responsável, contrato e base legal |
| Vaga expira automaticamente | `[BLOQUEIO]` | sem `expiresAt`; hoje há encerramento manual |
| Faixa salarial, acessibilidade e data de publicação como filtro | `[BLOQUEIO]` | campos/filtros inexistentes |
| Empresa separada, CNPJ e verificação | `[BLOQUEIO]` | `RecruiterProfile` é a entidade atual |
| Jovem aprendiz e produto voltado a menores | `[BLOQUEIO]` | exige análise de acesso provável do ECA Digital |
| `og:image`, JSON-LD de vaga/curso, prerender/SSR | `[BLOQUEIO]` | origem/licença, contrato e ADR de deploy |
| Sessão em `localStorage` | `[ALERTA]` ADR-019 vigente; cookie HttpOnly exige ADR nova | ADR-019 |
| Tailwind/shadcn vs Sass/CSS puro | `[ALERTA]` custo de migração não aprovado | `CONTEXTO_IA_LIAHONA.txt` |

---

## 9. Telas prioritárias

Legenda dos wireframes: `┌─┐` indica bloco; `→` indica destino da ação.
Eles descrevem hierarquia, não pixels.

### 9.1 Landing page — `/`

- **Objetivo:** explicar o valor e levar à busca ou ao cadastro sem fricção.
- **Persona:** visitante e candidato.
- **Acima da dobra:** marca, manchete “Seu próximo passo começa por perto.”,
  busca por palavra-chave, CTAs “Encontrar oportunidades” e “Criar minha conta
  grátis”, trust strip.
- **Wireframe:** `topbar → herói(manchete + busca + CTA) → trust strip → filtros → cards → lateral(perfil/empresa)`
- **Hierarquia:** proposta de valor → busca → filtros → resultados → cadastro.
- **CTAs:** “Encontrar oportunidades”, “Criar minha conta grátis”, “Sou empresa”.
  Publicar exige sessão: destino `/opportunities/new` para autenticado e
  `/register` para visitante.
- **Estados:** carregando= LoadingState; erro= “Não foi possível carregar as
  oportunidades.” + retry; vazio= “Nenhuma oportunidade encontrada” + busca
  avançada; sucesso= lista real sem contador fixo.
- **Regras:** nenhum dado demo; categorias vêm da API; contadores vêm de
  `opportunities.length`.
- **Métrica:** clique na busca antes do cadastro e início de cadastro.
- **Objeção:** “Preciso me cadastrar para olhar?” → resposta: não; busca é pública.

### 9.2 Home logado — `/dashboard` ou `/recruiter`

- **Objetivo:** dar o próximo passo claro para o papel atual.
- **Persona:** `WORKER` ou `RECRUITER`.
- **Acima da dobra:** saudação, progresso do perfil, recomendações ou
  publicações próprias, atalho de publicação.
- **Wireframe:** `topbar → saudação + CTA → bloco de perfil → recomendações/publicações → coluna lateral(avisos, currículo, servir/contratar)`
- **Hierarquia:** próxima ação → dados reais → descoberta → manutenção.
- **CTAs WORKER:** “Completar meu perfil”, “Ver mural geral”, “Publicar serviço”,
  “Baixar currículo (PDF)”, “Acompanhar candidaturas”.
- **CTAs RECRUITER:** “Publicar oportunidade”, “Buscar profissionais”, “Ver
  interessados”.
- **Estados:** perfil ausente, erro de perfil com retry, recomendações vazias e
  lista carregada.
- **Regras:** recomendações usam `GET /opportunities/recommended`; serviços
  próprios vêm de `GET /opportunities/mine`.
- **Métrica:** conclusão do perfil e primeiro clique em publicar/candidatar.
- **Objeção:** “Meu perfil está incompleto, e agora?” → o sistema mostra o que
  falta, sem bloquear navegação.

### 9.3 Resultados de busca — `/search`

- **Objetivo:** encontrar oportunidades ou profissionais com filtros previsíveis.
- **Persona:** candidato, prestador ou `RECRUITER`.
- **Acima da dobra:** campo `q`, abas `JOB`/`SERVICE`, categoria, localização,
  ordenação e resultados paginados.
- **Wireframe:** `topbar → busca → filtros → contagem →(cards) → paginação`
- **Hierarquia:** termo → filtro → resultado → detalhe.
- **CTAs:** “Buscar”, “Limpar filtros”, “Ver detalhes”, “Próxima página”.
- **Campos:** `q`, `type`, `category`, `location`, `sort`, `page`, `pageSize`.
  Filtros de salário, senioridade, data, empresa e acessibilidade `[BLOQUEIO]`.
- **Estados:** vazio com sugestão de termo mais amplo; erro com retry;
  carregando com `LoadingState`.
- **Regras:** apenas `RECRUITER` acessa `/search/workers`; perfis descobertos
  respeitam `discoverableByRecruiters`.
- **Métrica:** taxa de clique no resultado e uso de filtro de tipo/local.
- **Objeção:** “Não sei qual categoria escolher” → categoria é opcional.

### 9.4 Página de vaga — `/opportunities/:id`

- **Objetivo:** dar contexto suficiente para decidir e permitir a candidatura.
- **Persona:** candidato ou prestador.
- **Acima da dobra:** tipo, título, autor, local, data relativa, tags e CTA
  “Tenho interesse”.
- **Wireframe:** `topbar → volta → cabeçalho → CTA → descrição → habilidades → autor/avaliações → avisos LGPD`
- **Hierarquia:** título → CTA → descrição → autor → privacidade.
- **CTAs:** “Tenho interesse”, WhatsApp quando consentido, “Ver perfil do
  autor”, “Voltar”. Salvar, compartilhar e denunciar `[BLOQUEIO]`.
- **Estados:** carregando, erro com retry, 404, já candidatado, oportunidade
  encerrada, sucesso com “Candidatura enviada”.
- **Regras:** `POST /opportunities/:id/apply` é idempotente por usuário+vaga;
  descrição e requisitos vêm do banco, nunca de texto fixo.
- **Métrica:** visualizações que viram candidatura.
- **Objeção:** “Para onde vai meu interesse?” → para o autor da publicação,
  com status acompanhável em “Minhas candidaturas”.

### 9.5 Cadastro/login — `/register`, `/login`, `/forgot-password`, `/reset-password`

- **Objetivo:** criar ou recuperar sessão com o mínimo de campos.
- **Persona:** visitante que decidiu agir.
- **Acima da dobra:** marca, manchete curta, papel, e-mail, senha e CTA.
- **Wireframe:** `topbar → cartão deauth → escolha de papel → campos → CTA → link de recuperação`
- **Hierarquia:** papel → formulário → erro inline → sucesso.
- **CTAs:** “Criar conta grátis”, “Entrar”, “Enviar link de recuperação”,
  “Definir nova senha”.
- **Campos:** nome, e-mail, senha (8–72 caracteres, letra e número). Login
  social `[FASE 2]`.
- **Estados:** validação inline, 409 genérico para e-mail existente, erro de
  rede com retry, sucesso com redirect.
- **Regras:** `ADMIN` nunca é aceito no cadastro; token de recuperação é opaco
  e de uso único.
- **Métrica:** conclusão do cadastro e retorno ao destino após login.
- **Objeção:** “Por que pedem senha?” → para proteger sua conta e permitir
  acompanhar candidaturas.

### 9.6 Onboarding do candidato — `/profile`

- **Objetivo:** transformar cadastro em perfil útil sem bloquear o uso.
- **Persona:** `WORKER`.
- **Acima da dobra:** título profissional, cidade, habilidades e indicador de
  completude.
- **Wireframe:** `topbar → progresso → dados básicos → habilidades → disponibilidade → WhatsApp/consentimento → salvar`
- **Hierarquia:** o que o contratante vê → consentimento → salvar.
- **CTAs:** “Completar meu perfil”, “Salvar perfil”, “Ver meu perfil”.
- **Campos:** `professionalTitle`, `city`, `neighborhood`, `bio`, `skills[]`,
  `interests[]`, `availability`, `desiredRoles[]`, `workPreferences[]`,
  `whatsapp`, `discoverableByRecruiters`, `whatsappOptIn`.
- **Estados:** perfil novo, parcial, completo, erro com retry e sucesso.
- **Regras:** importação de currículo e login social `[BLOQUEIO]`; progresso é
  informativo, nunca punitivo.
- **Métrica:** aumento de completude e uso do PDF gerado.
- **Objeção:** “Vou levar tempo demais” → comece pelo título e pela cidade;
  o resto pode vir depois.

### 9.7 Perfil do candidato — `/profile`

- **Objetivo:** manter o ativo profissional reutilizável em candidaturas e busca.
- **Persona:** `WORKER`.
- **Acima da dobra:** nome, progresso, resumo, habilidades e ações.
- **Wireframe:** `topbar → identidade → progresso → seções do perfil → consentimentos → salvar/baixar PDF`
- **Hierarquia:** identidade → conteúdo → privacidade → exportação.
- **CTAs:** “Salvar perfil”, “Baixar currículo (PDF)”, “Ver perfil público”.
- **Campos existentes:** os de 9.6. Experiência formal, formação, idiomas,
  portfólio e pretensão salarial `[BLOQUEIO]`.
- **Estados:** carregando, erro, vazio e salvo com confirmação.
- **Regras:** PDF usa somente dados reais do perfil; perfil público depende de
  `discoverableByRecruiters`.
- **Métrica:** perfil salvo com habilidades e download do currículo.
- **Objeção:** “Alguém vai ver meu WhatsApp?” → não sem `whatsappOptIn`.

### 9.8 Minhas candidaturas — `/applications`

- **Objetivo:** mostrar status e próxima etapa sem mistério.
- **Persona:** `WORKER`.
- **Acima da dobra:** contagem real, filtros por status e lista.
- **Wireframe:** `topbar → filtros → cards( opportunity + status + data) → retirar`
- **Hierarquia:** status → oportunidade → ação.
- **CTAs:** “Ver oportunidade”, “Retirar candidatura”.
- **Estados:** vazio com CTA “Explorar oportunidades”, erro com retry,
  carregando e sucesso após retirada.
- **Regras:** status vem de `ApplicationStatus`; retirada permitida apenas em
  estado não final.
- **Métrica:** retorno do usuário para conferir status.
- **Objeção:** “Por que não houve resposta?” → a API mostra o status registrado
  pelo contratante; prazos estimados ainda não existem.

### 9.9 Alerta de vagas

- **Objetivo:** avisar novidades sem exigir que o usuário fique revisitando.
- **Persona:** candidato.
- **Situação:** `[BLOQUEIO]`. Não há modelo de alerta, filtro persistente nem
  preferência por termo/cidade. O que existe hoje é notificação interna por
  oportunidade compatível e preferências de e-mail/WhatsApp.
- **Wireframe alvo:** `topbar → alertas salvos → termo/cidade/tipo → criar → ativar/desativar`
- **Antes de implementar:** contrato, base legal para e-mail/WhatsApp,
  frequência máxima e opt-in explícito.
- **Substituto real no MVP:** `/notifications` + `GET /account/notification-preferences`.

### 9.10 Publicar vaga — `/opportunities/new`

- **Objetivo:** publicar em poucos campos, com tipo coerente ao papel.
- **Persona:** `RECRUITER` para `JOB`; `WORKER` para `SERVICE`.
- **Acima da dobra:** título da página, escolha `JOB`/`SERVICE`, título e
  categoria.
- **Wireframe:** `topbar → ChoiceCards(tipo) → campos → descrição → revisão → publicar`
- **Hierarquia:** tipo → título → categoria/local → habilidades → descrição.
- **CTAs:** “Publicar oportunidade”, “Cancelar”, “Ver oportunidade” no sucesso.
- **Campos:** `title`, `type`, `category`, `tagsText`, `location`, `description`.
  Salário, prazo, perguntas de triagem, benefícios e anexos `[BLOQUEIO]`.
- **Estados:** validação inline, erro da API com toast, sucesso com link para
  detalhe e painel.
- **Regras:** `WORKER` não pode escolher `JOB`; preview é a própria página de
  detalhe, não dados simulados.
- **Métrica:** formulários iniciados x publicações concluídas.
- **Objeção:** “Vou publicar algo errado?” → é possível editar, encerrar e
  reabrir em “Minhas publicações”.

### 9.11 Pipeline de seleção — `/opportunities/:id/applications`

- **Objetivo:** triar interessados da própria publicação.
- **Persona:** `RECRUITER`.
- **Acima da dobra:** título da oportunidade, lista de interessados e controles
  de status.
- **Wireframe:** `topbar → cabeçalho → lista( pessoa + status + ações) → detalhe do perfil`
- **Hierarquia:** oportunidade → pessoa → status → perfil público.
- **CTAs:** “Em análise”, “Entrevista”, “Aprovar”, “Não selecionado”,
  “Ver perfil”.
- **Campos:** nenhum formulário novo; apenas transições de status.
- **Estados:** vazio sem interessados, erro com retry, carregando e sucesso
  com atualização da lista.
- **Regras:** somente autor da oportunidade vê a lista; transições respeitam
  `ApplicationStatus`. Kanban, mensagens e entrevista agendada `[BLOQUEIO]`.
- **Métrica:** tempo até primeira triagem.
- **Objeção:** “Posso ver dados de outra vaga?” → não; a API filtra por autor.

### 9.12 Perfil da empresa — `/recruiter/profile`

- **Objetivo:** dar informações mínimas sobre quem contrata.
- **Persona:** `RECRUITER`.
- **Acima da dobra:** nome da organização, cidade, descrição e WhatsApp com
  consentimento.
- **Wireframe:** `topbar → identidade → descrição → localização → consentimento → salvar`
- **Hierarquia:** organizationName → descrição → cidade → WhatsApp.
- **CTAs:** “Salvar perfil”, “Ver minhas publicações”.
- **Campos:** `organizationName`, `city`, `neighborhood`, `description`,
  `whatsapp`, `whatsappOptIn`.
- **Estados:** perfil novo, salvo, erro e carregando.
- **Regras:** não existe entidade `Company`; fotos, cultura, benefícios, CNPJ e
  selo de verificação `[BLOQUEIO]`.
- **Métrica:** perfil preenchido antes da primeira publicação.
- **Objeção:** “Por que não aparece o CNPJ?” → o MVP não pede e nem verifica CNPJ.

### 9.13 Busca de candidatos — `/search`

- **Objetivo:** encontrar profissionais descobertos e com consentimento.
- **Persona:** `RECRUITER`.
- **Acima da dobra:** busca por nome/habilidade, cidade e resultados.
- **Wireframe:** `topbar → busca → cidade → cards( profissional + habilidades) → perfil público`
- **Hierarquia:** termo → city → pessoa → perfil.
- **CTAs:** “Buscar profissionais”, “Ver perfil”.
- **Campos:** `q`, `skills`, `city`. Filtros por salário, disponibilidade e
  compatibilidade `[BLOQUEIO]`.
- **Estados:** vazio, erro com retry, carregando, sem permissão (guard).
- **Regras:** somente perfis com `discoverableByRecruiters = true`; WhatsApp
  exige `whatsappOptIn`.
- **Métrica:** buscas que abrem perfil público.
- **Objeção:** “Por que tão poucos perfis?” → descoberta é opt-in; respeitar
  isso é requisito de privacidade.

### 9.14 Publicar demanda de serviço

- **Objetivo:** descrever um trabalho a ser contratado e receber propostas.
- **Persona:** empresa ou pessoa que precisa de serviço.
- **Situação:** `[BLOQUEIO]`. Hoje, demandas são publicadas como
  `Opportunity` do tipo `SERVICE` via `/opportunities/new` `[ADAPTADO]`.
- **Wireframe alvo:** `topbar → o que precisa → categoria → local → prazo → orçamento → anexos → publicar`
- **Antes de implementar:** modelos `Demand`/`Proposal`, statuses, anexos
  privados, regras de pagamento e moderação mínima.
- **Substituto real no MVP:** publicar `SERVICE` e usar o interesse/contato
  consentido na página de detalhe.

### 9.15 Busca de profissionais/serviços — `/search`

- **Objetivo:** descobrir serviços oferecidos e profissionais compatíveis.
- **Persona:** contratante e candidato curioso.
- **Acima da dobra:** abas “Emprego” e “Serviço”, busca e cidade.
- **Wireframe:** `topbar → abas → busca → filtros → cards → detalhe`
- **Hierarquia:** tipo → termo → local → card → detalhe.
- **CTAs:** “Ver detalhes”, “Buscar profissionais” (`RECRUITER`).
- **Estados:** mesmos de 9.3.
- **Regras:** serviço e vaga compartilham o mesmo modelo `Opportunity`; a aba
  usa `type`, sem entidade separada.
- **Métrica:** cliques em serviços e contatos iniciados.
- **Objeção:** “Serviço é vaga?” → não; ambos são oportunidades, com tipos
  distintos e ações distintas no detalhe.

### 9.16 Perfil de prestador — `/users/:id`

- **Objetivo:** apresentar habilidades, bio, localização, avaliações e contato
  consentido.
- **Persona:** contratante avaliando um prestador.
- **Acima da dobra:** avatar/iniciais, nome, título, cidade, média de
  avaliações e habilidades.
- **Wireframe:** `topbar → identidade → título/cidade → habilidades → avaliações → WhatsApp se consentido`
- **Hierarquia:** identidade → competência → reputação → contato.
- **CTAs:** “Ver avaliações”, “WhatsApp” quando liberado, “Voltar”.
- **Estados:** carregando, erro, perfil não encontrado e perfil carregado.
- **Regras:** perfil público é restrito aos campos permitidos; WhatsApp nunca
  aparece sem `whatsappOptIn` **e** `discoverableByRecruiters`.
- **Métrica:** perfil aberto a partir da busca de profissionais.
- **Objeção:** “Posso ver o telefone de qualquer pessoa?” → não.

### 9.17 Proposta de serviço

- **Objetivo:** negociar escopo, valor e prazo com base em uma demanda.
- **Persona:** prestador de serviço.
- **Situação:** `[BLOQUEIO]`. Não há `Proposal`, anexos ou aceite/recusa no
  contrato atual.
- **Wireframe alvo:** `topbar → resumo da demanda → escopo → valor → prazo → condições → anexos → enviar`
- **Antes de implementar:** modelo de proposta, transições, notificações,
  privacidade de anexos e regras de disputa.
- **Substituto real no MVP:** o prestador publica seu `SERVICE` e interessados
  usam o detalhe para demonstrar interesse/contato consentido.

### 9.18 Central de mensagens

- **Objetivo:** conversar sem expor contato e sem spam.
- **Persona:** candidato e contratante.
- **Situação:** `[BLOQUEIO]`. Não há `Message` nem `Conversation` no schema.
- **Wireframe alvo:** `topbar → conversas → conversa → caixa de texto → enviar`
- **Antes de implementar:** autorização por candidatura/convite, moderação,
  retenção, notificações sem dado sensível e ADR de chat.
- **Substituto real no MVP:** WhatsApp somente com consentimento, na página de
  detalhe da oportunidade.

### 9.19 Central de notificações — `/notifications`

- **Objetivo:** dar visibilidade a mudanças de status e novidades.
- **Persona:** todos os papéis autenticados.
- **Acima da dobra:** contador de não lidas, lista paginada, “Marcar todas como
  lidas” e preferências.
- **Wireframe:** `topbar → contador → lista( título + corpo + data) → preferências`
- **Hierarquia:** não lidas → mais recentes → preferências.
- **CTAs:** “Marcar como lida”, “Marcar todas como lidas”, “Excluir”,
  “Preferências”.
- **Estados:** vazio, erro com retry, carregando e sucesso.
- **Regras:** tipos existentes são `NEW_OPPORTUNITY`, `APPLICATION_STATUS`,
  `REVIEW_RECEIVED` e `SYSTEM`. Push e notificação de certificado `[BLOQUEIO]`.
- **Métrica:** redução de non-lidas e abertura da oportunidade relacionada.
- **Objeção:** “Recebo WhatsApp sem querer?” → envio depende de
  `notifyByWhatsapp` **e** `whatsappOptIn`.

### 9.20 Blog/home editorial

- **Objetivo:** trazer tráfego e confiança para vagas e serviços.
- **Persona:** visitante e candidato.
- **Situação:** `[BLOQUEIO]`. Não há entidade de conteúdo nem editoria no
  contrato atual.
- **Wireframe alvo:** `topbar → destaque editorial → categorias → lista de artigos → vagas relacionadas → newsletter`
- **Antes de implementar:** modelo `Article`, autoria, licença de imagem,
  SEO no servidor e base legal para newsletter.
- **Substituto real no MVP:** mural, detalhe, cursos, avaliações e certificados.

### 9.21 Página de artigo

- **Objetivo:** responder uma dúvida de carreira e conduzir à ação.
- **Persona:** visitante.
- **Situação:** `[BLOQUEIO]` pelo mesmo motivo de 9.20.
- **Wireframe alvo:** `breadcrumb → título → autor/data/tempo → sumário → corpo → vagas relacionadas → newsletter`
- **Antes de implementar:** `Article`, `slug`, tags, `Article` JSON-LD,
  breadcrumbs e links internos rastreáveis.
- **Regra de SEO:** não publicar `JobPosting` nem salário inventado; CSS/HTML
  atuais não fazem prerender.

### 9.22 Configurações e privacidade — `/privacy`

- **Objetivo:** explicar dados, consentimentos e permitir exportar/excluir.
- **Persona:** todos os papéis; visitantes leem, usuários autenticados agem.
- **Acima da dobra:** manchete “Seus dados, suas escolhas”, resumo de
  visibilidade, consentimentos e ações.
- **Wireframe:** `topbar → aviso → consentimentos →(exportar | excluir) → ajuda`
- **Hierarquia:** entendimento → consentimento → ação → contato.
- **CTAs:** “Exportar meus dados”, “Excluir minha conta”, “Entender a
  privacidade”.
- **Estados:** visitante sem ações, autenticado com ações, carregando, erro e
  sucesso com download/confirmação.
- **Regras:** `/account/data` e `/account/delete`; `ADMIN` não se autoexclui;
  candidaturas de recrutador e avaliações recebidas podem conter identificadores
  opacos e comentários de terceiros.
- **Métrica:** conclusão de exportação/exclusão e leitura do aviso.
- **Objeção:** “É 100% seguro?” → nunca afirmar; a página descreve o que a API
  realmente faz. Canal do titular e revisão jurídica `[BLOQUEIO]`.

---

## 10. Microcopy em português brasileiro

| Contexto | Texto recomendado |
|---|---|
| Manchete pública | Seu próximo passo começa por perto. |
| Busca principal | Cargo, habilidade ou palavra-chave |
| Ação de busca | Buscar oportunidades |
| Filtro de tipo | Todas / Emprego / Serviço |
| Card | Ver detalhes |
| Interesse | Tenho interesse |
| Confirmação | Candidatura enviada. Acompanhe em Minhas candidaturas. |
| Publicação | Publicar oportunidade |
| Publicação de serviço | Publicar serviço |
| Perfil | Completar meu perfil |
| Consentimento | Quero ser encontrado por contratantes |
| WhatsApp | Autorizo contato pelo WhatsApp |
| Contato | Conversar pelo WhatsApp |
| Candidaturas | Acompanhar candidaturas |
| Retirada | Retirar candidatura |
| Status vazio | Ainda não há candidaturas por aqui. |
| Erro de carregamento | Não foi possível carregar. Tente novamente. |
| Erro de publicação | Não foi possível publicar. Tente novamente. |
| Login social | Não exibido no MVP; exige decisão e contrato. |
| Privacidade | Seus dados, suas escolhas. |
| Exportação | Exportar meus dados |
| Exclusão | Excluir minha conta |
| Empresa | Conheça o LIA para empresas |
| Recrutador | Ver interessados |
| Erro de permissão | Esta área não está disponível para seu perfil. |

Nunca usar “demonstrativo”, “simular”, “salvo com sucesso” sem escrita real,
contadores decorativos ou nomes de empresas inventados.

---

## 11. Modelo de dados essencial

### 11.1 Modelos implementados — fonte `backend/prisma/schema.prisma`

| Modelo | Campos/criações relevantes ao MVP | Uso |
|---|---|---|
| `User` | `id`, `role`, `name`, `email`, `avatarUrl`, `notifyByEmail`, `notifyByWhatsapp`, `tokenVersion` | identidade e preferências |
| `WorkerProfile` | `professionalTitle`, `bio`, `city`, `skills[]`, `interests[]`, `availability`, `desiredRoles[]`, `workPreferences[]`, `discoverableByRecruiters`, `whatsappOptIn` | perfil do candidato/prestador |
| `RecruiterProfile` | `organizationName`, `description`, `city`, `whatsapp`, `whatsappOptIn` | perfil do contratante, sem entidade `Company` |
| `Opportunity` | `title`, `description`, `type`, `status`, `category`, `tags[]`, `location`, `source`, `externalUrl`, `sourceName`, `authorId` | vaga ou serviço |
| `Application` | `opportunityId`, `workerId`, `status`, unique `(opportunityId, workerId)` | candidatura/interesse |
| `Review` | `rating`, `comment`, `authorId`, `targetId`, `opportunityId`, unique `(authorId, opportunityId)` | avaliação verificada |
| `Notification` | `userId`, `type`, `title`, `body`, `readAt` | caixa de entrada interna |
| `Course`, `Lesson` | título, descrição, provedor, aulas ordenadas | aprendizagem |
| `CourseEnrollment`, `Certificate` | progresso, `completedLessonIds`, `code` único | matrícula e certificado |
| `RevokedToken`, `PasswordResetToken` | `jti`, hash do token, expiração | sessão e recuperação |
| `PlatformSetting` | `key`, `value` | configurações administradas por `ADMIN` |

### 11.2 Modelos pedidos pelo guia que ainda não existem

| Modelo proposto | Situação | Dependência |
|---|---|---|
| `Company` | `[BLOQUEIO]` | ADR, migração, verificação de vínculo e LGPD |
| `Demand` e `Proposal` | `[BLOQUEIO]` | contrato de escopo, prazo, valor, anexos e transições |
| `Contract`/`Project` | `[BLOQUEIO]` | regras de pagamento, disputa e conclusão |
| `Message`/`Conversation` | `[BLOQUEIO]` | ADR de chat, autorização e retenção |
| `SavedOpportunity`, `JobAlert` | `[BLOQUEIO]` | contrato e opt-in de comunicação |
| `Article`, `Category`, `Tag` | `[BLOQUEIO]` | editoria, licenças e SEO no servidor |
| `Report`/`ModerationCase` | `[BLOQUEIO]` | responsável, protocolo, contestação e base legal |
| `ConsentLog` | `[BLOQUEIO]` | inventário LGPD e retenção definida |
| `expiresAt`, `salary`, `seniority`, `workModel`, `accessibility` em `Opportunity` | `[BLOQUEIO]` | migração, schemas Fastify e filtros na busca |

---

## 12. Roadmap do MVP por impacto e esforço

| Prioridade | Entrega | Impacto | Esforço | Situação |
|---|---|---|---|---|
| P0 | Manter busca pública, mural, detalhe e candidatura reais | Alto | Baixo | `[HOJE]` |
| P0 | Tornar “publicar serviço” tão visível quanto “buscar” para `WORKER` | Alto | Baixo | Nesta entrega: CTA no dashboard, item no menu e atalho no topo/mobile |
| P0 | Preservar identidade do `o site novo/` e navegação mobile | Alto | Baixo | `[HOJE]` |
| P0 | Manter consentimento de WhatsApp e perfil descoberto só com opt-in | Alto | Baixo | `[HOJE]` |
| P0 | Manter metadata por rota, links rastreáveis e sem `og:image` inventado | Médio | Baixo | `[HOJE]` |
| P1 | Primeira triagem do contratante em lista com statuses claros | Alto | Médio | `[HOJE]`; refinamento de copy pendente |
| P1 | Filtros rápidos por tipo/categoria/cidade já existentes | Médio | Baixo | `[HOJE]` |
| P1 | Contrato para salvar vaga e alerta | Alto | Médio | `[BLOQUEIO]` |
| P1 | Contrato para demanda/proposta e acompanhamento de serviço | Alto | Alto | `[BLOQUEIO]` |
| P1 | Vaga com prazo de validade e revisão de terceiros | Alto | Alto | `[BLOQUEIO]` |
| P2 | Blog editorial com artigos e vagas relacionadas | Médio | Alto | `[BLOQUEIO]` |
| P2 | Chat com autorização e moderação | Médio | Alto | `[BLOQUEIO]` |
| P2 | ADR-018 (múltiplos papéis no mesmo cadastro) | Médio | Alto | `[FASE 2]` |
| P2 | PWA/app nativo | Médio | Alto | `[BLOQUEIO]` exige ADR própria |
| P2 | Prerender/SSR para previews sociais | Médio | Alto | `[BLOQUEIO]` exige decisão de deploy |

Sequência recomendada: primeiro tornar explícitos os fluxos que já existem
(buscar, publicar, candidatar, triar), depois fechar lacunas de contrato que
realmente travam o valor (demanda/proposta, alerta, expiração e moderação), e
só então editoria e mobile nativo.

---

## 13. Riscos, dúvidas abertas e validação com usuários

### 13.1 Riscos registrados

- `[BLOQUEIO]` Publicar vagas copiadas de grupos sem autorização registrada do
  autor/empresa. Alternativa segura: manter origem e data visíveis, coletar o
  mínimo e revisar antes de publicar.
- `[BLOQUEIO]` Afirmar conformidade com LGPD. Inventário, aviso versionado,
  canal do titular, retenção, fornecedores e revisão jurídica não estão prontos.
- `[BLOQUEIO]` Lançar para menores ou incluir jovem aprendiz sem análise de
  acesso provável prevista no ECA Digital.
- `[BLOQUEIO]` Botão de denúncia sem fila, protocolo, responsável e contestação:
  não protege ninguém.
- `[BLOQUEIO]` Prometer verificação de empresa, salário, prazo ou vaga
  verificada sem campo e processo no backend.
- `[ALERTA]` ADR-019 mantém JWT em `localStorage`; o material recomenda cookie
  HttpOnly + Secure + SameSite com CSRF. Não mudar sem ADR nova e plano de
  revogação.
- `[ALERTA]` Tailwind/shadcn é a base atual; o dono prefere Sass/CSS puro. Uma
  migração exige apresentar custo e substituir primitivos, tokens e utilitários.
- `[ALERTA]` `og:image` e JSON-LD dependem de origem/licença e de contratos que
  ainda não existem.

### 13.2 Dúvidas abertas

1. Qual será o host canônico e o domínio de produção?
2. Quem responde pelo canal do titular e pela moderação?
3. Publicações de grupos terão autorização registrada em que formato?
4. O MVP será explicitamente 18+? A análise de acesso provável será documentada?
5. Demandas/propostas entram antes ou depois de alerta e salvar vaga?
6. Haverá orçamento estimado obrigatório em serviço, ou campo livre opcional?
7. Newsletter e conteúdo editorial terão base legal e provedor definidos?

### 13.3 Validação com usuários

- Teste 1: visitante busca em `/` e `/search` sem login e consegue abrir um
  detalhe. Medir onde desiste.
- Teste 2: `WORKER` publica um serviço e encontra a própria publicação no mural
  e no painel. Medir tempo e dúvidas no formulário.
- Teste 3: `RECRUITER` publica uma vaga, recebe interesse e move status. Medir
  clareza dos rótulos “Em análise”, “Entrevista”, “Aprovar”.
- Teste 4: candidato entende para onde foi o “Tenho interesse” e encontra o
  status em “Minhas candidaturas”.
- Teste 5: usuário lê `/privacy` e consegue explicar quando seu WhatsApp aparece
  e como exportar/excluir dados.
- Teste 6: em 375 px, repetir os fluxos com uma mão e conferir prévia, foco,
  alvos de toque e ausência de rolagem horizontal.

Critério de pronto de cada entrega do guia: validação no backend, autorização
testada inclusive com acesso negado, estados de carregamento/erro/vazio, logs
sem dado pessoal, retenção/exclusão consideradas e riscos restantes informados.

---

## 14. Aderência ao guia enviado

| Item do guia | Disposição neste MVP |
|---|---|
| Busca sem login, publicação pelo próprio usuário | `[HOJE]`; reforço de CTA de publicação nesta entrega |
| Mistura de blog, rede leve e portal de vagas | rede e vagas `[HOJE]`; blog `[BLOQUEIO]` |
| Candidato cria perfil e se candidata | `[HOJE]` |
| Candidato publica ou oferece serviço | `[HOJE]` via `Opportunity` `SERVICE` |
| Convites, mensagens e propostas | mensagens e convites `[BLOQUEIO]`; propostas `[BLOQUEIO]` |
| Empresa cria perfil | `[ADAPTADO]` via `RecruiterProfile` |
| Pipeline visual em kanban | `[ADAPTADO]` como lista com statuses reais |
| Demandas com múltiplas propostas | `[BLOQUEIO]` |
| Blog, sumário, tempo de leitura, newsletter | `[BLOQUEIO]` |
| Salário, senioridade, modelo de trabalho, acessibilidade e data | `[BLOQUEIO]` |
| Salvar, alerta, denúncia, ocultar empresa | `[BLOQUEIO]` |
| Login social e importação de currículo | `[FASE 2]` |
| Status `DRAFT/PAUSED/EXPIRED` e `PENDING/ACCEPTED` | `[BLOQUEIO]`; usar enums atuais |
| Múltiplos papéis no mesmo cadastro | `[FASE 2]` ADR-018 |
| PWA/app nativo/push | `[BLOQUEIO]` com ADR própria |
| SEO técnico em todas as rotas | `[HOJE]` no cliente; prerender/SSR `[BLOQUEIO]` |

---

## Related Documents

- [Status](../STATUS.md)
- [API](../10-api.md)
- [Banco de dados](../09-database.md)
- [Segurança](../18-security.md)
- [Riscos do material original](frontDoFront/CONTEXTO_IA_LIAHONA.txt)
- [Aderência visual do redesenho](frontDoFront/README.md)
- [ADR-018](../decisions/ADR-018-user-capability-model.md)
- [ADR-019](../decisions/ADR-019-session-strategy-revision.md)
- [Índice RAG](../ai/README.md)
