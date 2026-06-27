# Matriz de Avaliação — agent × skill × plugin × MCP

> Output oficial do módulo (Aula 4). Exemplo de referência preenchido.

## Mental model

| | Subagent | Skill | Plugin | MCP server |
|--|----------|-------|--------|------------|
| **É** | especialista | receita | cozinha completa | encanamento |
| **Acessa dados externos?** | via ferramentas que tem | não sozinha | conforme empacota | sim (é o ponto) |
| **Custo de contexto** | janela própria | 30–50 tokens | soma do conteúdo | alto (50k+) |
| **Distribuição** | projeto/usuário | projeto/usuário | pacote p/ time | padrão aberto |

## Decisão para tarefas reais (exemplo)

| Tarefa | Recurso escolhido | Por quê |
|--------|-------------------|---------|
| "Revisar todo PR antes do merge com foco em segurança" | **Subagent** (`security-reviewer`) orquestrado por `/review` | Isola a dimensão de segurança; contexto próprio; relata sem corrigir |
| "Gerar changelog padronizado a cada release" | **Skill** (`gerar-changelog`) | Procedimento interno, barato, acionado sob demanda; não precisa de sistema externo |
| "Ler issues e PRs do GitHub para resumir o backlog" | **MCP** (`github`) | Precisa de conectividade externa; escrita exige HITL |
| "Distribuir review+debug+hooks para todo o time" | **Plugin** (`dev-workflow`) | Empacota commands+agents+skills+hooks num pacote instalável |

## Regra de bolso
- **Skill** → ensinar "como fazer X" (interno, barato).
- **MCP** → conectar a GitHub/DB/API (externo, reuso entre ferramentas).
- **Subagent** → isolar contexto e dar foco a uma dimensão.
- **Plugin** → distribuir tudo junto para o time.
