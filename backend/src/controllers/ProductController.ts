import { Request, Response } from 'express';
import ProductModel from '../models/Product';

// Controller que gerencia todas as operações CRUD
class ProductController {
  // CREATE - Criar novo produto
  async create(req: Request, res: Response): Promise<Response> {
    try {
      const { name, description, price, quantity } = req.body;

      // Validação básica
      if (!name || !price || quantity === undefined) {
        return res.status(400).json({ 
          error: 'Nome, preço e quantidade são obrigatórios' 
        });
      }

      const product = ProductModel.create({
        name,
        description: description || '',
        price: Number(price),
        quantity: Number(quantity)
      });

      return res.status(201).json(product);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao criar produto' });
    }
  }

  // READ - Listar todos os produtos
  async findAll(req: Request, res: Response): Promise<Response> {
    try {
      const products = ProductModel.findAll();
      return res.status(200).json(products);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar produtos' });
    }
  }

  // READ - Buscar produto por ID
  async findById(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const product = ProductModel.findById(id);

      if (!product) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      return res.status(200).json(product);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao buscar produto' });
    }
  }

  // UPDATE - Atualizar produto
  async update(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const { name, description, price, quantity } = req.body;

      const updatedProduct = ProductModel.update(id, {
        name,
        description,
        price: price ? Number(price) : undefined,
        quantity: quantity !== undefined ? Number(quantity) : undefined
      });

      if (!updatedProduct) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      return res.status(200).json(updatedProduct);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar produto' });
    }
  }

  // DELETE - Deletar produto
  async delete(req: Request, res: Response): Promise<Response> {
    try {
      const { id } = req.params;
      const deleted = ProductModel.delete(id);

      if (!deleted) {
        return res.status(404).json({ error: 'Produto não encontrado' });
      }

      return res.status(200).json({ message: 'Produto deletado com sucesso' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao deletar produto' });
    }
  }
}

export default new ProductController();
