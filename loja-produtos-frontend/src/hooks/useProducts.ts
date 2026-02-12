import { useState, useEffect, useMemo, useCallback } from 'react';
import type { Product, ProductFilters } from '../types/Product';
import { productService } from '../services/productService';

export const useProducts = () => {
  const [allProducts, setAllProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  
  const [filters, setFilters] = useState<ProductFilters>({
    nome: '',
    categoria: '',
    status: 'disponiveis', // Este valor controla o que aparece na tela
    ordenarPor: 'recentes'
  });

  // Buscamos TUDO do banco sem parâmetros de filtro no servidor
  const loadProducts = useCallback(async () => {
    try {
      setLoading(true);
      // Chamada sem parâmetros para garantir que os itens com 'Ativo = 0' venham no JSON
      const { data } = await productService.getAll(); 
      setAllProducts(data);
    } catch (error) {
      console.error("Erro ao carregar produtos:", error);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadProducts();
  }, [loadProducts]);

  const filteredAndSortedProducts = useMemo(() => {
    // 1. FILTRAGEM MANUAL (Garante que os dados do banco apareçam)
    let result = allProducts.filter(p => {
      // Normalização do campo Ativo (suporta boolean ou bit 0/1 do SQL)
      const isAtivoBanco = p.ativo === true || Number(p.ativo) === 1;

      // Lógica do Status baseada na sua seleção
      let matchStatus = true;
      if (filters.status === 'disponiveis') matchStatus = isAtivoBanco;
      else if (filters.status === 'inativos') matchStatus = !isAtivoBanco;
      else if (filters.status === 'esgotados') matchStatus = isAtivoBanco && p.estoque === 0;

      const matchNome = p.nome.toLowerCase().includes(filters.nome.toLowerCase());
      const matchCat = filters.categoria ? p.categoria === filters.categoria : true;

      return matchStatus && matchNome && matchCat;
    });

    // 2. ORDENAÇÃO
    result.sort((a, b) => {
      switch (filters.ordenarPor) {
        case 'menor-preco': return a.preco - b.preco;
        case 'maior-preco': return b.preco - a.preco;
        case 'nome': return a.nome.localeCompare(b.nome);
        default:
          const dateA = a.dataCadastro ? new Date(a.dataCadastro).getTime() : 0;
          const dateB = b.dataCadastro ? new Date(b.dataCadastro).getTime() : 0;
          return dateB - dateA;
      }
    });

    return result;
  }, [allProducts, filters]);

  return { 
    products: filteredAndSortedProducts, 
    loading, 
    filters, 
    setFilters, 
    refresh: loadProducts 
  };
};