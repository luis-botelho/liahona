---
title: LIA — Briefing para uma nova interface
description: Essência do produto, personas, rotas, regras visuais e restrições técnicas para reformular o frontend do LIA
area: product
tags: [frontend, design, ux, ui, branding, handoff]
used-by: [development, analysis, review]
priority: high
last-reviewed: 2026-11-28
---

# LIA — Briefing para uma nova interface

Este documento consolida a ideia central do produto para quem for criar uma
interface nova. Ele deve ser entregue junto com os arquivos do novo frontend.
Em caso de conflito com documentação antiga, prevalecem `docs/STATUS.md`, o
código em `develop` e este briefing.

## 1. A essência em uma frase

**O LIA é uma plataforma de empregabilidade comunitária que conecta pessoas,
talentos, serviços e oportunidades locais — começando em Mambucaba — para que
oportunidades encontrem pessoas, sem depender de indicações informais, sorte ou
grandes centros urbanos.**

Frase-síntese para usar na landing:

> **LIA — Oportunidades que transformam.** Encontre empregos, serviços, cursos e
> conexões na sua comunidade.

## 2. Regras de ouro do produto

1. **Não exija cadastro para entregar valor.** Visitante pode ver o mural,
   buscar oportunidades, abrir detalhe e ver avaliações sem login.
2. **A oportunidade deve encontrar a pessoa.** Não é só uma lista: há busca,
   recomendação por matching, notificações e caminhos de qualificação.
3. **Confiança local vem antes de escala.** O foco é comunidade, proximidade,
   reputação e consentimento — não volume global.
4. **A interface é uma ferramenta, nunca um obstáculo.** Simples, clara, rápida,
   acessível. Toda tela precisa responder: onde estou, o que posso fazer, o que
   acontece se eu clicar.
5. **Nome e símbolo:** LIA vem de Liahona, um guia que aponta o caminho. Usar
   como metáfora de **direção/orientação** (bússola, caminho, encontro), jamais
   como tema religioso.

## 3. Quem usa

| Persona | Quem é | O que quer | Dor |
|---|---|---|---|
| **João** | 18 anos, primeiro emprego, só tem smartphone | Vaga perto, perfil simples, currículo digital | Não tem currículo, não conhece empresários |
| **Dona Maria** | 47 anos, comerciante, usa WhatsApp o dia todo | Publicar vaga em minutos e ver candidatos | Perde tempo com indicações desencontradas |
| **Carlos** | 29 anos, eletricista autônomo | Mais clientes e reputação | Vive de indicação, trabalho irregular |
| **Juliana** | RH, empresa média | Banco de talentos e filtros | Muitos currículos, processo manual |
| **Pedro** | Morador que precisa contratar alguém | Profissional confiável perto | Medo de contratar desconhecido |

**Implicação de design:** mobile-first de verdade. O João tem só o celular. A
Dona Maria tem pouco tempo. O Pedro precisa ver avaliação antes de contato.

## 4. Papéis e permissões

- **WORKER** — procura oportunidades, se candidata, edita perfil, faz cursos,
  recebe avaliações.
- **RECRUITER** — publica vagas/serviços, busca profissionais, gerencia
  candidaturas.
- **ADMIN** — papel operacional temporário de governança: usuários,
  publicações, configurações e métricas. **Nunca pode ser escolhido no
  cadastro**, nunca pode se auto rebaixar/excluir e nunca pode remover o último
  ADMIN.

## 5. Arquitetura de telas (rotas que precisam continuar existindo)

### Público — sem login

| Rota | Tela | O que precisa comunicar |
|---|---|---|
| `/` | Mural/feed inicial | Hero com propósito, busca evidente, filtros rápidos, cards de oportunidades, CTA para ver detalhe. **Sem bloqueio de login.** |
| `/search` | Busca | Filtros por palavra-chave, tipo, categoria, localização e ordenação. Também permite encontrar profissionais (para recrutadores logados). |
| `/opportunities/:id` | Detalhe da oportunidade | Descrição, local, tipo, autor, reputação, botão de interesse/candidatura. Contato do autor só aparece se houver consentimento. |
| `/users/:userId/reviews` | Avaliações públicas | Nota média, total de avaliações, histórico com comentários. Prova social para o Pedro. |
| `/certificates/:code` | Certificado público | Verificação de certificado emitido pela plataforma. |

### Autenticação

