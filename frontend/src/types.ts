// Interface que define a estrutura de um Produto (igual ao backend)
export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  quantity: number;
  createdAt: Date;
  updatedAt: Date;
}

// Interface para criar produto (sem id e datas)
export interface ProductCreate {
  name: string;
  description: string;
  price: number;
  quantity: number;
}
