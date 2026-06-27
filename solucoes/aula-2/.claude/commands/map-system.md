---
description: Mapeia um módulo/diretório e gera system-map.md (módulos, fluxos, riscos) com diagrama Mermaid.
allowed-tools: Read, Grep, Glob, Task, Write
---

Mapeie o alvo: **$ARGUMENTS** (ex.: `legado/`).

Delegue ao subagent `system-mapper` e escreva o resultado em `system-map.md`, contendo:
visão geral, tabela de módulos, **diagrama Mermaid** do fluxo principal e lista priorizada
de pontos de risco.

Não altere código — este comando só lê e descreve.
