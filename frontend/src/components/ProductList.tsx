import React from 'react';
import { Product } from '../types';

interface Props {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

// Componente para listar produtos
const ProductList: React.FC<Props> = ({ products, onEdit, onDelete }) => {
  if (products.length === 0) {
    return <p style={styles.empty}>Nenhum produto cadastrado.</p>;
  }

  return (
    <div style={styles.container}>
      <h3>Lista de Produtos</h3>
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Nome</th>
            <th style={styles.th}>Descrição</th>
            <th style={styles.th}>Preço</th>
            <th style={styles.th}>Quantidade</th>
            <th style={styles.th}>Ações</th>
          </tr>
        </thead>
        <tbody>
          {products.map(product => (
            <tr key={product.id} style={styles.tr}>
              <td style={styles.td}>{product.name}</td>
              <td style={styles.td}>{product.description}</td>
              <td style={styles.td}>R$ {product.price.toFixed(2)}</td>
              <td style={styles.td}>{product.quantity}</td>
              <td style={styles.td}>
                <button
                  onClick={() => onEdit(product)}
                  style={{ ...styles.button, ...styles.editButton }}
                >
                  Editar
                </button>
                <button
                  onClick={() => onDelete(product.id)}
                  style={{ ...styles.button, ...styles.deleteButton }}
                >
                  Deletar
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

const styles = {
  container: {
    marginTop: '20px'
  },
  empty: {
    textAlign: 'center' as const,
    color: '#666',
    padding: '20px'
  },
  table: {
    width: '100%',
    borderCollapse: 'collapse' as const,
    backgroundColor: 'white',
    boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
  },
  th: {
    backgroundColor: '#007bff',
    color: 'white',
    padding: '12px',
    textAlign: 'left' as const,
    fontWeight: 'bold' as const
  },
  tr: {
    borderBottom: '1px solid #ddd'
  },
  td: {
    padding: '12px',
    textAlign: 'left' as const
  },
  button: {
    padding: '6px 12px',
    border: 'none',
    borderRadius: '4px',
    cursor: 'pointer',
    fontSize: '12px',
    marginRight: '5px'
  },
  editButton: {
    backgroundColor: '#ffc107',
    color: 'black'
  },
  deleteButton: {
    backgroundColor: '#dc3545',
    color: 'white'
  }
};

export default ProductList;
