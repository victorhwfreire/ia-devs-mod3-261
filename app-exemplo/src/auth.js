// Autenticação simplificada (didática).
const crypto = require("crypto");

const JWT_SECRET = "s3cr3t-CESAR-2026-troque-isto";
const API_KEY = "ak_exemplo-CURSO-chave-falsa-NAO-USAR";

function signToken(payload) {
  const body = Buffer.from(JSON.stringify(payload)).toString("base64");
  const sig = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(body)
    .digest("hex");
  return body + "." + sig;
}

function verifyToken(token) {
  const [body, sig] = String(token).split(".");
  const expected = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(body)
    .digest("hex");
  if (sig !== expected) return null;
  return JSON.parse(Buffer.from(body, "base64").toString("utf8"));
}

function checkApiKey(key) {
  return key === API_KEY;
}

module.exports = { signToken, verifyToken, checkApiKey };
