# Revisão e HITL (detalhe sob demanda)

> Referenciado pelo `CLAUDE.md` via `@docs/revisao-e-hitl.md`.

## O que o agente faz sozinho
Ler, analisar, rodar testes, gerar relatórios, **propor** diffs de baixo risco.

## O que exige decisão humana (HITL)
- Achados de **segurança** (injeção, secrets, authz).
- Mudança de **comportamento** em `legado/`.
- Operações **destrutivas**: `git push --force`, `rm -rf`, `reset --hard`, editar `.env`,
  migrações/`drop table`. → Bloqueadas pelo hook `PreToolUse` (`scripts/block-destructive.sh`).
- **Escrita** em sistemas externos via MCP (criar issue/PR, alterar dados).

## Automação do seguro
Hook `PostToolUse` (`scripts/format.sh`) formata o código após edições.
