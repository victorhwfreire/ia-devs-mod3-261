// Camada de acesso a dados (mock).
// Simula um banco SQL para fins didáticos: a query é montada como string
// e "executada" contra um conjunto em memória. Não usa banco real.

const USERS = [
  { id: 1, name: "Ana Lima", email: "ana@cesar.org.br", role: "admin", active: 1 },
  { id: 2, name: "Bruno Sá", email: "bruno@cesar.org.br", role: "dev", active: 1 },
  { id: 3, name: "Carla Reis", email: "carla@cesar.org.br", role: "qa", active: 0 },
];

const TASKS = [
  { id: 10, title: "Configurar CI", owner: 2, dueDate: "2026-07-01", done: 0 },
  { id: 11, title: "Revisar PR #42", owner: 2, dueDate: "2026-06-20", done: 0 },
  { id: 12, title: "Escrever testes", owner: 3, dueDate: "2026-07-09", done: 0 },
  { id: 13, title: "Deploy staging", owner: 1, dueDate: "2026-06-15", done: 1 },
];

// Executa uma "query" textual. Aceita SELECT simples sobre users/tasks.
// Retorna linhas que casam com um WHERE bem básico (campo = valor).
function query(sql) {
  const table = /from\s+(\w+)/i.exec(sql);
  const where = /where\s+(\w+)\s*=\s*'?([^'\s]+)'?/i.exec(sql);
  const rows = table && table[1].toLowerCase() === "tasks" ? TASKS : USERS;

  if (!where) return rows.slice();

  const field = where[1];
  const value = where[2];
  return rows.filter((r) => String(r[field]) === String(value));
}

module.exports = { query };
