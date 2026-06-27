# Gabarito — Aula 3 (Instruções persistentes e workflows)

Referência do instrutor. Liberar após a aula.

Conteúdo:
- `CLAUDE.md` — versão **curada** (compare com o `CLAUDE.md` inchado da raiz).
- `AGENTS.md` — versão preenchida.
- `docs/` — arquivos referenciados (progressive disclosure): arquitetura, testes, revisão/HITL.
- `.claude/commands/` — `pr-ready.md`, `fix-and-test.md`.
- `.claude/settings.json` — hooks `PreToolUse` (bloqueio) e `PostToolUse` (formatação).
- `scripts/block-destructive.sh` — gate de HITL (exit 2 bloqueia a chamada).
- `scripts/format.sh` — automação do seguro (no-op se prettier ausente).

## Antes × depois (o ponto da aula)
- O `CLAUDE.md` da raiz tem ~150 linhas de **ruído, redundância e contradição** + um secret.
- O curado tem ~30 linhas factuais + detalhe movido para `docs/`.
- Mostre: menos é mais; curadoria humana vence; HITL vira **regra do projeto** (hooks).

## Testar o gate
```bash
echo '{"tool_input":{"command":"git push --force"}}' | bash scripts/block-destructive.sh; echo "exit=$?"
```
Deve imprimir o bloqueio e `exit=2`.
