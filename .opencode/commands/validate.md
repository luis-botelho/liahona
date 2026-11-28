---
description: Valida backend e frontend do LIA sem alterar arquivos
---

Execute a validação completa do LIA e reporte um resumo com contagem de testes e
eventuais falhas. Não faça commit nem push.

```sh
cd backend && DATABASE_URL='postgresql://user:password@localhost:5432/lia' npx prisma generate && npm run lint && npm test && npm run build
cd ../frontend && npm run lint && npm test && npm run build
cd .. && node scripts/build-knowledge-index.mjs --check
```

Se algum comando falhar, mostre as últimas linhas do erro e proponha a correção
minimalista antes de qualquer alteração.
