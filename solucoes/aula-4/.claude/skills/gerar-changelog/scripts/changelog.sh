#!/usr/bin/env bash
# Lista commits para o changelog. Uso: changelog.sh [intervalo-git]
# Sem argumento: da última tag até HEAD (ou todo o histórico se não houver tag).
set -euo pipefail

range="${1:-}"
if [ -z "$range" ]; then
  last_tag="$(git describe --tags --abbrev=0 2>/dev/null || true)"
  if [ -n "$last_tag" ]; then
    range="${last_tag}..HEAD"
  fi
fi

if [ -n "$range" ]; then
  git log --no-merges --pretty=format:'- %s (%h)' "$range"
else
  git log --no-merges --pretty=format:'- %s (%h)'
fi
