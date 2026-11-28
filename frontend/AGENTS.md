# Frontend — instruções específicas

Complementa o `AGENTS.md` da raiz.

- Estrutura de feature: `types/ → services/ → hooks/ → components/ → pages/`.
  Registre novas páginas em `src/app/router.tsx` e novos links em
  `src/components/layout/` quando fizer sentido.
- Dados do servidor via React Query; chaves centralized em arrays
  (`["admin", "users"]`, etc.). Invalide-as após mutações.
- Sessão em `src/contexts/auth-context.tsx`: use `useAuth()` para
  `user`, `token`, `login`, `logout`, `refreshUser`. Nunca manipule o token
  diretamente em componentes. Após mutar dados do usuário, chame `refreshUser()`.
- A API (`src/services/api.ts`) já injeta o Bearer token e trata 401 com
  `returnTo`; preserve esse comportamento.
- Toda tela precisa de estados de **carregamento, erro (com retry) e vazio**.
  Mensagens e rótulos em pt-BR.
- Acessibilidade: `label` associado a `input`, `aria-label` em ícones,
  `aria-live` para feedback dinâmico, foco visível, headings hierárquicos e
  `alt` em imagens. Ações destrutivas pedem confirmação.
- Nunca renderize HTML vindo do servidor (`dangerouslySetInnerHTML`); URLs de
  imagem só são aceitas se validadas no backend como http(s).
- Validação obrigatória: `npm run lint`, `npm test`, `npm run build`.
