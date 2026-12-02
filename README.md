# API de Tarefas

**Aluno(a):** Isabela Ferreira da Silva

API de gestão de tarefas feita com Node.js, Express e MySQL, no padrão MVC.

## Como rodar

1. `npm install`
2. Copie o arquivo `.env.example` para `.env` e coloque a senha do seu MySQL.
3. No MySQL Workbench, abra e rode o arquivo `src/database/todo.sql` (raio ⚡).
4. `npm run dev` → o terminal mostra `Conectado ao MySQL!`.
5. Para conferir a API, em outro terminal: `npm run conferir`.


## Endpoints

| Método | Rota | O que faz | Status de sucesso |
|---|---|---|:---:|
| GET | /tarefas | Lista todas as tarefas (com filtros opcionais de status e prioridade) | 200 |
| GET | /tarefas/:id | Busca uma tarefa específica pelo ID | 200 |
| POST | /tarefas | Cria uma nova tarefa | 201 |
| PUT | /tarefas/:id | Atualiza todos os dados de uma tarefa existente | 200 |
| PATCH | /tarefas/:id | Atualiza parcialmente os dados de uma tarefa existente | 200 |
| DELETE | /tarefas/:id | Remove uma tarefa pelo ID | 204 |
| GET | /categorias | Lista todas as categorias | 200 |
| GET | /categorias/:id | Busca uma categoria específica pelo ID | 200 |
| POST | /categorias | Cria uma nova categoria | 201 |
| PUT | /categorias/:id | Atualiza o nome de uma categoria existente | 200 |
| PATCH | /categorias/:id | Atualiza parcialmente uma categoria existente | 200 |
| DELETE | /categorias/:id | Remove uma categoria pelo ID (caso não tenha tarefas vinculadas) | 204 |


## Diagrama de classes

![Diagrama de classes](docs/docs_diagrama-classes%20(2).png)
---

# Acompanhamento do projeto

**Quadro usado:** GitHub Projects 

## Sprint 1 — Tarefas

**Quadro no início:**

![Quadro no início do Sprint 1](docs/sprint1-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 1](docs/sprint1-fim.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · 
Bônus: 2 de 5

## Sprint 2 — Categorias e relacionamento

**Quadro no início:**

![Quadro no início do Sprint 2](docs/sprint2-inicio.png)

**Quadro no fim:**

![Quadro no fim do Sprint 2](docs/sprint2-fim.png)

**Placar do `npm run conferir`:** Sprint 1: 14 de 14 · Sprint 2: 8 de 8 · Bônus: 5 de 5

![placar](docs/placarfinal.png)

## Reflexão final

## Reflexão final

- **O que aprendi:** Nessa etapa do SENAI aprendi diversas coisas novas que jamais imaginei existir. Senti muita dificuldade, pois são termos que não consigo decorar de primeira, além de enfrentar erros e mais erros. Só que o principal foi a **PERSISTÊNCIA** e não desistir! Os professores sempre estavam lá para ajudar, assim como meus amigos, com quem trabalhei em equipe. Esse projeto foi a prova de que consigo, mesmo quando tudo parece difícil.

- **O que foi mais difícil:** Acho que consertar os erros que estavam acontecendo no código e no banco. Senti bastante dificuldade porque havia termos e ferramentas que eu nunca tinha visto e foi a minha primeira vez usando.

- **O que eu faria diferente:** Sinto que fiz o projeto com bastante coerência e dedicação, mas da próxima vez eu testaria cada rota aos poucos antes de juntar tudo, (pois acabei esquecendo de 2 ou 3 COMMITS do Sprint 2) para encontrar os erros mais rápido.

