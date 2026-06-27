# `.claude/commands/` — seus slash commands

Esta pasta começa **vazia de propósito**. Aqui você cria seus **slash commands**
(rotinas reutilizáveis acionadas por `/nome`) ao longo do módulo.

Cada comando é um arquivo Markdown; o nome do arquivo vira o comando
(`review.md` → `/review`). Suporta frontmatter (`description`, `allowed-tools`),
argumentos (`$ARGUMENTS`, `$1`...), referência a arquivos com `@` e shell com `!`.

- **Aula 1:** `/review` (orquestra os subagents de review em paralelo)
- **Aula 2:** `/debug`, `/map-system`
- **Aula 3:** `/pr-ready`, `/fix-and-test`

Gabaritos nas respectivas pastas de `solucoes/`.
