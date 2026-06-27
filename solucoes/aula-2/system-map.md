# Mapa do Sistema — `legado/`

> Gerado por `/map-system legado/` (subagent `system-mapper`). Exemplo de referência.

## Visão geral

Módulo de **cálculo de pedido**: dado um pedido (itens + região), calcula subtotal,
desconto por faixa de valor, frete (grátis acima de um limite, senão tabela por região),
imposto e total. Estilo legado: `var`, callback de retorno, ifs aninhados, números mágicos,
**sem testes**.

## Módulos

| Arquivo | Responsabilidade |
|---------|------------------|
| `legado/precos.js` | `calcularPedido(pedido, cb)` + tabela `FRETE` |
| `legado/demo.js` | Demonstração via 3 pedidos de exemplo |

## Fluxo principal

```mermaid
flowchart TD
    A[pedido: itens + regiao] --> B[soma subtotal]
    B --> C{faixa de valor}
    C -->|> 2000| D1[desconto 20%]
    C -->|> 1000| D2[desconto 15%]
    C -->|> 500| D3[desconto 10%]
    C -->|senão| D4[desconto 0%]
    D1 & D2 & D3 & D4 --> E[valorComDesconto]
    E --> F{valorComDesconto > 1000?}
    F -->|sim| G[frete 0]
    F -->|não| H[frete por regiao FRETE]
    G & H --> I[imposto = 5% do valorComDesconto]
    I --> J[total = valorComDesconto + frete + imposto]
    J --> K[callback null, resultado]
```

## Pontos de risco (priorizado)

1. **🔴 Fronteiras de faixa com `>`** — as comparações de desconto usam `>` (estritamente
   maior), mas a regra de negócio é "**a partir de**" (inclusive). Suspeito de bug nas
   bordas exatas (R$ 500 / 1.000 / 2.000). **Alvo da investigação.**
2. **🟠 Efeito cascata no frete** — frete grátis depende de `valorComDesconto`, que depende
   do desconto. Um desconto errado propaga para o frete.
3. **🟠 Sem arredondamento monetário** — `imposto`/`total` em float sem normalizar 2 casas.
4. **🟡 Números mágicos** — `0.05`, limites `500/1000/2000`, `FRETE` fixo, fallback `15`.
5. **🟡 Sem testes** — qualquer mudança é cega até criarmos caracterização.
