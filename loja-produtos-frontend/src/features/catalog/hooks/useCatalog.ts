// src/features/catalog/hooks/useCatalog.ts
import { useState, useEffect, useCallback } from 'react';
import type { Product, ProductFilters } from '../../../types/Product';
import { productService } from '../../../services/productService';

// MUDE O NOME AQUI PARA useProducts
export const useProducts = () => { 
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState<ProductFilters>({
    nome: '',
    categoria: '',
    status: 'disponiveis', 
    ordenarPor: 'recentes'
  });

  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      
      // Tradução do status para o booleano que o C# espera
      let ativoParam: boolean | undefined = undefined;
      if (filters.status === 'disponiveis') ativoParam = true;
      if (filters.status === 'inativos') ativoParam = false;

      // Chama o service enviando ?ativo=false quando selecionado
      const { data } = await productService.getAll(filters.nome, ativoParam);
      setProducts(data);
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
    } finally {
      setLoading(false);
    }
  }, [filters.status, filters.nome]);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  return { products, loading, filters, setFilters, refresh: loadProducts };
};