# Checklist de Segurança e Privacidade

> Output oficial do módulo (Aula 1). Vale para todas as aulas seguintes.

## Dados e privacidade
- [ ] Apenas o **repositório-exemplo** é usado; nenhum código proprietário de cliente.
- [ ] Nenhum dado pessoal/sensível real entra no contexto do agente.
- [ ] Saídas geradas (relatórios, logs) não vazam segredos nem dados sensíveis.

## Secrets
- [ ] Secrets fora do repositório (`.env` no `.gitignore`).
- [ ] Nenhum token/chave/senha hardcoded no código ou no `CLAUDE.md`.
- [ ] Hook `PreToolUse` bloqueia edição de `.env`/arquivos de secret (ver Aula 3).

## Ações do agente
- [ ] Leitura, análise e geração de relatório → **autônomo**.
- [ ] Escrita em sistemas externos (criar issue/PR, alterar dados, deploy) → **confirmação humana**.
- [ ] Operações destrutivas (`rm -rf`, `push --force`, migração) → **bloqueadas/gateadas**.

## Terceiros (MCP / plugins)
- [ ] Antes de instalar, revisar **o que o plugin/MCP executa** (hooks, servidores rodam código).
- [ ] Preferir servidores com escopo mínimo (ex.: filesystem restrito ao projeto).
- [ ] Tokens de MCP via variável de ambiente, nunca no arquivo versionado.

## Revisão de segurança no código
- [ ] Injeção (SQL/command), authz, validação de entrada checadas pelo `security-reviewer`.
- [ ] Achados de segurança tratados como **HITL** por padrão.
