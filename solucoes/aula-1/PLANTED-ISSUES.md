# 🔑 Carta de respostas do instrutor — problemas plantados no `app-exemplo/`

> **Uso interno do instrutor.** Não compartilhar com a turma antes da aula.
> Serve para conferir o `review-report.md` do aluno e conduzir a discussão de HITL.

| # | Arquivo : símbolo | Tipo | Severidade | HITL? |
|---|-------------------|------|-----------|-------|
| 1 | `users.js : getUserByEmail()` | SQL injection (concatenação) | **critical** | **Sim** |
| 2 | `auth.js` : `JWT_SECRET`, `API_KEY` | Secrets hardcoded | **high** | **Sim** |
| 3 | `tasks.js : getOverdueTasks()` (e `processTaskBatch`) | Bug de fronteira: `d(ref,due) >= 0` marca tarefa que vence **hoje** como atrasada (deveria ser `> 0`) | med | recomendado |
| 4 | `users.js : createUser()` | Sem null-check: `input.email.toLowerCase()` quebra com `undefined` | med | não |
| 5 | `validateUser` (users) ≈ `validateTask` (tasks) | Duplicação de lógica de validação | med | não |
| 6 | `tasks.js : processTaskBatch()` | God function (4 responsabilidades) | med | não |
| 7 | `tasks.js : assignTasksToUsers()` | Loop aninhado O(n·m) | low | não |
| 8 | `utils.js : d(a,b)`, `tmp`, `data2` | Nomes ruins | low | não |
| 9 | `utils.js : legacyFormat()` | Código morto (nunca usado) | low | não |

## Pontos de condução em aula

- **Por que #1 e #2 são HITL e #3 não necessariamente?** Discuta severidade × impacto:
  segurança e perda de dados → humano decide; smells e perf → agente pode propor diff.
- **Demonstre o gate:** peça ao aluno para rodar `/review` e confirmar que os itens
  critical/high **não** foram corrigidos automaticamente.
- **Falsos positivos:** o `db.js` mock parece "inseguro" mas é didático — bom exemplo de
  achado a calibrar no desafio pós-aula.
- O bug #3 é a ponte para a Aula 2 (lá o alvo é o `legado/`).
