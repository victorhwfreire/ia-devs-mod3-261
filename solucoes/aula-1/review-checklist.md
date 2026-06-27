# Checklist de Revisão com IA

> Output oficial do módulo (Aula 1). Use como referência fixa para os subagents de review.

## Correção
- [ ] Lógica e fluxo: o código faz o que a especificação diz?
- [ ] Edge cases: vazio, nulo/undefined, limites/boundary, zero, negativo.
- [ ] Operadores de comparação corretos (`>` vs `>=`, off-by-one).
- [ ] Tratamento de erro: exceções capturadas, mensagens úteis, falhas previsíveis.
- [ ] Concorrência / efeitos colaterais inesperados.

## Code smells
- [ ] Duplicação (lógica repetida em mais de um lugar).
- [ ] Funções longas / múltiplas responsabilidades (God functions).
- [ ] Nomes claros (sem `a`, `b`, `tmp`, `data2`).
- [ ] Código morto (definido e nunca usado).
- [ ] Acoplamento e números mágicos.

## Segurança
- [ ] Injeção (SQL/command/template por concatenação de input).
- [ ] Secrets fora do código (env vars).
- [ ] AuthN/AuthZ presentes onde necessário.
- [ ] Validação de toda entrada externa.

## Performance
- [ ] Loops aninhados desnecessários (N+1, O(n·m) evitável).
- [ ] Alocação/iteração redundante.

## Testes
- [ ] Caminhos novos cobertos.
- [ ] Boundary e caminhos de erro testados (não só o caminho feliz).
- [ ] Asserts significativos (não triviais).

## Gate de HITL
- [ ] Achados `high`/`critical` → **decisão humana antes do merge**.
- [ ] Correções de baixo risco podem ser **propostas** pelo agente (diff), não aplicadas às cegas.
