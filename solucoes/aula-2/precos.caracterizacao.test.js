// Testes de CARACTERIZAÇÃO do módulo legado (gabarito da Aula 2).
// Objetivo: "fotografar" o comportamento ATUAL — inclusive o errado — antes de mudar.
// Estes testes PASSAM contra o código atual de propósito.
//
// As linhas marcadas com 🐞 documentam o BUG (faixa de desconto com `>` em vez de `>=`).
// Depois de corrigir (com aprovação humana), troque as asserções 🐞 pelo valor correto
// indicado no comentário e rode de novo.
//
// Rodar:  node --test solucoes/aula-2/precos.caracterizacao.test.js

const test = require("node:test");
const assert = require("node:assert");
const { calcularPedido } = require("../../legado/precos");

function pedido(valorUnit, qtd, regiao) {
  return calcularPedido({ itens: [{ preco: valorUnit, qtd }], regiao });
}

test("R$ 400 (abaixo da 1a faixa) -> 0% de desconto", () => {
  assert.strictEqual(pedido(400, 1, "SUDESTE").desconto, 0);
});

test("🐞 R$ 500 cravado -> ATUAL 0% (correto deveria ser 10%)", () => {
  assert.strictEqual(pedido(250, 2, "SUDESTE").desconto, 0); // correto: 0.10
});

test("R$ 600 -> 10%", () => {
  assert.strictEqual(pedido(600, 1, "SUDESTE").desconto, 0.1);
});

test("🐞 R$ 1000 cravado -> ATUAL 10% (correto deveria ser 15%)", () => {
  assert.strictEqual(pedido(500, 2, "NORDESTE").desconto, 0.1); // correto: 0.15
});

test("R$ 1200 -> 15% e frete grátis", () => {
  const r = pedido(600, 2, "SUL");
  assert.strictEqual(r.desconto, 0.15);
  assert.strictEqual(r.frete, 0);
  assert.strictEqual(Number(r.total.toFixed(2)), 1071);
});

test("🐞 R$ 2000 cravado -> ATUAL 15% (correto deveria ser 20%)", () => {
  assert.strictEqual(pedido(1000, 2, "SUDESTE").desconto, 0.15); // correto: 0.20
});

test("R$ 2500 -> 20%", () => {
  assert.strictEqual(pedido(1250, 2, "SUDESTE").desconto, 0.2);
});

test("total do pedido R$ 1000 NORDESTE (estado atual) = 975.00", () => {
  // vcd = 1000 - 10% = 900; frete NORDESTE = 30 (900 <= 1000); imposto = 45; total = 975
  assert.strictEqual(Number(pedido(500, 2, "NORDESTE").total.toFixed(2)), 975);
});
