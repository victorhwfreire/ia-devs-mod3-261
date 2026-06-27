# Aula 3 — Instruções persistentes e workflows com Claude

**Objetivo:** **curar** as instruções persistentes do projeto (`CLAUDE.md`/`AGENTS.md`)
e **encapsular workflows** recorrentes em slash commands e hooks — transformando o
conhecimento do time em **infra versionada**. Mesmo padrão: artifact-first, HITL no risco.

> 🧱 Tendência 2026: **menos é mais.** Modelos seguem ~150–200 instruções; arquivo
> gigante vira *context rot*. Curadoria humana **vence** geração automática.

---

## Passo 1 — Audite o `CLAUDE.md` (anti-exemplo)

Abra o `CLAUDE.md` da raiz. Ele está **propositalmente inchado**: redundante,
contraditório, com secret no meio e regras acumuladas. Faça a auditoria:

- O que é **redundante** (mesma regra repetida)?
- O que é **contraditório** (ex.: "use aspas duplas" vs "pode aspas simples")?
- O que é **ruído** que o modelo já sabe ("seja cuidadoso")?
- O que viola segurança (secret hardcoded)?
- O que deveria virar **arquivo referenciado** (progressive disclosure)?

Registre a auditoria em `exercicios/aula-3-instrucoes/auditoria.md`.

## Passo 2 — Reescreva um `CLAUDE.md` curado

Crie a versão enxuta (**< ~150–200 linhas**) contendo só o que o agente **não infere**:
stack + comandos exatos + 3–5 diretórios que importam + convenções que um linter não
pega + limites (ex.: não mexer no `legado/` sem caracterização). Sem secrets.

Mova o detalhe para **`docs/`** e referencie por caminho (`@docs/arquivo.md`).

## Passo 3 — Crie o `AGENTS.md`

Preencha o stub `AGENTS.md` (comandos de build/test, convenções, limites) — interoperável
entre ferramentas. Curto e factual.

## Passo 4 — Encapsule 2 workflows em comandos

Em `.claude/commands/`:

- **`pr-ready.md`** — roda testes + (lint, se houver) + gera uma descrição de PR.
- **`fix-and-test.md`** — aplica uma correção pequena e roda os testes para confirmar.

## Passo 5 — Hooks (automatize o seguro, gateie o perigoso)

Em `.claude/settings.json`:

- **`PostToolUse`** — depois de editar um arquivo, formata/valida automaticamente (o **seguro**).
- **`PreToolUse`** — antes de um comando `Bash`, **bloqueia** ações destrutivas
  (`push --force`, `rm -rf`, edição de `.env`/secrets) e pede confirmação (o **perigoso** = HITL).

> O princípio: as instruções persistentes **codificam** onde o humano precisa entrar.
> O HITL deixa de ser memória do dev e vira **regra do projeto**.

---

## Entregáveis (commit)

- [ ] `CLAUDE.md` curado (na raiz) + `docs/` referenciados
- [ ] `AGENTS.md` preenchido
- [ ] `exercicios/aula-3-instrucoes/auditoria.md`
- [ ] `.claude/commands/pr-ready.md`, `fix-and-test.md`
- [ ] `.claude/settings.json` com hooks `PostToolUse` e `PreToolUse`

## Critérios de avaliação

- [ ] `CLAUDE.md` enxuto (< ~200 linhas), sem redundância nem contradição, sem secrets.
- [ ] Progressive disclosure aplicado (detalhe em arquivos referenciados).
- [ ] `AGENTS.md` com comandos/convenções/limites úteis.
- [ ] 2+ workflows encapsulados funcionam.
- [ ] Hooks `PostToolUse` e `PreToolUse` instalados e **testados**.

## Desafio pós-aula

Aplique o `CLAUDE.md`/`AGENTS.md` curado a um **repositório próprio** (não-confidencial)
e observe: o agente passou a errar menos em quê? Entregue o arquivo + 1 parágrafo de observações.

> Gabarito liberado **após** a aula em `solucoes/aula-3/`.
