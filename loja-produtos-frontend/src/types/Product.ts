export interface Product {
  id: string;
  nome: string;
  descricao?: string;
  preco: number;
  estoque: number;
  categoria: string;
  imagemUrl?: string;
  ativo: boolean;
  dataCadastro?: string;
}

export interface ProductFilters {
  nome: string;
  categoria: string;
  status: "todos" | "disponiveis" | "esgotados" | "inativos";
  ativo?: boolean; // Para bater com o parâmetro da API
  ordenarPor: 'nome' | 'menor-preco' | 'maior-preco' | 'recentes';
}

export type ProductCreateDto = Omit<Product, 'id' | 'dataCadastro'>;