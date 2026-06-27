# Aula 1 — Code review, smells e qualidade com IA

**Objetivo:** construir um **workflow de code review multiagente** no Claude Code que
encontra smells, problemas de qualidade e riscos de segurança no `app-exemplo/`,
produzindo **relatório + checklists** como artefatos. HITL só em achados graves.

> 🧱 **Regra do módulo:** nada de chat. Tudo vira arquivo versionado.

---

## Pré-requisitos

- `npm start` e `npm test` rodando (veja o README da raiz).
- Claude Code aberto na raiz do repo.

---

## Passo 1 — Crie os subagents (enxame paralelo)

Em `.claude/agents/`, crie **três** especialistas, cada um com escopo de ferramentas:

1. **`code-reviewer.md`** — correção, smells, manutenibilidade. `tools: Read, Grep, Glob`.
2. **`smell-detector.md`** — foco em *code smells* (duplicação, função longa, acoplamento, nomes, código morto).
3. **`security-reviewer.md`** — injeção, authz, secrets, validação de entrada.

Cada um deve: classificar achados por **severidade** (`low/med/high/critical`) e
**esforço** de correção, e **não corrigir nada** — apenas relatar.

> 💡 Por que três agentes e não um prompt? Foco + contexto isolado por dimensão.
> A tendência 2026 é justamente **enxames paralelos** capturando mais que uma passada única.

## Passo 2 — Crie o comando `/review`

Em `.claude/commands/review.md`, escreva um comando que:

- recebe um alvo em `$ARGUMENTS` (um caminho, uma branch, ou o diff atual);
- **dispara os três subagents em paralelo** (fan-out);
- **consolida** os achados em `review-report.md`, ordenados por **severidade × esforço**;
- coloca itens `high`/`critical` numa seção **"Requer decisão humana"**.

## Passo 3 — Rode e gere os artefatos

```
/review app-exemplo/
```

Confira o `review-report.md` gerado. Ele deve encontrar problemas reais do `app-exemplo`
(há smells, um problema de segurança sério e ao menos um bug de correção escondido).

## Passo 4 — Configure o gate de HITL

Garanta que o workflow **não corrige** achados `high`/`critical` sozinho. Eles vão para a
seção "Requer decisão humana" e esperam você decidir. (Opcional avançado: um hook
`PreToolUse` que bloqueia edição de `auth.js` sem aprovação — antecipa a Aula 3.)

## Passo 5 — Produza os checklists (outputs oficiais)

Peça aos agentes para destilar o aprendizado em dois artefatos reutilizáveis:

- `review-checklist.md` — **Checklist de revisão com IA**
- `security-privacy-checklist.md` — **Checklist de segurança e privacidade**

---

## Entregáveis (commit)

- [ ] `.claude/agents/code-reviewer.md`, `smell-detector.md`, `security-reviewer.md`
- [ ] `.claude/commands/review.md`
- [ ] `review-report.md` (gerado, com achados priorizados e seção de HITL)
- [ ] `review-checklist.md`
- [ ] `security-privacy-checklist.md`

## Critérios de avaliação

- [ ] Os 3 subagents existem e têm escopo de ferramentas definido.
- [ ] `/review` roda os agentes **em paralelo** e consolida um relatório.
- [ ] Achados **priorizados** (impacto × esforço) e **classificados por severidade**.
- [ ] Existe um **gate de HITL** para `high`/`critical`.
- [ ] Os dois checklists foram gerados e versionados.

## Desafio pós-aula

Rode `/review` em um segundo alvo (ex.: só `app-exemplo/src/tasks.js`), compare os
relatórios e **ajuste os prompts** dos subagents para reduzir falsos positivos.
Commite a v2 dos agentes + um `CHANGELOG.md` curto explicando o que mudou e por quê.

> Gabarito liberado **após** a aula em `solucoes/aula-1/`.
