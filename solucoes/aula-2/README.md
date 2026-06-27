# Gabarito — Aula 2 (Legado e debugging)

Referência do instrutor. Liberar após a aula.

Conteúdo:
- `.claude/agents/` — `system-mapper`, `bug-reproducer`, `root-cause-analyst`
- `.claude/commands/` — `map-system.md`, `debug.md`
- `system-map.md` — mapa de referência (com Mermaid)
- `root-cause.md` — análise de causa-raiz de referência
- `precos.caracterizacao.test.js` — testes de caracterização (passam contra o estado atual)
- `BUG-KEY.md` — 🔑 carta de respostas do bug

Rodar os testes de caracterização:
```bash
node --test solucoes/aula-2/precos.caracterizacao.test.js
```
Os 8 testes passam (documentando o comportamento atual, incluindo o bug). Após aplicar a
correção (com aprovação), as 3 asserções marcadas com 🐞 passam a esperar 0.10/0.15/0.20.
