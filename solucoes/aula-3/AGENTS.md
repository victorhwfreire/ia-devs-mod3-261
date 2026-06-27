# AGENTS.md — ia-para-devs-mod3

Instruções para agentes de IA (interoperável entre ferramentas).

## Comandos
- Instalar deps: não há (zero-dependência; MCP opcional via `npx`).
- Rodar app: `npm start`
- Testes do app: `npm test`
- Testes do legado: `npm run test:legado`

## Convenções
- JavaScript (CommonJS), Node ≥ 18, sem framework.
- 2 espaços, ponto e vírgula, aspas duplas, `const`/`let`.
- Testes com `node:test` nativo, arquivos `*.test.js`.

## Limites
- `legado/` é frágil e sem testes: caracterize antes de mudar; mudança de comportamento
  exige aprovação humana.
- Nunca commitar secrets; usar variáveis de ambiente.
- Operações destrutivas (`rm -rf`, `git push --force`, editar `.env`) são bloqueadas por hook.
