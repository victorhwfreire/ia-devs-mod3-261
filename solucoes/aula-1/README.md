# Gabarito — Aula 1 (Code review)

Referência do instrutor. Liberar à turma **após** a aula.

Conteúdo:
- `.claude/agents/` — `code-reviewer`, `smell-detector`, `security-reviewer`
- `.claude/commands/review.md` — orquestra os três em paralelo → `review-report.md`
- `review-report.md` — exemplo de relatório consolidado (forma de referência)
- `review-checklist.md` / `security-privacy-checklist.md` — outputs oficiais
- `PLANTED-ISSUES.md` — 🔑 carta de respostas (problemas plantados no `app-exemplo/`)

Como demonstrar: na raiz do repo, copie os agents/commands para o `.claude/` do aluno
(ou rode a partir daqui) e execute `/review app-exemplo/`. Compare o resultado com
`PLANTED-ISSUES.md` e conduza a discussão de HITL (por que critical/high não são
corrigidos sozinhos).
