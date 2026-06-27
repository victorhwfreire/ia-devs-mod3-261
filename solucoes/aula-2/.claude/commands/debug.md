---
description: Investiga um bug fim-a-fim (reproduz → hipóteses → causa-raiz) e gera root-cause.md. Não aplica a correção (HITL).
allowed-tools: Read, Grep, Glob, Bash, Task, Write
---

Investigue o problema: **$ARGUMENTS** (ex.: "pedido de R$ 1000 recebe 10% em vez de 15%").

Pipeline:
1. `bug-reproducer` — escreve e roda o caso mínimo; confirma o sintoma com números.
2. `root-cause-analyst` — forma e **testa** hipóteses; aponta a causa-raiz exata.

Consolide em `root-cause.md`: sintoma, caso reprodutível, hipóteses testadas (✅/❌),
causa-raiz (arquivo:símbolo:condição) e **correção proposta** com plano de verificação.

## HITL
- **NÃO** aplique a correção. Mudar comportamento (especialmente em `legado/`) exige
  aprovação humana. Apresente o diff proposto e pare.
