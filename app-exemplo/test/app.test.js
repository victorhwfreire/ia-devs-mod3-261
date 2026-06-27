// Testes do app-exemplo (node:test nativo — sem dependências).
// Rode com:  npm test   (ou:  node --test app-exemplo/test)
//
// NOTA: esta suíte cobre apenas o caminho feliz. Ela passa toda verde —
// de propósito. Parte do exercício da Aula 1 é descobrir o que ela NÃO cobre.

const test = require("node:test");
const assert = require("node:assert");

const users = require("../src/users");
const tasks = require("../src/tasks");
const db = require("../src/db");

test("validateUser rejeita nome e e-mail inválidos", () => {
  const errs = users.validateUser({ name: "", email: "semarroba" });
  assert.strictEqual(errs.length, 2);
});

test("validateUser aceita usuário válido", () => {
  const errs = users.validateUser({ name: "Ana", email: "ana@cesar.org.br" });
  assert.strictEqual(errs.length, 0);
});

test("getTasksByOwner retorna tarefas do dono", () => {
  const t = tasks.getTasksByOwner(2);
  assert.ok(t.length >= 1);
  assert.ok(t.every((x) => x.owner === 2));
});

test("processTaskBatch conta total e concluídas", () => {
  const all = db.query("SELECT * FROM tasks");
  const r = tasks.processTaskBatch(all, "2026-06-27");
  assert.strictEqual(r.stats.total, all.length);
  assert.strictEqual(r.stats.done, 1);
});

test("getOverdueTasks marca tarefa claramente vencida", () => {
  const all = db.query("SELECT * FROM tasks");
  const overdue = tasks.getOverdueTasks(all, "2026-06-27");
  // #11 vence 2026-06-20 e não está concluída -> vencida
  assert.ok(overdue.some((t) => t.id === 11));
  // #12 vence 2026-07-09 -> não vencida
  assert.ok(!overdue.some((t) => t.id === 12));
});
