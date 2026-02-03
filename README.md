# Sistema CRUD - TypeScript + Express + React

Sistema completo de CRUD (Create, Read, Update, Delete) com backend em TypeScript/Express e frontend em React.

## 📁 Estrutura do Projeto

```
TypeScript/
├── backend/           # Backend em TypeScript + Express
│   ├── src/
│   │   ├── controllers/
│   │   ├── models/
│   │   ├── routes/
│   │   └── server.ts
│   ├── package.json
│   └── tsconfig.json
│
└── frontend/          # Frontend em React + TypeScript
    ├── src/
    │   ├── components/
    │   ├── services/
    │   ├── App.tsx
    │   └── index.tsx
    ├── package.json
    └── tsconfig.json
```

## 🚀 Como Executar

### Backend

1. Entre na pasta do backend:
```bash
cd backend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

O servidor estará rodando em: http://localhost:3001

### Frontend

1. Entre na pasta do frontend:
```bash
cd frontend
```

2. Instale as dependências:
```bash
npm install
```

3. Inicie a aplicação React:
```bash
npm start
```

A aplicação estará rodando em: http://localhost:3000

## 📡 Endpoints da API

- **POST** `/api/products` - Criar produto
- **GET** `/api/products` - Listar todos os produtos
- **GET** `/api/products/:id` - Buscar produto por ID
- **PUT** `/api/products/:id` - Atualizar produto
- **DELETE** `/api/products/:id` - Deletar produto

## 🛠️ Tecnologias Utilizadas

### Backend
- TypeScript
- Express
- CORS
- UUID

### Frontend
- React
- TypeScript
- Axios

## 📝 Funcionalidades

- ✅ Criar produtos
- ✅ Listar produtos
- ✅ Editar produtos
- ✅ Deletar produtos
- ✅ Validação de dados
- ✅ Interface responsiva
