# `.claude/agents/` — seus subagents

Esta pasta começa **vazia de propósito**. Aqui você cria seus **subagents**
(especialistas com contexto, prompt e ferramentas próprios) ao longo das aulas 1 e 2.

Cada subagent é um arquivo Markdown com frontmatter, por exemplo:

```markdown
---
name: code-reviewer
description: Revisa diffs em busca de bugs, smells e problemas de qualidade.
tools: Read, Grep, Glob
model: sonnet
---

(prompt do especialista aqui)
```

- **Aula 1:** `code-reviewer`, `smell-detector`, `security-reviewer`
- **Aula 2:** `system-mapper`, `bug-reproducer`, `root-cause-analyst`

Gabaritos em `solucoes/aula-1/.claude/agents/` e `solucoes/aula-2/.claude/agents/`.
Docs: https://code.claude.com/docs/en/sub-agents
