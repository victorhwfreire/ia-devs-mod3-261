#!/usr/bin/env bash
# Hook PostToolUse (matcher: Edit|Write) — automatiza o SEGURO.
# Formata o código após edições. Se o prettier não estiver instalado, é no-op
# (não falha). Em um projeto real, instale prettier/eslint e ajuste aqui.

if [ -x "node_modules/.bin/prettier" ]; then
  ./node_modules/.bin/prettier --write . >/dev/null 2>&1 || true
fi

exit 0
