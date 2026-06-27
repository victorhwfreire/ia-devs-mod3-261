# legado — módulo de preços

> Código legado. Estilo antigo (`var`, callbacks, ifs aninhados, números mágicos).
> **Sem testes.** Mexa com cuidado — em legado, primeiro caracterize, depois mude.

## Rodar

```bash
npm run legado        # ou: node legado/demo.js
```

## O que faz

`calcularPedido(pedido, cb)` recebe um pedido e devolve `subtotal`, `desconto`,
`valorComDesconto`, `frete`, `imposto` e `total`.

## Regra de negócio (especificação oficial)

Esta é a especificação **correta** acordada com o time de produto:

1. **Desconto por faixa de valor** (sobre o subtotal):
   - **a partir de R$ 500** (inclusive) → **10%**
   - **a partir de R$ 1.000** (inclusive) → **15%**
   - **a partir de R$ 2.000** (inclusive) → **20%**
2. **Frete:** grátis para valor (com desconto) **a partir de R$ 1.000**; caso contrário,
   tabela por região (`FRETE`).
3. **Imposto:** 5% sobre o valor com desconto.
4. **Total:** valor com desconto + frete + imposto.

## ⚠️ Sintoma reportado (issue do "cliente")

> "Fizemos um pedido de **exatamente R$ 1.000** e o sistema aplicou só **10%** de desconto,
> não os 15% que a tabela promete a partir de R$ 1.000. O mesmo acontece com pedidos
> de R$ 500 (vêm com 0%)."

> 🎯 **Aula 2:** mapeie o módulo, **reproduza** o sintoma, escreva **testes de
> caracterização** do comportamento atual, encontre a **causa-raiz** e **proponha** a
> correção. Aplicar a mudança passa por **aprovação humana** (HITL).
