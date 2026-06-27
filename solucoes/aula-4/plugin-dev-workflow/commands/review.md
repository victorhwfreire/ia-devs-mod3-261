---
description: (plugin dev-workflow) Revisão multiagente do alvo; gera review-report.md com gate de HITL.
allowed-tools: Read, Grep, Glob, Task, Write
---

Revise **$ARGUMENTS** (ou o diff atual) disparando em paralelo os agents do plugin:
`code-reviewer`, `smell-detector`, `security-reviewer`. Consolide em `review-report.md`
ordenado por severidade × esforço; itens `high`/`critical` vão para "Requer decisão humana"
e **não** são corrigidos automaticamente.
