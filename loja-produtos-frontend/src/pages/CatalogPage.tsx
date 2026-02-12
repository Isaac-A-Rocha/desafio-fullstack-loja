import { useState } from 'react';
import { useProducts } from '../features/catalog/hooks/useCatalog'; 
import { productService } from '../services/productService';
import { ProductCard } from '../features/catalog/components/ProductCard';
import { ProductForm } from '../features/product/components/ProductForm';
import { Filters } from '../features/catalog/components/Filters';
import { ConfirmModal } from '../components/ui/ConfirmModal';
import type { Product } from '../types/Product';
import styles from './CatalogPage.module.css';

export const CatalogPage = () => {
  const { products, loading, filters, setFilters, refresh } = useProducts();
  
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | undefined>();
  const [productToDelete, setProductToDelete] = useState<{id: string, nome: string} | null>(null);

  const onConfirmDelete = async () => {
    if (productToDelete) {
      try {
        await productService.delete(productToDelete.id);
        await refresh(); 
      } catch (err) {
        alert("Erro ao excluir.");
      } finally {
        setProductToDelete(null);
      }
    }
  };

  return (
    <div className={styles.container}>
      <header className={styles.header}>
        <h1 className={styles.title}>Catálogo de Produtos</h1>
        <button 
          onClick={() => { setEditingProduct(undefined); setIsModalOpen(true); }} 
          className={styles.btnPrimary}
        >
          + Novo Produto
        </button>
      </header>

      <Filters filters={filters} setFilters={setFilters} refreshTrigger={products.length} />

      {loading ? (
        <div className={styles.loader}>Carregando...</div>
      ) : (
        <>
          <main className={styles.grid}>
            {products.map((p: Product) => (
              <ProductCard 
                key={p.id} 
                product={p} 
                onEdit={(prod) => { setEditingProduct(prod); setIsModalOpen(true); }} 
                // Ajustado para passar o ID corretamente para o modal
                onDelete={(id: string) => setProductToDelete({ id, nome: p.nome })} 
                // SOLUÇÃO DO ERRO 2741: Passando o refresh para o Card
                onRefresh={refresh} 
              />
            ))}
          </main>
          {products.length === 0 && <div className={styles.empty}>Nenhum produto encontrado.</div>}
        </>
      )}

      {isModalOpen && (
        <ProductForm 
          product={editingProduct} 
          onSave={async (data) => {
            editingProduct ? await productService.update(editingProduct.id, data) : await productService.create(data);
            setIsModalOpen(false);
            refresh();
          }} 
          onCancel={() => setIsModalOpen(false)} 
        />
      )}

      <ConfirmModal 
        isOpen={!!productToDelete} 
        title="Excluir" 
        message={`Desativar ${productToDelete?.nome}?`} 
        onConfirm={onConfirmDelete} 
        onCancel={() => setProductToDelete(null)} 
      />
    </div>
  );
};