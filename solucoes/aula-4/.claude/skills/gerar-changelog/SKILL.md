---
name: gerar-changelog
description: Gera um CHANGELOG a partir do histórico do git, agrupado por tipo de conventional commit (feat, fix, refactor...). Use ao preparar uma release ou resumir mudanças de uma branch.
---

# Gerar Changelog

Procedimento para produzir um changelog claro a partir dos commits.

1. Obtenha os commits do intervalo desejado rodando o script auxiliar:
   `bash scripts/changelog.sh [intervalo-git]`
   (sem argumento, usa da última tag até HEAD; senão, ex.: `v1.0.0..HEAD`).
2. Classifique cada commit pelo prefixo conventional commit:
   - `feat:` → **Novidades**
   - `fix:` → **Correções**
   - `refactor:`/`perf:` → **Melhorias internas**
   - `docs:`/`test:`/`chore:` → **Outros**
3. Escreva o changelog em markdown, agrupado por seção, com a data e o intervalo no topo.
   Ignore commits de merge e ruído.
4. Salve em `CHANGELOG.md` (ou mostre, conforme pedido).

Mantenha as entradas curtas e orientadas ao leitor (o que mudou, não o hash).
