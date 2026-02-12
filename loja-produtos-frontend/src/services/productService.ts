import axios from 'axios';
import type { Product, ProductCreateDto } from '../types/Product';

const api = axios.create({
  baseURL: 'https://localhost:7193/api'
});

export const productService = {
  // O parâmetro 'ativo' aqui é a chave para buscar os inativos do banco
  getAll: (nome?: string, ativo?: boolean) => 
    api.get<Product[]>('/Produtos', { params: { nome, ativo } }),
    
  getById: (id: string) => 
    api.get<Product>(`/Produtos/${id}`),
    
  create: (data: ProductCreateDto) => 
    api.post<Product>('/Produtos', data),
    
  update: (id: string, data: ProductCreateDto) => 
    api.put(`/Produtos/${id}`, data),
    
  delete: (id: string) => 
    api.delete(`/Produtos/${id}`),
    
  getCategories: () => 
    api.get<string[]>('/Produtos/categorias')
};