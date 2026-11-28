## O que mudou

<!-- Descreva o valor entregue e referencie a issue/epic: Closes #123 -->

## Tipo de mudança

- [ ] `feat` — nova funcionalidade
- [ ] `fix` — correção
- [ ] `security` — endurecimento de segurança
- [ ] `docs` — documentação
- [ ] `refactor` / `test` / `chore`

## Validação

- [ ] Backend: `npx prisma generate` (se o schema mudou), `npm run lint`, `npm test`, `npm run build`
- [ ] Frontend: `npm run lint`, `npm test`, `npm run build`
- [ ] Integração com Postgres passou no CI (se aplicável)
- [ ] `node scripts/build-knowledge-index.mjs --check` passou (se docs mudaram)

## Documentação

- [ ] API (`docs/10-api.md` e/ou `docs/api/*`) atualizada
- [ ] `docs/STATUS.md`, epics e `docs/12-changelog.md` atualizados
- [ ] ADR criada/atualizada se houve decisão arquitetural
- [ ] Nenhum segredo, token ou arquivo temporário foi commitado

## Como validar manualmente

<!-- Passos curtos para o revisor conferir a mudança. -->
