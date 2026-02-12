// src/features/catalog/components/Filters.tsx
import { useEffect, useState } from 'react';
import { productService } from '../../../services/productService';
import type { ProductFilters } from '../../../types/Product';
import styles from './Filters.module.css';

interface Props {
  filters: ProductFilters;
  setFilters: (f: ProductFilters) => void;
  refreshTrigger?: number; 
}

// O erro 2305 ocorre se aqui estiver 'export default' ou outro nome
export const Filters = ({ filters, setFilters, refreshTrigger }: Props) => {
  const [categories, setCategories] = useState<string[]>([]);

  useEffect(() => {
    productService.getCategories()
      .then(res => setCategories(res.data))
      .catch(err => console.error("Erro ao carregar categorias", err));
  }, [refreshTrigger]);

  return (
    <div className={styles.container}>
      <div className={styles.searchWrapper}>
        <span className={styles.searchIcon}>🔍</span>
        <input 
          type="text"
          placeholder="Buscar produtos..."
          value={filters.nome}
          onChange={e => setFilters({ ...filters, nome: e.target.value })}
          className={styles.search}
        />
      </div>
      
      <div className={styles.selectGroup}>
        <select 
          value={filters.categoria}
          onChange={e => setFilters({ ...filters, categoria: e.target.value })}
          className={styles.select}
        >
          <option value="">📁 Todas as Categorias</option>
          {categories.map(cat => (
            <option key={cat} value={cat}>{cat}</option>
          ))}
        </select>

        <select 
          value={filters.status}
          onChange={e => setFilters({ 
            ...filters, 
            status: e.target.value as ProductFilters['status'] 
          })}
          className={styles.select}
        >
          <option value="disponiveis">✅ Apenas Ativos</option>
          <option value="inativos">🚫 Inativos (Excluídos)</option>
          <option value="esgotados">📦 Sem Estoque</option>
          <option value="todos">👁️ Mostrar Todos</option>
        </select>

        <select 
          value={filters.ordenarPor}
          onChange={e => setFilters({ 
            ...filters, 
            ordenarPor: e.target.value as ProductFilters['ordenarPor'] 
          })}
          className={styles.select}
        >
          <option value="recentes">📊 Ordenar: Recentes</option>
          <option value="menor-preco">📉 Menor Preço</option>
          <option value="maior-preco">📈 Maior Preço</option>
        </select>
      </div>
    </div>
  );
};