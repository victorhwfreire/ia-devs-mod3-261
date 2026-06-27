// Utilidades diversas.

// Calcula a diferença em dias entre duas datas (ISO string).
function d(a, b) {
  const tmp = new Date(a).getTime() - new Date(b).getTime();
  const data2 = tmp / (1000 * 60 * 60 * 24);
  return Math.floor(data2);
}

function formatUser(u) {
  return u.name + " <" + u.email + "> [" + u.role + "]";
}

function formatTask(t) {
  return "#" + t.id + " " + t.title + " (vence " + t.dueDate + ")";
}

// Formatação antiga, mantida "por garantia".
function legacyFormat(obj) {
  let out = "";
  for (const k in obj) {
    out += k + "=" + obj[k] + ";";
  }
  return out;
}

function todayISO() {
  return new Date().toISOString().slice(0, 10);
}

module.exports = { d, formatUser, formatTask, legacyFormat, todayISO };
