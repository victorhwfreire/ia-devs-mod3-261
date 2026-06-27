# Gabarito — Aula 4 (Agents, skills, plugins e MCPs)

Referência do instrutor. Liberar após a aula.

Conteúdo:
- `.claude/skills/gerar-changelog/` — skill de exemplo (`SKILL.md` + `scripts/changelog.sh`).
- `.mcp.json` — config MCP (filesystem + github via env var).
- `plugin-dev-workflow/` — projeto integrador: manifesto + estrutura + exemplos bundled.
- `avaliacao-agent-skill-plugin-mcp.md` — matriz de decisão preenchida.

## Pontos de condução
- Comece pela **teoria aplicada** (a tabela do mental model). Use exemplos concretos.
- Skill **não** acessa rede sozinha; MCP é quem conecta. Plugin empacota; subagent isola.
- Mostre a **superfície de risco** de plugins/MCP de terceiros (executam código).
- Feche com o **plugin integrador**: o aluno empacota o que construiu nas aulas 1–3.

## Testar a skill (script)
```bash
bash solucoes/aula-4/.claude/skills/gerar-changelog/scripts/changelog.sh
```
(Funciona dentro de um repositório git com commits.)
