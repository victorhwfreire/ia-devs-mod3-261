# Arquitetura (detalhe sob demanda)

> Referenciado pelo `CLAUDE.md` via `@docs/arquitetura.md`. Carregado só quando relevante.

## app-exemplo
Serviço de tarefas/usuários. Camadas:
- `db.js` — acesso a dados (mock que simula SQL sobre dados em memória).
- `users.js` / `tasks.js` — regras de domínio.
- `auth.js` — token e API key.
- `utils.js` — datas e formatação.
- `index.js` — composição/demo.

## legado
`calcularPedido(pedido, cb)` → subtotal → desconto por faixa → frete → imposto → total.
Estilo legado (var/callback). Sem testes próprios além da caracterização criada na Aula 2.
