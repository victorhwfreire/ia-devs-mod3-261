# `.claude/skills/` — suas skills

Esta pasta começa **vazia de propósito**. Na **Aula 4** você cria sua primeira **skill**.

Uma skill é uma pasta com um `SKILL.md` (instruções + scripts opcionais), acionada
sob demanda pelo modelo (*progressive disclosure* — custa ~30–50 tokens até ser usada):

```
.claude/skills/
└── gerar-changelog/
    ├── SKILL.md
    └── scripts/...
```

Gabarito em `solucoes/aula-4/.claude/skills/gerar-changelog/`.
Diferença entre skill, subagent, plugin e MCP: veja `exercicios/aula-4-agents-skills-mcp/`.
