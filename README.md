# DemoVueNest

Aplicacao fullstack com Vue 3 (frontend) e NestJS (backend).

## Pre-requisitos

- [Docker](https://www.docker.com/) e Docker Compose
- [Node.js](https://nodejs.org/) >= 20

## Backend (Docker)

Sobe o banco PostgreSQL e o backend NestJS com um unico comando:

```bash
docker compose up --build
```

O backend fica disponivel em `http://localhost:3000`.

As migrations rodam automaticamente na inicializacao do container, incluindo o seed do usuario de teste:

- **Email:** demo@demo.com
- **Senha:** demo123

Para parar os containers:

```bash
docker compose down
```

## Frontend

Em outro terminal, entre na pasta do frontend, instale as dependencias e rode o servidor de desenvolvimento:

```bash
cd frontend
npm install
npm run dev
```

O frontend fica disponivel em `http://localhost:5173`.
