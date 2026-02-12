import type { Product } from '../../../types/Product';
import { ProductCard } from './ProductCard';
import styles from './ProductGrid.module.css';

interface Props {
  products: Product[];
  onEdit: (p: Product) => void;
  onDelete: (id: string) => void;
  onRefresh: () => void; // <-- Adicionado aqui
}

export const ProductGrid = ({ products, onEdit, onDelete, onRefresh }: Props) => {
  if (products.length === 0) {
    return (
      <div className={styles.emptyContainer}>
        <div className={styles.emptyIcon}>🔍</div>
        <p className={styles.emptyText}>Nenhum produto encontrado para os filtros selecionados.</p>
      </div>
    );
  }

  return (
    <div className={styles.gridContainer}>
      {products.map((product) => (
        <ProductCard 
          key={product.id} 
          product={product} 
          onEdit={onEdit} 
          onDelete={onDelete} 
          onRefresh={onRefresh} // <-- Passando para o card
        />
      ))}
    </div>
  );
};