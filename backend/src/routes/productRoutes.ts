import { Router } from 'express';
import ProductController from '../controllers/ProductController';

const router = Router();

// Definir todas as rotas da API
router.post('/products', ProductController.create);        // CREATE
router.get('/products', ProductController.findAll);        // READ (todos)
router.get('/products/:id', ProductController.findById);   // READ (por ID)
router.put('/products/:id', ProductController.update);     // UPDATE
router.delete('/products/:id', ProductController.delete);  // DELETE

export default router;
