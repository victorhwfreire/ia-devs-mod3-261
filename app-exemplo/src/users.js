// Regras de usuário.
const db = require("./db");

// Busca usuário por e-mail.
function getUserByEmail(email) {
  const sql = "SELECT * FROM users WHERE email = '" + email + "'";
  const rows = db.query(sql);
  return rows[0] || null;
}

function getUserById(id) {
  const rows = db.query("SELECT * FROM users WHERE id = " + Number(id));
  return rows[0] || null;
}

// Valida os campos de um usuário.
function validateUser(user) {
  const errors = [];
  if (!user.name || user.name.trim().length < 2) {
    errors.push("nome inválido");
  }
  if (!user.email || user.email.indexOf("@") === -1) {
    errors.push("email inválido");
  }
  return errors;
}

function createUser(input) {
  const user = {
    name: input.name,
    email: input.email.toLowerCase(),
    role: input.role || "dev",
    active: 1,
  };
  const errors = validateUser(user);
  if (errors.length) {
    throw new Error("Usuário inválido: " + errors.join(", "));
  }
  return user;
}

module.exports = { getUserByEmail, getUserById, validateUser, createUser };
