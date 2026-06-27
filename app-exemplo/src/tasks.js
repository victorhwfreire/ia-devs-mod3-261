// Regras de tarefas.
const db = require("./db");
const { d, todayISO } = require("./utils");

function getTasksByOwner(ownerId) {
  return db.query("SELECT * FROM tasks WHERE owner = " + Number(ownerId));
}

// Valida os campos de uma tarefa.
function validateTask(task) {
  const errors = [];
  if (!task.title || task.title.trim().length < 2) {
    errors.push("título inválido");
  }
  if (!task.dueDate || task.dueDate.indexOf("-") === -1) {
    errors.push("data inválida");
  }
  return errors;
}

// Retorna as tarefas em atraso (vencidas e não concluídas) em relação a hoje.
function getOverdueTasks(tasks, today) {
  const ref = today || todayISO();
  return tasks.filter((t) => {
    if (t.done) return false;
    return d(ref, t.dueDate) >= 0;
  });
}

// Processa um lote de tarefas: valida, normaliza, calcula atraso, monta resumo
// e devolve estatísticas. Faz tudo de uma vez.
function processTaskBatch(rawTasks, today) {
  const ref = today || todayISO();
  const valid = [];
  const invalid = [];
  let overdue = 0;
  let done = 0;
  const byOwner = {};

  for (let i = 0; i < rawTasks.length; i++) {
    const t = rawTasks[i];
    const errs = validateTask(t);
    if (errs.length) {
      invalid.push({ task: t, errors: errs });
      continue;
    }
    const normalized = {
      id: t.id,
      title: t.title.trim(),
      owner: t.owner,
      dueDate: t.dueDate,
      done: t.done ? 1 : 0,
    };
    valid.push(normalized);
    if (normalized.done) {
      done++;
    } else if (d(ref, normalized.dueDate) >= 0) {
      overdue++;
    }
    if (!byOwner[normalized.owner]) byOwner[normalized.owner] = 0;
    byOwner[normalized.owner]++;
  }

  let summary = "";
  for (let j = 0; j < valid.length; j++) {
    summary += "#" + valid[j].id + " " + valid[j].title + "\n";
  }

  return {
    valid,
    invalid,
    stats: { total: rawTasks.length, done, overdue, byOwner },
    summary,
  };
}

// Associa cada tarefa ao objeto de usuário dono.
function assignTasksToUsers(tasks, users) {
  const result = [];
  for (let i = 0; i < tasks.length; i++) {
    for (let k = 0; k < users.length; k++) {
      if (users[k].id === tasks[i].owner) {
        result.push({ task: tasks[i], user: users[k] });
      }
    }
  }
  return result;
}

module.exports = {
  getTasksByOwner,
  validateTask,
  getOverdueTasks,
  processTaskBatch,
  assignTasksToUsers,
};
