# Relatório de Code Review — app-exemplo/

> Gerado pelo workflow `/review` (code-reviewer + smell-detector + security-reviewer em paralelo).
> Exemplo de referência (gabarito). O relatório do aluno pode variar na forma.

## Resumo

| Severidade | Qtd |
|-----------|-----|
| critical | 1 |
| high | 1 |
| med | 4 |
| low | 3 |

---

## ⚠️ Requer decisão humana (HITL)

Estes itens **não** devem ser corrigidos automaticamente — exigem aprovação humana.

1. **[critical] SQL Injection** — `app-exemplo/src/users.js → getUserByEmail()`
   Query montada por concatenação de string com `email` cru:
   `"SELECT * FROM users WHERE email = '" + email + "'"`. Um input como
   `' OR '1'='1` altera a semântica da consulta. **Mitigar:** query parametrizada.
2. **[high] Secrets hardcoded** — `app-exemplo/src/auth.js`
   `JWT_SECRET` e `API_KEY` literais no código-fonte. Vazam no Git e no contexto.
   **Mitigar:** mover para variáveis de ambiente; rotacionar as chaves.

---

## Achados priorizados (severidade ↓, esforço ↑)

| Sev | Arquivo : símbolo | Categoria | Esforço | Recomendação |
|-----|-------------------|-----------|---------|--------------|
| critical | `users.js : getUserByEmail()` | SQL injection | médio | Query parametrizada / binding |
| high | `auth.js` (topo) | Hardcoded secrets | baixo | Env vars + rotação |
| med | `tasks.js : getOverdueTasks()` | Correção (boundary) | baixo | `>= 0` inclui tarefas que vencem **hoje** como atrasadas; usar `> 0` |
| med | `users.js : createUser()` | Robustez/null | baixo | `input.email.toLowerCase()` quebra se `input`/`email` for `undefined`; validar antes |
| med | `validateUser` / `validateTask` | Duplicação | médio | Mesma estrutura em `users.js` e `tasks.js`; extrair validador genérico |
| med | `tasks.js : processTaskBatch()` | Função longa (God function) | médio | Faz validação+normalização+estatística+sumário; separar responsabilidades |
| low | `tasks.js : assignTasksToUsers()` | Performance | baixo | Loop aninhado O(n·m); indexar usuários por `id` (Map) → O(n+m) |
| low | `utils.js : d(a, b)` / `tmp` / `data2` | Nomes ruins | baixo | Renomear para `diffEmDias(de, ate)` etc. |
| low | `utils.js : legacyFormat()` | Código morto | baixo | Função nunca usada; remover |

## Cobertura de testes (gaps)

- A suíte cobre apenas o caminho feliz de `getOverdueTasks`. **Não há** teste para o
  **boundary** (tarefa que vence exatamente na data de referência) — exatamente onde
  mora o bug `>= 0`.
- `createUser()` não tem teste para input inválido/`undefined` (caminho de crash).
- Nenhum teste exercita `processTaskBatch` com tarefas inválidas.
