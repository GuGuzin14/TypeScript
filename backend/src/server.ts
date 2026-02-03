import express, { Application } from 'express';
import cors from 'cors';
import productRoutes from './routes/productRoutes';

// Criar aplicação Express
const app: Application = express();
const PORT = process.env.PORT || 3001;

// Middlewares
app.use(cors()); // Permite requisições do frontend
app.use(express.json()); // Parser de JSON

// Rotas
app.use('/api', productRoutes);

// Rota de teste
app.get('/', (req, res) => {
  res.json({ message: 'API CRUD rodando com TypeScript e Express!' });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`🚀 Servidor rodando na porta ${PORT}`);
  console.log(`📍 Acesse: http://localhost:${PORT}`);
});
