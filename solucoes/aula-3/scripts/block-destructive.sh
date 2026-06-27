#!/usr/bin/env bash
# Hook PreToolUse (matcher: Bash) — GATE DE HITL.
# Recebe o JSON do hook via stdin. Se o comando casar com um padrão destrutivo,
# sai com código 2: o Claude Code BLOQUEIA a chamada e mostra a mensagem ao modelo,
# que então precisa de confirmação humana para prosseguir.

input="$(cat)"

# Padrões destrutivos (didático: grep sobre o payload bruto).
if printf '%s' "$input" | grep -Eiq 'push[[:space:]].*--force|--force-with-lease|rm[[:space:]]+-rf|[[:space:]]\.env([[:space:]"]|$)|drop[[:space:]]+table|git[[:space:]]+reset[[:space:]]+--hard'; then
  echo "🚫 BLOQUEADO por política do projeto: comando potencialmente destrutivo." >&2
  echo "   (push --force, rm -rf, edição de .env, reset --hard, drop table...)" >&2
  echo "   Requer APROVAÇÃO HUMANA (HITL) antes de prosseguir." >&2
  exit 2
fi

exit 0
