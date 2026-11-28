# Backend — instruções específicas

Complementa o `AGENTS.md` da raiz.

- **Camadas**: `presentation` depende de `application`; `application` depende de
  `domain`; `infrastructure` implementa contratos de `domain`; `shared` contém
  funções puras. Não importe Prisma em `domain`/`shared`.
- **Regras de negócio puras** (transições, matching, validações, agregações) vão
  em `src/shared/<dominio>/` com arquivo `.test.ts` ao lado.
- **Rotas**: registre em `src/presentation/routes/*.routes.ts` e conecte em
  `src/presentation/server.ts`. Use schemas Fastify com
  `additionalProperties: false`, `maxLength` e `pattern` quando aplicável.
- **Autorização**: `requireUser(request, reply, role)` para papéis específicos;
  `requireAnyUser` para qualquer usuário autenticado. Rotas `/admin/*` exigem
  `ADMIN` e devem bloquear auto alteração, auto exclusão e o último ADMIN.
- **Respostas**: novos endpoints usam sucesso `{ success: true, data }` e erro
  `{ success: false, message }` com status HTTP adequado. O legado
  `POST /register` ainda devolve o usuário cru — não replicate esse padrão.
  Nunca devolva `password` ou dados de outro usuário sem checagem de posse.
- **Prisma**: alterações de schema exigem migração em
  `prisma/migrations/<timestamp>_<nome>/migration.sql`. Nunca edite migração já
  aplicada. Use `select` explícito em endpoints públicos.
- **Segurança**: JWT é validado em `resolveAuthenticatedUser` (iss/aud/exp/jti/
  tokenVersion). Novos endpoints sensíveis devem considerar rate limit e não
  logar tokens/senhas. Em produção, `FRONTEND_URL` deve ser origem explícita.
- **Testes**: `vitest run`. Prefira testes puros a testes que exigem banco;
  integração com PostgreSQL acontece no CI/ambiente externo.
- **Validação obrigatória**: `npx prisma generate`, `npm run lint`, `npm test`,
  `npm run build`.
