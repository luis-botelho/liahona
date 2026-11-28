---
name: LIA Delivery Workflow
description: Use ao implementar e entregar qualquer mudança no LIA (branch, validação, PR, merge, documentação, issues)
---

# Fluxo de entrega

1. **Entender:** leia `AGENTS.md`, `docs/STATUS.md` e os arquivos da área.
   Confirme qual epic/issue a mudança atende e se há ADR vigente.
2. **Preparar:** `git checkout develop && git pull --ff-only`, depois
   `git checkout -b <tipo>/<slug>` (tipos: feature, fix, docs, security, test, refactor, chore).
3. **Implementar:** uma mudança coesa por branch. Código + testes + documentação
   na mesma entrega. Migração Prisma nova se o schema mudar.
4. **Validar:** execute `/validate`. Corrija tudo antes de commitar.
5. **Commitar:** `git commit -m "tipo(escopo): descrição"` com corpo opcional
   explicando o porquê. Nunca use `git commit --amend` em branch já enviada.
6. **Publicar e PR:** push autenticado da branch; abra PR contra `develop` com
   título convencional e corpo explicando valor, mudanças e validação.
7. **Merge:** squash merge com título convencional terminando em `(#N)`.
   Volte para `develop`, pull ff-only e confirme `git status` limpo.
8. **Fechar o ciclo:** atualize `docs/STATUS.md`, epic, API, changelog e issues;
   rode `node scripts/build-knowledge-index.mjs`.

## Regras

- Nunca commite em `main` nem faça push force em `develop`.
- Nunca deixe credenciais no repositório. Se o push HTTPS pedir usuário, use
  GitHub CLI autenticado ou credential helper com `x-access-token`.
- Se não houver banco local, diga explicitamente que a integração fica para o CI;
  não finja que testes de banco rodaram.
- Ao final, reporte: branch, commit, PR, verificações e documentos atualizados.