| Rota | Tela |
|---|---|
| `/login` | Entrar, com link para "esqueci minha senha" e preservação do destino (`returnTo`) |
| `/register` | Cadastro **apenas** como WORKER ou RECRUITER |
| `/forgot-password` | Recuperação com mensagem genérica (não revela se o e-mail existe) |
| `/reset-password` | Nova senha via token |

### Área logada

| Rota | Tela | Essência |
|---|---|---|
| `/dashboard` | Painel inicial | "O que fazer agora": oportunidades recomendadas, candidaturas, notificações, progresso do perfil, cursos |
| `/profile` | Meu perfil | Perfil WORKER ou RECRUITER, foto por URL, habilidades, cidade, bio, toggles de consentimento/visibilidade |
| `/applications` | Minhas candidaturas | Pipeline: `APPLIED → REVIEWING → INTERVIEW → APPROVED/REJECTED`, com `WITHDRAWN` quando o worker retira |
| `/opportunities/new` | Nova oportunidade | Formulário rápido para publicar vaga (recrutador) ou serviço (worker) |
| `/opportunities/:id/edit` | Editar oportunidade | Mesmo formulário, com reabertura/encerramento e exclusão com confirmação |
| `/opportunities/:id/applications` | Candidatos da vaga | Somente recrutador autor; lista de candidatos e controle de status |
| `/notifications` | Central de notificações | Caixa paginada, não lidas, marcar como lida, preferências de e-mail/WhatsApp |
| `/learning` | Catálogo de cursos | Cursos, aulas, progresso e recomendações por lacuna de habilidade |
| `/learning/:id` | Detalhe do curso | Aulas, matrícula, conclusão e emissão de certificado |
| `/admin` | Governança | Métricas, usuários, oportunidades e configurações — com proteções de ADMIN |

## 6. Direção visual vigente

O front anterior era funcional, mas visualmente genérico. A identidade vigente
é a do `docs/frontDoFront/o site novo/` (`app/globals.css`, `app/lia-pages.css`,
`components/`), portada para `frontend/src/styles/site.css`. O material
“Praça Digital” em `stitch_powerhouse_workspace_ready/` ficou como histórico e
é superado onde conflita.

- **Paleta:** superfície areia `#FBF9F5`; tinta `#173237`; azul-petróleo
  `#003441` para confiança; terracota `#97472E` para calor comunitário; verde
  `#1E7A6E` para progresso e confirmação.
- **Tipografia:** Arial/Helvetica na leitura funcional e ações; Georgia em
  destaques editoriais (`em` de título, citações e notas).
- **Forma:** cards em 9–16 px, botões em 9 px e 48 px de altura, campos em
  7 px/37 px; bordas sutis e sombra discreta. Sem vidro borrado.
- **Escala:** mobile-first com 16 px de margem no celular, 24 px no tablet,
  máximo de 1240 px no mural e 1170 px no workspace; área de toque de 48 px nos
  botões principais e na navegação inferior. No celular, o mural abre prévia em
  bottom sheet antes da página de detalhe; `safe-area` e `dvh` preservam o
  conteúdo atrás da barra do navegador e da barra de sistema.
- **Voz:** sentence case, pt-BR humano, “contratante”, “Publicar oportunidade”,
  “Tenho interesse”.
- **Metáfora:** bússola/caminho/encontro, sem conotação religiosa.
- **Estados vivos:** loading, erro com retry e vazio com ação clara, com
  `role="status"`/`role="alert"`.
- **Motion:** mudanças de estado em 120 ms; entrada/saída de superfície em
  240/160 ms; respeitar `prefers-reduced-motion`.
- **Dark mode:** usa os mesmos nomes de token, com contraste real.

**Referência mental:** menos "dashboard SaaS cinza", mais "praça digital bem
cuidada".

## 7. Regras de interação obrigatórias

- Todas as mensagens e labels em **pt-BR**.
- Todo campo com `<label>` associado; erros inline com `aria-invalid` +
  `role="alert"`.
- Navegação por teclado funcional; foco visível; foco movido ao trocar de rota e
  ao abrir/fechar modal (Escape fecha).
- Um `<h1>` por página; headings hierárquicos.
- Ações destrutivas (excluir oportunidade, excluir conta) pedem **confirmação**.
- URLs externas e avatar: apenas http(s) validadas, com
  `rel="noopener noreferrer"`.
- **Nunca** usar `dangerouslySetInnerHTML`.
- Contato de WhatsApp só aparece quando há consentimento explícito:
  - trabalhador: `whatsappOptIn` **e** `discoverableByRecruiters`;
  - recrutador: `whatsappOptIn`.
