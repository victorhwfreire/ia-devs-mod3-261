---
description: Revisão multiagente (paralela) de um alvo; gera review-report.md priorizado com gate de HITL.
allowed-tools: Read, Grep, Glob, Task, Write
---

Faça a revisão de código do alvo: **$ARGUMENTS** (se vazio, use o diff atual / arquivos modificados).

## Orquestração

Dispare **em paralelo** (uma única leva de subtarefas) os três especialistas:
- `code-reviewer` — correção e manutenibilidade
- `smell-detector` — code smells
- `security-reviewer` — segurança

Cada um deve retornar uma lista estruturada de achados (arquivo+símbolo, categoria,
severidade, esforço, por quê / o que fazer).

## Consolidação

Reúna todos os achados em `review-report.md` com esta estrutura:

1. **Resumo** — contagem por severidade.
2. **Requer decisão humana (HITL)** — todos os itens `high`/`critical`, no topo.
3. **Achados priorizados** — tabela ordenada por **severidade desc**, depois **esforço asc**
   (ganhos rápidos primeiro). Colunas: Severidade | Arquivo:símbolo | Categoria | Esforço | Recomendação.
4. **Cobertura de testes** — caminhos não cobertos pela suíte atual.

## Regras de HITL

- **NÃO** aplique correções. Este comando **só relata**.
- Itens `high`/`critical` (ex.: injeção, secret) ficam na seção de decisão humana e
  **aguardam aprovação** antes de qualquer ação corretiva.
