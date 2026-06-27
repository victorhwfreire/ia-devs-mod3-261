# IA para Devs — Módulo 3 · Repositório de Exercícios

> **Code Review, Debugging e Workflows com IA** · CESAR 2026
> Ferramenta base: **[Claude Code](https://code.claude.com/docs)** (Claude Pro / Max)
> Filosofia do módulo: **artifact-first** (toda interação termina num artefato versionável), **agentes orquestrados** (não prompts soltos), **HITL só onde importa**.

Este repositório acompanha as 4 aulas do Módulo 3. Você vai **construir agentes que produzem artefatos** de engenharia — review, mapas de sistema, relatórios de debugging, instruções persistentes, skills, plugins e integrações MCP — sempre com revisão humana posicionada nos pontos de risco.

---

## ⚡ Setup rápido

Pré-requisitos: **Node.js ≥ 18**, **Git**, **Claude Code** instalado e autenticado, conta **Claude Pro/Max**.

```bash
# 1. Faça um fork no GitHub e clone o SEU fork
git clone https://github.com/<seu-usuario>/ia-para-devs-mod3.git
cd ia-para-devs-mod3

# 2. Valide que tudo roda (não há dependências externas — usamos node:test nativo)
npm start        # roda o app-exemplo
npm test         # 5 testes verdes (de propósito — veja a Aula 1)
npm run legado   # roda o módulo legado

# 3. Abra o Claude Code na raiz do repo
claude
```

> Não precisa `npm install` — o projeto é zero-dependência por padrão. Dependências
> só entram se você optar por um MCP server na Aula 4 (via `npx`).

---

## 🗂️ Estrutura do repositório

```
ia-para-devs-mod3/
├── README.md                  # este arquivo
├── CLAUDE.md                  # ⚠️ anti-exemplo inchado (você enxuga na Aula 3)
├── AGENTS.md                  # stub (você cria/cura na Aula 3)
├── package.json               # scripts: start, test, legado
├── .mcp.json.example          # exemplo de config MCP (Aula 4)
│
├── .claude/                   # 👈 SUA área de trabalho (começa vazia)
│   ├── agents/                #    subagents que você cria (aulas 1-2)
│   ├── commands/              #    slash commands /review, /debug... (aulas 1-3)
│   └── skills/                #    skills (Aula 4)
│
├── app-exemplo/               # app de tarefas/usuários COM smells e bugs plantados (Aula 1)
│   ├── src/                   #    db, auth, users, tasks, utils, index
│   └── test/                  #    suíte que passa verde (cobre só o caminho feliz)
│
├── legado/                    # módulo de preços, estilo legado, SEM testes (Aula 2)
│
├── exercicios/                # enunciado passo-a-passo de cada aula
│   ├── aula-1-code-review/
│   ├── aula-2-legado-debug/
│   ├── aula-3-instrucoes/
│   └── aula-4-agents-skills-mcp/
│
│   (os gabaritos NÃO ficam na main — veja a branch `gabaritos`)
│
└── docs/                      # material de apoio (progressive disclosure)
```

---

## 📚 As 4 aulas

| # | Data | Tema | Você constrói | Artefatos |
|---|------|------|---------------|-----------|
| 1 | 30/06 | Code review, smells e qualidade | Subagents + `/review` (enxame paralelo) | relatório + 2 checklists |
| 2 | 02/07 | Legado, debugging e entendimento | `system-mapper` + `/debug` | mapa + causa-raiz + testes de caracterização |
| 3 | 07/07 | Instruções persistentes e workflows | `CLAUDE.md`/`AGENTS.md` curados + hooks | instruções + comandos + hooks de HITL |
| 4 | 09/07 | Agents, skills, plugins e MCPs | skill + MCP + **plugin** | plugin distribuível + matriz de decisão |

Cada aula tem seu enunciado em [`exercicios/aula-N/README.md`](./exercicios/).

### Projeto integrador

As 4 aulas convergem em **um único entregável crescente**: ao final você tem um
**"Dev Workflow Plugin"** que empacota seus agentes de review/debug, suas instruções
persistentes e seus hooks de HITL — algo que você realmente usa, não um exercício
descartável.

---

## 🤝 Como usar este repo (fluxo do aluno)

1. **Fork + clone** no início do módulo.
2. A cada aula, leia o enunciado em `exercicios/aula-N/` e trabalhe construindo seus
   artefatos em **`.claude/`** (e onde o enunciado pedir).
3. **Commite seus artefatos** — eles são a sua nota e o seu portfólio.
4. Os **gabaritos** ficam na branch **`gabaritos`** (não na `main`) e são liberados pelo
   instrutor **após** cada aula. Tente sozinho antes.
5. Ao final, seu fork é o **portfólio** do módulo.

> **Branches:** `main` é a versão do aluno (sem respostas). `gabaritos` contém
> `solucoes/` (gabaritos + cartas de respostas do instrutor). Para liberar uma aula, o
> instrutor traz a pasta correspondente da branch `gabaritos` para a `main`
> (`git checkout gabaritos -- solucoes/aula-N`), ou compartilha a branch diretamente.

> Regra de ouro: **nada de usar o Claude como chatbot.** Toda atividade termina em um
> arquivo, comando, relatório, teste ou configuração — versionado no Git.

---

## 🔐 Segurança e privacidade

- Use **apenas este repositório-exemplo**. **Nunca** cole código proprietário de clientes.
- Secrets ficam fora do Git (`.env` está no `.gitignore`).
- Antes de instalar plugins/MCP de terceiros, **revise o que eles executam**.
- Ações de **escrita** em sistemas externos (criar issue/PR, alterar dados) exigem confirmação humana.

O checklist completo de segurança e privacidade é um dos artefatos da Aula 1.

---

## ℹ️ Sobre

Material interno do curso **IA para Devs — CESAR 2026**, Módulo 3.
Consulte a ementa detalhada (`Ementa-Modulo3-IA-para-Devs.md` / `.html`) para o plano completo.
