import { productService } from '../../../services/productService';
import type { Product } from '../../../types/Product';
import styles from './ProductCard.module.css';

interface Props {
  product: Product;
  onEdit: (p: Product) => void;
  onDelete: (id: string) => void;
  onRefresh: () => void; // Adicionamos essa prop para atualizar a lista após reativar
}

export const ProductCard = ({ product, onEdit, onDelete, onRefresh }: Props) => {
  // Normaliza o valor de ativo para booleano (trata 0/1 do banco)
  const isAtivo = product.ativo === true || Number(product.ativo) === 1;

  // Função para reativar o produto usando o Update que já existe no Back
  const handleReativar = async () => {
    try {
      const updatedProduct = { ...product, ativo: true };
      await productService.update(product.id, updatedProduct);
      onRefresh(); // Recarrega a lista para o produto "mudar de aba"
    } catch (err) {
      console.error("Erro ao reativar produto", err);
      alert("Não foi possível reativar o produto.");
    }
  };

  const getStockInfo = () => {
    if (!isAtivo) return { label: 'Inativo', icon: '🚫', type: 'inactive' };
    if (product.estoque === 0) return { label: 'Esgotado', icon: '❌', type: 'danger' };
    if (product.estoque < 10) return { label: `Apenas ${product.estoque} un`, icon: '⚠️', type: 'warning' };
    return { label: `${product.estoque} unidades`, icon: '✅', type: 'success' };
  };

  const status = getStockInfo();

  return (
    <div className={`${styles.card} ${!isAtivo ? styles.inactiveCard : ''}`}>
      <img 
        src={product.imagemUrl || 'https://via.placeholder.com/150'} 
        alt={product.nome} 
        className={styles.image} 
      />
      <span className={styles.category}>{product.categoria}</span>
      <h3 className={styles.name}>{product.nome}</h3>
      <p className={styles.price}>
        {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(product.preco)}
      </p>
      
      <div 
        className={styles.badge} 
        style={{ 
          backgroundColor: `var(--${status.type}-bg)`, 
          color: `var(--${status.type}-text)` 
        }}
      >
        {status.icon} {status.label}
      </div>

      <div className={styles.actions}>
        <button className={styles.btnEdit} onClick={() => onEdit(product)}>✏️ Editar</button>
        
        {isAtivo ? (
          // Se estiver ativo, mostra botão de Excluir
          <button className={styles.btnDelete} onClick={() => onDelete(product.id)}>🗑️ Excluir</button>
        ) : (
          // Se estiver inativo, mostra botão de Reativar
          <button className={styles.btnActivate} onClick={handleReativar}>✅ Reativar</button>
        )}
      </div>
    </div>
  );
};