# Aula 2 — Código legado, debugging e entendimento de sistemas

**Objetivo:** usar agentes para **entender** o módulo `legado/` e **depurar** o bug
reportado, produzindo **mapa do sistema**, **relatório de causa-raiz** e **testes de
caracterização**. Mesmo padrão da Aula 1: tudo via agente, HITL em mudança de risco.

> 🧱 Em legado: **caracterize primeiro, mude depois.**

---

## Contexto

Leia `legado/README.md`: há a **regra de negócio oficial** dos descontos e um
**sintoma reportado pelo cliente** (pedidos em R$ 500 e R$ 1.000 com desconto errado).
Rode `npm run legado` para ver o comportamento atual.

---

## Passo 1 — Subagents de investigação

Em `.claude/agents/`, crie:

1. **`system-mapper.md`** — lê a base e produz um **mapa** (módulos, fluxos, dependências, pontos de risco). `tools: Read, Grep, Glob`.
2. **`bug-reproducer.md`** — escreve o caso mínimo que **reproduz** o sintoma.
3. **`root-cause-analyst.md`** — forma e **testa hipóteses** até a causa-raiz.

## Passo 2 — Comandos `/map-system` e `/debug`

- `.claude/commands/map-system.md` → roda o `system-mapper` sobre um caminho e gera `system-map.md` (inclua um diagrama **Mermaid**).
- `.claude/commands/debug.md` → orquestra reprodução → hipóteses → diagnóstico e gera `root-cause.md`.

## Passo 3 — Mapeie

```
/map-system legado/
```

Revise e edite o `system-map.md`. Ele reflete os fluxos reais? Marcou os pontos frágeis?

## Passo 4 — Caracterize ANTES de mudar

Peça ao agente para gerar **testes de caracterização** que "fotografam" o comportamento
atual do `legado/precos.js` — inclusive o comportamento **errado** (R$ 1.000 → 10%).
Eles devem **passar** agora (documentam o estado atual). Salve em `legado/precos.caracterizacao.test.js`.

```bash
npm run test:legado
```

## Passo 5 — Causa-raiz

```
/debug "pedido de R$ 1000 recebe 10% em vez de 15%"
```

O `root-cause.md` deve trazer **hipóteses testadas** (não chute) e apontar a linha/condição
exata. (Dica: compare a regra "a partir de" com os operadores do código.)

## Passo 6 — Proponha a correção (gate de HITL)

O agente **propõe** o diff de correção, mas **não aplica** sozinho — mudar comportamento
de legado exige **aprovação humana**. Depois de aprovar, ajuste os testes de
caracterização para refletir o comportamento **correto** e confirme o verde.

---

## Entregáveis (commit)

- [ ] `.claude/agents/system-mapper.md`, `bug-reproducer.md`, `root-cause-analyst.md`
- [ ] `.claude/commands/map-system.md`, `debug.md`
- [ ] `system-map.md` (com diagrama Mermaid)
- [ ] `root-cause.md` (Análise de legado / debugging)
- [ ] `legado/precos.caracterizacao.test.js`

## Critérios de avaliação

- [ ] `system-map.md` reflete módulos/fluxos reais e marca riscos.
- [ ] `root-cause.md` traz hipóteses **testadas**, não chute.
- [ ] Testes de caracterização passam no comportamento atual.
- [ ] A correção foi **proposta** e passou por gate humano antes de aplicar.

## Desafio pós-aula

Pegue outro recorte do código (ex.: a regra de **frete grátis**, que depende do desconto),
gere o mapa e escreva um **post-mortem** de 1 página do bug — tudo via agentes.
Entregue `system-map.md` + `postmortem.md`.

> Gabarito liberado **após** a aula em `solucoes/aula-2/`.
