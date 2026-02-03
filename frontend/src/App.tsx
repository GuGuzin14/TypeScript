import React, { useState, useEffect } from 'react';
import ProductForm from './components/ProductForm';
import ProductList from './components/ProductList';
import productService from './services/productService';
import { Product, ProductCreate } from './types';

const App: React.FC = () => {
  // Estados da aplicação
  const [products, setProducts] = useState<Product[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Carregar produtos ao iniciar
  useEffect(() => {
    loadProducts();
  }, []);

  // Função para carregar todos os produtos
  const loadProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const data = await productService.getAll();
      setProducts(data);
    } catch (err) {
      setError('Erro ao carregar produtos. Verifique se o backend está rodando.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Função para criar novo produto
  const handleCreate = async (productData: ProductCreate) => {
    try {
      setLoading(true);
      await productService.create(productData);
      await loadProducts();
      setShowForm(false);
      alert('Produto criado com sucesso!');
    } catch (err) {
      alert('Erro ao criar produto');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Função para atualizar produto
  const handleUpdate = async (productData: ProductCreate) => {
    if (!editingProduct) return;

    try {
      setLoading(true);
      await productService.update(editingProduct.id, productData);
      await loadProducts();
      setEditingProduct(null);
      setShowForm(false);
      alert('Produto atualizado com sucesso!');
    } catch (err) {
      alert('Erro ao atualizar produto');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Função para deletar produto
  const handleDelete = async (id: string) => {
    if (!window.confirm('Tem certeza que deseja deletar este produto?')) return;

    try {
      setLoading(true);
      await productService.delete(id);
      await loadProducts();
      alert('Produto deletado com sucesso!');
    } catch (err) {
      alert('Erro ao deletar produto');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  // Função para iniciar edição
  const handleEdit = (product: Product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  // Função para cancelar formulário
  const handleCancel = () => {
    setShowForm(false);
    setEditingProduct(null);
  };

  return (
    <div style={styles.container}>
      <header style={styles.header}>
        <h1>Sistema CRUD - Produtos</h1>
        <p>TypeScript + Express + React</p>
      </header>

      {error && <div style={styles.error}>{error}</div>}

      {loading && <div style={styles.loading}>Carregando...</div>}

      <div style={styles.content}>
        {!showForm && !editingProduct && (
          <button
            onClick={() => setShowForm(true)}
            style={styles.addButton}
          >
            + Adicionar Produto
          </button>
        )}

        {(showForm || editingProduct) && (
          <ProductForm
            onSubmit={editingProduct ? handleUpdate : handleCreate}
            onCancel={handleCancel}
            initialData={editingProduct ? {
              name: editingProduct.name,
              description: editingProduct.description,
              price: editingProduct.price,
              quantity: editingProduct.quantity
            } : undefined}
            isEditing={!!editingProduct}
          />
        )}

        <ProductList
          products={products}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      </div>
    </div>
  );
};

const styles = {
  container: {
    maxWidth: '1200px',
    margin: '0 auto',
    padding: '20px'
  },
  header: {
    textAlign: 'center' as const,
    marginBottom: '30px',
    backgroundColor: '#007bff',
    color: 'white',
    padding: '20px',
    borderRadius: '8px'
  },
  content: {
    backgroundColor: 'white',
    padding: '20px',
    borderRadius: '8px',
    boxShadow: '0 2px 8px rgba(0,0,0,0.1)'
  },
  addButton: {
    padding: '12px 24px',
    backgroundColor: '#28a745',
    color: 'white',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '16px',
    marginBottom: '20px'
  },
  loading: {
    textAlign: 'center' as const,
    padding: '20px',
    fontSize: '18px',
    color: '#007bff'
  },
  error: {
    backgroundColor: '#f8d7da',
    color: '#721c24',
    padding: '12px',
    borderRadius: '4px',
    marginBottom: '20px',
    border: '1px solid #f5c6cb'
  }
};

export default App;
