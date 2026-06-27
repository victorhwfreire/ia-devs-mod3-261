# Glossário operacional do Claude Code

| Conceito | O que é | Onde mora | Quando usar |
|----------|---------|-----------|-------------|
| `CLAUDE.md` | Memória de projeto carregada a cada sessão | raiz, `~/.claude/`, `CLAUDE.local.md` | Fatos persistentes que o agente não infere do código |
| `AGENTS.md` | Padrão multiferramenta de instruções | raiz do repo | Convenções, comandos build/test, limites |
| Slash command | Comando `/nome` em Markdown | `.claude/commands/*.md` | Encapsular uma rotina repetida |
| Subagent | Especialista com contexto/ferramentas próprios | `.claude/agents/*.md` | Delegar uma dimensão e isolar contexto |
| Skill | Instruções + scripts sob demanda | `.claude/skills/<n>/SKILL.md` | Procedimento que o modelo deve saber executar |
| Hook | Comando shell em eventos | `.claude/settings.json` | Automatizar/bloquear ações (HITL, lint) |
| Plugin | Pacote de commands/agents/skills/hooks/MCP | marketplace | Distribuir um conjunto coeso |
| MCP server | Acesso a sistemas externos via protocolo aberto | `.mcp.json` | GitHub, DB, APIs |
| Modos de permissão | `default`/`acceptEdits`/`plan`/`bypassPermissions` | sessão | Calibrar autonomia vs. HITL |
| Headless | Execução não-interativa (`claude -p`) | CLI/CI | Rodar agentes em pipelines |

**Mental model:** Skill = receita · MCP = encanamento · Subagent = especialista · Hook = sensor/válvula · Plugin = cozinha inteira.

Docs oficiais: https://code.claude.com/docs
