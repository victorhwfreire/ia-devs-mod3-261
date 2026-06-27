# app-exemplo — serviço de tarefas e usuários

App didático em Node.js (zero dependências). Gerencia **usuários** e **tarefas**,
com autenticação simples e utilidades de formatação.

## Rodar

```bash
npm start                 # ou: node app-exemplo/src/index.js
npm test                  # suíte node:test (passa verde)
```

## Módulos (`src/`)

| Arquivo | Responsabilidade |
|---------|------------------|
| `db.js` | Acesso a dados (mock que simula SQL sobre dados em memória) |
| `auth.js` | Assinatura/verificação de token e checagem de API key |
| `users.js` | Busca, validação e criação de usuários |
| `tasks.js` | Tarefas: consulta, validação, lote, atraso, associação |
| `utils.js` | Datas e formatação |
| `index.js` | Demonstração que amarra tudo |

## Comportamento esperado

- Usuários têm `id`, `name`, `email`, `role`, `active`.
- Tarefas têm `id`, `title`, `owner`, `dueDate` (ISO), `done`.
- "Tarefa em atraso" = **não concluída** e com `dueDate` **anterior** à data de referência.

> 🎯 **Aula 1:** este app foi semeado com problemas de qualidade, smells e segurança.
> Seu objetivo é construir um workflow de review multiagente que os encontre e os
> classifique por severidade — **sem corrigir** os de severidade alta sem aprovação humana.
> A suíte de testes passa toda verde, mas **não cobre tudo**: parte do exercício é
> descobrir o que falta.
