# Gerenciador de Tarefas (To-Do List)

Aplicação full stack para gerenciamento de tarefas, com operações completas de CRUD (criar, listar, editar e excluir), desenvolvida como teste prático para processo seletivo de estágio em desenvolvimento de software.

O backend expõe uma API RESTful que mantém as tarefas em memória, e o frontend consome essa API através de uma interface React responsiva.

## Tecnologias utilizadas

**Backend**
- Node.js
- Express
- CORS

**Frontend**
- React
- Vite
- Axios
- Tailwind CSS

## Estrutura de pastas

```
projeto-todo/
├── backend/
│   ├── src/
│   │   ├── controllers/      # Lógica de cada endpoint (tasks.controller.js)
│   │   ├── middlewares/      # Tratamento de erros (errorHandler.js)
│   │   ├── models/           # Classes Task e TaskRepository (dados em memória)
│   │   ├── routes/           # Mapeamento das rotas /api/tasks
│   │   ├── app.js            # Configuração do Express (CORS, middlewares, rotas)
│   │   └── server.js         # Ponto de entrada, inicia o servidor
│   └── package.json
│
└── frontend/
    ├── src/
    │   ├── components/       # Componentes de UI (TaskItem, TaskForm, Header, etc.)
    │   ├── hooks/             # useTasks.js — estado e lógica das tarefas
    │   ├── pages/             # TaskListPage.jsx — tela principal
    │   ├── services/          # api.js — comunicação com o backend via Axios
    │   ├── App.jsx
    │   └── index.css
    └── package.json
```

## Como rodar o projeto

O projeto tem duas partes independentes que precisam rodar ao mesmo tempo: o **backend** (porta 3001) e o **frontend** (porta 5173).

### 1. Backend

```bash
cd backend
npm install
npm start
```

O servidor vai subir em `http://localhost:3001`. Para confirmar que está funcionando, acesse `http://localhost:3001/api/tasks` no navegador — deve retornar uma lista vazia (`[]`) na primeira execução.

### 2. Frontend

Em um novo terminal, sem fechar o backend:

```bash
cd frontend
npm install
npm run dev
```

O Vite vai indicar o endereço local, normalmente `http://localhost:5173`. Abra esse endereço no navegador para usar a aplicação.

> **Importante:** o backend precisa estar rodando antes de abrir o frontend, já que a interface depende da API para carregar e salvar as tarefas.

## Funcionalidades

- Listagem de tarefas com estados visuais de carregamento, lista vazia e erro
- Criação e edição de tarefas através de um formulário reaproveitável (modal)
- Alternância entre tarefa concluída/pendente, com diferenciação visual
- Exclusão de tarefas com confirmação (popover)
- Validação de título obrigatório, tanto no frontend quanto no backend
- Tratamento de erros de rede com mensagens amigáveis
- Layout responsivo (desktop e mobile)

## Observações

- Os dados são armazenados em um array em memória no backend — ou seja, a lista de tarefas é reiniciada sempre que o servidor é reiniciado. Não há persistência em banco de dados, conforme escopo do teste.