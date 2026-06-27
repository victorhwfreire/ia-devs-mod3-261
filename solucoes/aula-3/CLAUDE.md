# CLAUDE.md — ia-para-devs-mod3

Projeto didático (Módulo 3). App de tarefas/usuários em `app-exemplo/` e um módulo de
preços legado em `legado/`. JavaScript + Node, sem framework.

## Comandos
- `npm start` — roda o app-exemplo.
- `npm test` — testes do app (node:test).
- `npm run legado` — roda o módulo legado.
- `npm run test:legado` — testes do legado (caracterização).

## Estrutura que importa
- `app-exemplo/src/` — código do app (db, auth, users, tasks, utils).
- `legado/` — código legado de preços. **Frágil, sem testes.**
- `.claude/` — agents, commands e skills do projeto.

## Convenções
- 2 espaços, ponto e vírgula, aspas duplas, `const`/`let` (nunca `var` em código novo).
- Comentários em PT-BR, só quando agregam.
- Conventional commits (`feat:`, `fix:`, `refactor:`, `test:`...).

## Limites (importante)
- **Não** altere `legado/` sem antes escrever testes de caracterização.
- **Não** commite secrets. Chaves vêm de variáveis de ambiente.
- Achados de segurança e mudanças destrutivas → **decisão humana** (ver hooks).

## Detalhe sob demanda
- Arquitetura e fluxos: @docs/arquitetura.md
- Política de testes: @docs/testes.md
- Política de revisão e HITL: @docs/revisao-e-hitl.md
