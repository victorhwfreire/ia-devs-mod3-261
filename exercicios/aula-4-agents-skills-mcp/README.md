# Aula 4 — Agents, skills, plugins e MCPs no workflow do dev

**Objetivo:** consolidar o módulo. Primeiro um bloco de **teoria aplicada**
(diferenciar agent × skill × plugin × MCP), depois **construir um de cada** e
empacotar tudo das aulas 1–3 num **plugin** distribuível.

> 🧱 Esta é a única aula com teoria maior — mas ela termina, como sempre, em **artefatos**.

---

## Parte A — Teoria aplicada (diferenciação)

A pergunta mais buscada de 2026: *qual é a diferença e quando uso cada um?* Mental model:

| | Subagent | Skill | Plugin | MCP server |
|--|----------|-------|--------|------------|
| **É** | especialista | receita | cozinha completa | encanamento |
| **Função** | isolar uma dimensão | ensinar "como fazer X" | distribuir um conjunto | conectar a sistema externo |
| **Acessa dados externos?** | via ferramentas que tem | **não** sozinha | conforme empacota | **sim** (é o ponto) |
| **Custo de contexto** | janela própria | 30–50 tokens | soma do conteúdo | alto (50k+) |
| **Onde mora** | `.claude/agents/` | `.claude/skills/<n>/SKILL.md` | marketplace de plugins | `.mcp.json` |

**Regra de bolso:** skill p/ procedimento interno; MCP p/ conectividade externa ou reuso
entre ferramentas; plugin p/ distribuir tudo junto; subagent p/ isolar contexto e dar foco.

Registre suas conclusões na **matriz de decisão** (Parte E).

## Parte B — Construa uma skill

Em `.claude/skills/<nome>/SKILL.md`, crie uma skill que encapsula um procedimento
recorrente do seu time (ex.: `gerar-changelog` a partir do `git log`). Inclua um script se útil.

## Parte C — Configure um MCP server

Copie `.mcp.json.example` para `.mcp.json` e configure **um** servidor (recomendado:
`filesystem` para começar; ou `github` se tiver token no ambiente). Use-o num
mini-workflow (ex.: o agente lê issues e gera um resumo).

> ⚠️ HITL: MCP com **escrita** externa (criar issue/PR, alterar dados) exige confirmação.
> Antes de instalar qualquer MCP/plugin de terceiros, **revise o que ele executa**
> (superfície de ataque: hooks e servidores rodam código).

## Parte D — Empacote o plugin do módulo

Reúna seus comandos/agents/skills/hooks das aulas 1–3 num **plugin** instalável
(estrutura em `solucoes/aula-4/plugin-dev-workflow/` como referência) com um `README`
de instalação para o time. Este é o **projeto integrador**.

## Parte E — Matriz de avaliação (output oficial)

Preencha `avaliacao-agent-skill-plugin-mcp.md`: para **3 tarefas reais** do seu dia,
diga qual recurso usaria (subagent/skill/plugin/MCP) e **por quê**.

---

## Entregáveis (commit)

- [ ] `.claude/skills/<nome>/SKILL.md` (+ scripts)
- [ ] `.mcp.json` com 1 servidor configurado e usado
- [ ] `plugin-dev-workflow/` empacotando os artefatos do módulo + README de instalação
- [ ] `avaliacao-agent-skill-plugin-mcp.md` (matriz de decisão preenchida)

## Critérios de avaliação

- [ ] A skill roda e produz o artefato esperado.
- [ ] O MCP server foi configurado e usado num workflow.
- [ ] O plugin empacota e instala os artefatos das aulas 1–3.
- [ ] A matriz justifica a escolha de recurso para tarefas reais.

## Desafio pós-aula (encerramento do módulo)

Publique o **plugin do módulo** no seu repositório próprio com o README de instalação.
Entregue o link + a matriz preenchida.

> Gabarito liberado **após** a aula em `solucoes/aula-4/`.
