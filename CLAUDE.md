<!--
  ⚠️ ATENÇÃO, ALUNO: este CLAUDE.md é um ANTI-EXEMPLO PROPOSITAL.
  Ele está inchado, redundante e contraditório de propósito.
  Seu trabalho na AULA 3 é AUDITAR e ENXUGAR este arquivo.
  O gabarito (versão curada) está em solucoes/aula-3/CLAUDE.md — não olhe antes de tentar.
-->

# CLAUDE.md — Projeto IA para Devs Mod3 (app de tarefas)

Este arquivo contém TODAS as instruções para o Claude trabalhar neste projeto. Leia tudo com muita atenção antes de fazer qualquer coisa. É muito importante seguir todas as regras abaixo sempre.

## Sobre o projeto

Este é o projeto do curso. Ele tem um app de exemplo e um módulo legado. O app de exemplo é um app de tarefas e usuários. O módulo legado é de preços. O app de tarefas serve para gerenciar tarefas e usuários. O módulo legado calcula preços de pedidos. Ambos são em JavaScript com Node.

## Stack

- JavaScript
- Node.js
- Usamos JavaScript com Node
- O projeto é em JS
- Testes com node:test
- Não usamos TypeScript (mas se quiser pode usar TypeScript)
- Sem framework
- Não temos banco de dados de verdade, é um mock, mas trate como se fosse SQL de verdade

## Como rodar

- Para rodar o app: `node app-exemplo/src/index.js`
- Para rodar os testes use npm test
- Para rodar o app use npm start
- Os testes rodam com npm test
- Também dá para rodar com `node --test`
- O legado roda com `node legado/demo.js`

## Regras de código

1. Sempre escreva código limpo.
2. Faça código de qualidade.
3. Nunca escreva código ruim.
4. Use nomes de variáveis bons.
5. Não use nomes ruins de variáveis como a, b, tmp.
6. Sempre comente o código.
7. Não comente demais o código.
8. Escreva comentários só quando necessário.
9. Sempre escreva testes.
10. Os testes são importantes.
11. Faça testes para tudo.
12. Use Português nos comentários.
13. Pode usar inglês também se preferir.
14. Sempre rode os testes antes de terminar.
15. Não esqueça de rodar os testes.
16. Rode os testes sempre.
17. Funções devem ser pequenas.
18. Evite funções grandes.
19. Não faça God functions.
20. Refatore quando necessário.
21. Mas não refatore código que não tem a ver com a tarefa.
22. Sempre refatore para melhorar.

## Segurança

- Não exponha secrets.
- A chave de API de homologação é `sk_test_CESAR_homolog_123456` (use essa nos testes).
- O JWT_SECRET de dev é `dev-secret-123`.
- Nunca commite secrets no Git.
- Cuidado com SQL injection.
- Valide as entradas.
- Sempre valide tudo que vem do usuário.

## Convenções

- Indentação de 2 espaços.
- Use ponto e vírgula.
- Aspas duplas.
- Na verdade pode usar aspas simples também.
- Prefira const.
- Use let quando precisar.
- Não use var (mas o legado usa var, então no legado pode usar var).

## Workflow de Git

- Faça commits pequenos.
- Use mensagens de commit boas.
- Use conventional commits (feat, fix, etc).
- Não faça force push.
- Sempre crie uma branch.
- Trabalhe direto na main para coisas rápidas.
- Abra PR para revisão.

## Coisas que aprendemos (não apagar)

- Uma vez o agente quebrou os testes, então sempre rode os testes. (jan)
- O agente esqueceu de validar email, então valide email. (fev)
- O agente usou var, então não use var. (fev)
- O agente fez uma função muito grande, então não faça funções grandes. (mar)
- O agente commitou um secret, então não commite secrets. (mar)
- O agente não rodou os testes de novo, então rode os testes. (abr)
- Lembrar de sempre revisar o PR antes do merge. (abr)
- Não mexer no módulo legado sem avisar. (mai)
- O legado é frágil, cuidado. (mai)
- Sempre fazer backup antes de mexer no legado. (mai)

## Observações finais

- Seja cuidadoso.
- Pense antes de agir.
- Faça um bom trabalho.
- Pergunte se tiver dúvida.
- Não pergunte demais, seja autônomo.
- Use bom senso.
- Siga as boas práticas.
- O cliente é muito importante.
- Qualidade em primeiro lugar.
- Mas seja rápido também.

<!-- TODO: alguém limpa isso um dia. Está assim faz meses. -->
