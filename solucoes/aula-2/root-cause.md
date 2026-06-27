# Análise de Causa-Raiz — desconto incorreto nas bordas de faixa

> Gerado por `/debug` (bug-reproducer + root-cause-analyst). Exemplo de referência.

## Sintoma

Pedido de **exatamente R$ 1.000** recebe **10%** de desconto, mas a tabela promete **15%**
"a partir de R$ 1.000". O mesmo nas outras bordas (R$ 500 → 0%; R$ 2.000 → 15%).

## Caso reprodutível

```bash
node --test solucoes/aula-2/precos.caracterizacao.test.js
```

Evidência (estado atual):

| Subtotal | Desconto observado | Esperado (spec) |
|----------|--------------------|-----------------|
| R$ 500 | 0% | 10% |
| R$ 1.000 | 10% | 15% |
| R$ 2.000 | 15% | 20% |

## Hipóteses testadas

- ❌ **Erro de soma do subtotal.** Refutada: `subtotal` bate (500, 1000, 2000).
- ❌ **Tabela de faixas trocada.** Refutada: os percentuais (10/15/20) estão certos.
- ✅ **Operador de comparação errado nas faixas.** Confirmada: as condições usam `>`
  (estritamente maior), então o valor **exato** da borda cai na faixa **inferior**.

## Causa-raiz

`legado/precos.js → calcularPedido()`, bloco de desconto:

```js
if (subtotal > 2000)      { desconto = 0.2;  }
else if (subtotal > 1000) { desconto = 0.15; }
else if (subtotal > 500)  { desconto = 0.1;  }
else                      { desconto = 0;    }
```

A regra é "**a partir de**" (inclusive) → deve ser `>=`. Com `>`, R$ 1.000 não satisfaz
`> 1000` e cai em `> 500` (10%).

## Correção proposta (NÃO aplicada — HITL)

Trocar os três `>` por `>=`:

```js
if (subtotal >= 2000)      { desconto = 0.2;  }
else if (subtotal >= 1000) { desconto = 0.15; }
else if (subtotal >= 500)  { desconto = 0.1;  }
else                       { desconto = 0;    }
```

- **Risco:** baixo e localizado; afeta apenas valores exatos de borda. Efeito cascata
  benigno no frete (mais pedidos passam de R$ 1.000 com desconto → frete grátis).
- **Plano de verificação:** após aprovação, atualizar as 3 asserções 🐞 do teste de
  caracterização para os valores corretos (0.10 / 0.15 / 0.20) e rodar
  `npm run test:legado` (deve ficar verde com o novo comportamento).

> ⚠️ Aplicar a mudança requer **aprovação humana** (mudança de comportamento em legado).