- LGPD: `GET /account/data` (exportar) e `POST /account/delete` (excluir em
  cascata) precisam estar acessíveis no perfil.

## 8. Essência técnica que o novo front precisa respeitar

- Stack atual: **React 19 + Vite + TypeScript + Tailwind 4 + React Router 7 +
  React Query 5 + Axios + react-hook-form + Zod**.
- Estrutura: `src/features/<domínio>/{types,services,hooks,components,pages}`.
- Rotas continuam em `src/app/router.tsx`; novas páginas precisam ser
  registradas lá.
- Sessão: Bearer JWT no `localStorage`, lido/escrito **somente** por
  `src/services/auth-storage.ts`. Componentes usam `useAuth()` — nunca
  manipulam token direto.
- API: `src/services/api.ts` já injeta Bearer e trata 401 preservando
  `returnTo`. **Não mudar esse comportamento.**
- Serviços ficam em `services/`, hooks React Query com chaves em array e
  invalidação após mutação.
- Nenhum componente chama Axios diretamente.
- Variável de API: `VITE_API_URL` (padrão `http://localhost:3344`).
- Respostas da API: sucesso `{ success: true, data }`, erro
  `{ success: false, message }`.
- Depois de mutar dados do usuário, chamar `refreshUser()`.

## 9. Coisas que **não** fazer

- Não exigir login antes de mostrar oportunidades.
- Não criar telas de chat/mensagens, empresas separadas, categorias como tabela
  ou "web/mobile separados" — isso não existe no MVP.
- Não implementar modelo de capacidades (ADR-018 é só proposta); o modelo é
  baseado em papéis.
- Não aceitar `ADMIN` no cadastro nem criar auto promoção.
- Não logar token/senha nem expor dados de terceiros.
- Não quebrar as rotas atuais sem atualizar o router e os links de navegação.
- Não tratar os mockups de cursos/certificados, moderação/denúncia ou “Minha
  loja” como contrato: eles permanecem fora desta entrega até decisão explícita.

## 10. O que entregar de volta

1. Novos componentes/telas dentro da estrutura atual, mantendo as rotas.
2. Tokens de design (cores, tipografia, espaçamento, raio, sombras) documentados
   em `src/index.css` ou arquivo equivalente.
3. Estados de loading/erro/vazio padronizados.
4. Responsividade real em 360px, 768px e desktop.
5. Validação final: `npm run lint && npm test && npm run build`.
6. Se mexer em docs, rodar `node scripts/build-knowledge-index.mjs`.

## 11. Prompt resumido para repassar

> Reformule o frontend do LIA, uma plataforma de empregabilidade comunitária que
> conecta trabalhadores, recrutadores e moradores a oportunidades, serviços,
> cursos e avaliações locais, começando em Mambucaba. A regra central é:
> **visitante descobre oportunidades sem login; a conta existe para o LIA
> trabalhar por você**. Personas: João (primeiro emprego, só celular), Dona
> Maria (comerciante, pouco tempo, WhatsApp), Carlos (autônomo buscando
> reputação), Juliana (RH) e Pedro (morador querendo contratar alguém confiável).
> Quero uma interface mobile-first, acolhedora, confiável, moderna e com
> identidade própria — menos dashboard cinza, mais praça digital bem cuidada, com
> paleta quente/natural e metáfora sutil de caminho/orientação. Mantenha todas as
> rotas atuais (`/`, `/search`, `/opportunities/:id`, `/users/:userId/reviews`,
> auth, `/dashboard`, `/profile`, `/applications`, `/learning`, `/notifications`,
> `/admin`, etc.), os papéis WORKER/RECRUITER/ADMIN, os fluxos de candidatura e os
> consentimentos de WhatsApp/LGPD. Respeite a stack React 19 + Vite + Tailwind +
> React Router + React Query + RHF/Zod, a estrutura
> `features/{types,services,hooks,components,pages}`, o `api.ts` com
> Bearer/returnTo e a acessibilidade pt-BR (labels, erros inline, foco,
> loading/erro/vazio, confirmação para ações destrutivas). Não invente chat,
> empresas, modelo de capacidades nem exija cadastro para ver oportunidades.
> Entregue tokens visuais, telas responsivas e valide com lint/test/build.

## Related Documents

- [Status](../STATUS.md)
- [Visão](01-vision.md)
- [Design System](08-design-system.md)
- [Personas](16-personas.md)
- [User Flows](14-user-flows.md)
- [API](10-api.md)
- [Segurança](18-security.md)
