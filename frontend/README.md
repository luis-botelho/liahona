# LIA — Frontend

Aplicação web do LIA (React + Vite + TypeScript + Tailwind/Base UI + React Query).

## Rodar

```sh
cp .env.example .env   # VITE_API_URL=http://localhost:3344
npm ci
npm run dev            # http://localhost:5173
```

## Comandos

```sh
npm run lint
npm test
npm run build
```

## Estrutura

```text
src/app/          router e providers
src/contexts/     sessão (auth-context)
src/features/     domínios: pages, components, hooks, services, types
src/components/   layout e design system
src/lib/          helpers puros (api-error, return-to, filters, whatsapp)
src/services/     cliente HTTP com Bearer token e tratamento de 401
```

## Convenções

- Leia `AGENTS.md` e `frontend/AGENTS.md` na raiz do repositório.
- Novas telas: feature → rota em `src/app/router.tsx` → navegação relevante.
- Dados via React Query; chaves em array; invalide após mutações.
- UI em pt-BR, com loading/erro/vazio e acessibilidade (labels, aria, foco).
- Nunca use `dangerouslySetInnerHTML` nem manipule o token fora do cliente HTTP.

## Documentação

- [Status do projeto](../docs/STATUS.md)
- [API](../docs/10-api.md)
- [Guia de desenvolvimento](../docs/15-development-guide.md)
