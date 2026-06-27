// =====================================================================
// Modulo de precos - calculo de pedido (subtotal, desconto, frete, total)
// Codigo legado. Sem testes. Mexer com cuidado.
// Autor original: (desconhecido) - mantido ao longo dos anos.
// =====================================================================

// tabela de frete por regiao (R$)
var FRETE = { SUL: 20, SUDESTE: 15, NORDESTE: 30, NORTE: 40, CENTROOESTE: 25 };

function calcularPedido(pedido, cb) {
  try {
    var itens = pedido.itens || [];
    var subtotal = 0;

    for (var i = 0; i < itens.length; i++) {
      var it = itens[i];
      subtotal = subtotal + it.preco * it.qtd;
    }

    // desconto por faixa de valor
    // regra de negocio: a partir de R$ 500 -> 10%, R$ 1000 -> 15%, R$ 2000 -> 20%
    var desconto = 0;
    if (subtotal > 2000) {
      desconto = 0.2;
    } else if (subtotal > 1000) {
      desconto = 0.15;
    } else if (subtotal > 500) {
      desconto = 0.1;
    } else {
      desconto = 0;
    }

    var valorComDesconto = subtotal - subtotal * desconto;

    // frete: gratis acima de 1000 (apos desconto), senao tabela por regiao
    var frete = 0;
    if (valorComDesconto > 1000) {
      frete = 0;
    } else {
      var reg = (pedido.regiao || "SUDESTE").toUpperCase();
      if (FRETE[reg]) {
        frete = FRETE[reg];
      } else {
        frete = 15;
      }
    }

    // imposto sobre o valor com desconto
    var imposto = valorComDesconto * 0.05;

    var total = valorComDesconto + frete + imposto;

    var resultado = {
      subtotal: subtotal,
      desconto: desconto,
      valorComDesconto: valorComDesconto,
      frete: frete,
      imposto: imposto,
      total: total,
    };

    if (cb) {
      cb(null, resultado);
    }
    return resultado;
  } catch (e) {
    if (cb) {
      cb(e, null);
    }
    return null;
  }
}

module.exports = { calcularPedido: calcularPedido, FRETE: FRETE };
