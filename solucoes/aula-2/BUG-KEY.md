# 🔑 Carta de respostas do instrutor — bug do `legado/`

> Uso interno. Liberar à turma após a aula.

## Bug primário

- **Local:** `legado/precos.js → calcularPedido()`, bloco de desconto.
- **Causa:** faixas usam `>` (estrito) em vez de `>=`; a regra é "a partir de" (inclusive).
- **Efeito:** valores exatos de borda caem na faixa inferior.
  - R$ 500 → 0% (deveria 10%)
  - R$ 1.000 → 10% (deveria 15%)
  - R$ 2.000 → 15% (deveria 20%)
- **Fix:** trocar os três `>` por `>=`.

## Smells secundários (bons para discussão, não são "o bug")

- Sem arredondamento monetário (float em `imposto`/`total`).
- Números mágicos (`0.05`, limites, `FRETE`, fallback `15`).
- `var` + callback + função única longa; sem testes.
- Efeito cascata: o frete grátis depende do `valorComDesconto`, logo do desconto.

## Condução em aula

- Reforce a ordem correta: **mapear → reproduzir → caracterizar → causa-raiz → propor → (HITL) aplicar**.
- Os testes de caracterização (`precos.caracterizacao.test.js`) passam **antes** da
  correção documentando o estado atual. Depois do fix, as 3 asserções 🐞 viram
  0.10 / 0.15 / 0.20.
- Mostre o gate: o agente **propõe** o diff em `root-cause.md`, mas **não aplica** sozinho.
