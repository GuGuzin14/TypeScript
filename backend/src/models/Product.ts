// Interface para definir a estrutura de um Produto
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
}

// Classe para armazenar produtos em memória (simula um banco de dados)
class ProductModel {
  private products: Product[] = [];

  // CREATE - Criar um novo produto
  create(product: Omit<Product, 'id' | 'createdAt' | 'updatedAt'>): Product {
    const newProduct: Product = {
      id: require('uuid').v4(),
      ...product,
      createdAt: new Date(),
      updatedAt: new Date()
    };
    this.products.push(newProduct);
    return newProduct;
  }

  // READ - Buscar todos os produtos
  findAll(): Product[] {
    return this.products;
  }

  // READ - Buscar produto por ID
  findById(id: string): Product | undefined {
    return this.products.find(product => product.id === id);
  }

  // UPDATE - Atualizar produto
  update(id: string, productData: Partial<Omit<Product, 'id' | 'createdAt'>>): Product | undefined {
    const index = this.products.findIndex(product => product.id === id);
    if (index === -1) return undefined;

    this.products[index] = {
      ...this.products[index],
      ...productData,
      updatedAt: new Date()
    };

    return this.products[index];
  }

  // DELETE - Deletar produto
  delete(id: string): boolean {
    const index = this.products.findIndex(product => product.id === id);
    if (index === -1) return false;

    this.products.splice(index, 1);
    return true;
  }
}

export default new ProductModel();
