# Política de testes (detalhe sob demanda)

> Referenciado pelo `CLAUDE.md` via `@docs/testes.md`.

- Framework: `node:test` nativo (sem dependências). Arquivos `*.test.js`.
- App: `npm test` → `app-exemplo/test/**/*.test.js`.
- Legado: `npm run test:legado` → `legado/**/*.test.js`.
- **Legado é caracterização-primeiro:** antes de mudar comportamento, escreva testes que
  capturem o comportamento atual; só então altere e atualize as asserções.
- Teste boundary e caminhos de erro, não só o caminho feliz.
