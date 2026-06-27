# Plugin `dev-workflow` (projeto integrador)

Empacota, num único pacote instalável, os artefatos construídos nas aulas 1–3:

| Tipo | Itens |
|------|-------|
| Commands | `/review`, `/debug`, `/map-system`, `/pr-ready`, `/fix-and-test` |
| Agents | `code-reviewer`, `smell-detector`, `security-reviewer`, `system-mapper`, `bug-reproducer`, `root-cause-analyst` |
| Skills | `gerar-changelog` |
| Hooks | `PreToolUse` (bloqueio destrutivo / HITL), `PostToolUse` (formatação) |

## Estrutura

```
plugin-dev-workflow/
├── .claude-plugin/
│   └── plugin.json        # manifesto
├── commands/              # slash commands
├── agents/                # subagents
├── skills/                # skills
└── hooks/                 # (opcional) hooks empacotados
```

> Esta pasta traz exemplos representativos (`commands/review.md`, `agents/code-reviewer.md`).
> No projeto integrador, **copie aqui todos** os seus artefatos das aulas 1–3.

## Instalação (resumo)

1. Coloque o plugin num marketplace local ou repositório.
2. Adicione o marketplace e instale com `/plugin` no Claude Code.
3. Confirme que os comandos (`/review`, `/debug`...) aparecem.

> Consulte a documentação oficial de plugins para o passo a passo da sua versão do Claude Code:
> https://code.claude.com/docs/en/features-overview

## ⚠️ Segurança
Um plugin pode trazer **hooks e servidores MCP que executam código**. Antes de instalar
qualquer plugin de terceiros, **revise o que ele contém**. Este plugin inclui um hook de
bloqueio (HITL) — entenda-o antes de habilitar.
