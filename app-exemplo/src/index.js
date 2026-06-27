// Ponto de entrada de demonstração.
// Roda um fluxo simples para você ver o app funcionando:
//   node app-exemplo/src/index.js

const db = require("./db");
const users = require("./users");
const tasks = require("./tasks");
const { formatUser, formatTask } = require("./utils");

function main() {
  console.log("=== Usuários ===");
  const all = db.query("SELECT * FROM users");
  all.forEach((u) => console.log(formatUser(u)));

  console.log("\n=== Busca por e-mail ===");
  const ana = users.getUserByEmail("ana@cesar.org.br");
  console.log(ana ? formatUser(ana) : "não encontrado");

  console.log("\n=== Lote de tarefas ===");
  const allTasks = db.query("SELECT * FROM tasks");
  const batch = tasks.processTaskBatch(allTasks, "2026-06-27");
  console.log("Stats:", JSON.stringify(batch.stats));

  console.log("\n=== Tarefas em atraso (ref 2026-06-27) ===");
  const overdue = tasks.getOverdueTasks(allTasks, "2026-06-27");
  overdue.forEach((t) => console.log(formatTask(t)));
}

if (require.main === module) {
  main();
}

module.exports = { main };
