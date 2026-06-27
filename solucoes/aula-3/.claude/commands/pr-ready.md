---
description: Prepara a branch para PR: roda testes, valida e gera uma descrição de PR.
allowed-tools: Read, Grep, Glob, Bash
---

Prepare as mudanças atuais para abrir um Pull Request.

1. Rode os testes: `npm test` (e `npm run test:legado` se houver mudança no `legado/`).
   Se algo falhar, **pare** e reporte os erros — não siga para a descrição.
2. Resuma o diff atual (arquivos tocados e a intenção da mudança).
3. Gere uma **descrição de PR** em markdown com:
   - Título no formato conventional commit (`feat:`/`fix:`/`refactor:`...).
   - O que mudou e por quê.
   - Como testar.
   - Riscos / pontos de atenção (especialmente se tocar `legado/`).

Não faça commit nem push — apenas prepare e mostre. Abertura do PR é decisão humana.
