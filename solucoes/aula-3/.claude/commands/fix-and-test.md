---
description: Aplica uma correção pequena e bem definida e confirma com os testes.
allowed-tools: Read, Grep, Glob, Edit, Bash
---

Aplique a correção descrita em: **$ARGUMENTS**.

Procedimento:
1. Localize o ponto exato da mudança e confirme que ela é **pequena e bem delimitada**.
2. Se for em `legado/`, **exija** que existam testes de caracterização cobrindo o trecho
   antes de mudar; se não houver, pare e peça para criá-los primeiro.
3. Aplique a edição mínima.
4. Rode os testes relevantes (`npm test` / `npm run test:legado`).
5. Reporte o resultado (verde/vermelho) e o diff aplicado.

Se a correção crescer além de "pequena e bem definida", **pare** e proponha um plano —
não expanda o escopo sozinho.
