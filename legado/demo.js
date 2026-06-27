// Demonstracao rapida do modulo de precos.
//   node legado/demo.js
var precos = require("./precos");

var pedidos = [
  {
    nome: "Pedido exatamente R$ 500",
    itens: [{ preco: 250, qtd: 2 }],
    regiao: "SUDESTE",
  },
  {
    nome: "Pedido R$ 1000 cravado",
    itens: [{ preco: 500, qtd: 2 }],
    regiao: "NORDESTE",
  },
  {
    nome: "Pedido R$ 1200",
    itens: [{ preco: 600, qtd: 2 }],
    regiao: "SUL",
  },
];

pedidos.forEach(function (p) {
  precos.calcularPedido(p, function (err, r) {
    if (err) {
      console.log(p.nome, "-> ERRO:", err.message);
      return;
    }
    console.log(
      p.nome,
      "-> subtotal:",
      r.subtotal,
      "| desconto:",
      r.desconto * 100 + "%",
      "| total:",
      r.total.toFixed(2)
    );
  });
});
