import axios from 'axios';
import { Product, ProductCreate } from '../types';

// URL base da API
const API_URL = 'http://localhost:3001/api';

// Serviço para comunicação com o backend
const productService = {
  // CREATE - Criar novo produto
  create: async (product: ProductCreate): Promise<Product> => {
    const response = await axios.post<Product>(`${API_URL}/products`, product);
    return response.data;
  },

  // READ - Buscar todos os produtos
  getAll: async (): Promise<Product[]> => {
    const response = await axios.get<Product[]>(`${API_URL}/products`);
    return response.data;
  },

  // READ - Buscar produto por ID
  getById: async (id: string): Promise<Product> => {
    const response = await axios.get<Product>(`${API_URL}/products/${id}`);
    return response.data;
  },

  // UPDATE - Atualizar produto
  update: async (id: string, product: Partial<ProductCreate>): Promise<Product> => {
    const response = await axios.put<Product>(`${API_URL}/products/${id}`, product);
    return response.data;
  },

  // DELETE - Deletar produto
  delete: async (id: string): Promise<void> => {
    await axios.delete(`${API_URL}/products/${id}`);
  }
};

export default productService;
