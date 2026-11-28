---
name: LIA UX Checklist
description: Use ao criar ou alterar telas, formulários, navegação ou componentes do frontend LIA
---

# Checklist de UX

1. **Estrutura da feature:** `types → services → hooks → components → pages`,
   rota em `src/app/router.tsx` e navegação em `src/components/layout/`.
2. **Estados:** toda tela com loading, erro (botão "Tentar novamente") e vazio.
   Mutações mostram feedback com `sonner` e invalidation do React Query.
3. **Acessibilidade:** `label` + `htmlFor`, `aria-label` para ícones, `aria-live`
   para mensagens dinâmicas, foco visível, hierarquia de headings, `alt` em imagens
   e `type="button"` em botões que não enviam formulário.
4. **Responsividade:** grids com `sm:`/`lg:`, tabelas roláveis em mobile e
   toques com alvo de pelo menos 40px.
5. **Segurança:** nunca `dangerouslySetInnerHTML`; só renderize URLs http(s)
   validadas no backend; não exponha token fora do serviço de API/contexto.
6. **Conteúdo:** pt-BR consistente, tom direto e útil; após mutar o usuário,
   chame `refreshUser()` para sincronizar avatar/papel na navegação.
7. **Validação:** `npm run lint && npm test && npm run build`; use o agente
   `lia-ux` para auditoria somente leitura em mudanças grandes.
