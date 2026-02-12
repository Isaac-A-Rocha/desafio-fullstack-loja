import { useEffect, useState } from 'react';
import type { Product, ProductCreateDto } from '../../../types/Product';
import { Input } from '../../../components/ui/Input';
import styles from './ProductForm.module.css';

interface Props {
  product?: Product;
  onSave: (data: ProductCreateDto) => void;
  onCancel: () => void;
}

export const ProductForm = ({ product, onSave, onCancel }: Props) => {
  const [formData, setFormData] = useState<ProductCreateDto>({
    nome: '',
    descricao: '',
    preco: 0,
    estoque: 0,
    categoria: '',
    imagemUrl: '',
    ativo: true,
  });

  // Sincronização vital: Carrega o estado real do produto (ativo/inativo) ao abrir
  useEffect(() => {
    if (product) {
      setFormData({
        nome: product.nome,
        descricao: product.descricao || '',
        preco: product.preco,
        estoque: product.estoque,
        categoria: product.categoria,
        imagemUrl: product.imagemUrl || '',
        ativo: product.ativo, // Aqui o checkbox assume o valor do banco de dados
      });
    } else {
      setFormData({
        nome: '', descricao: '', preco: 0, estoque: 0, categoria: '', imagemUrl: '', ativo: true
      });
    }
  }, [product]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave(formData); // Envia o formData completo com o status de 'ativo' atualizado
  };

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <div className={styles.modalHeader}>
          <h2>{product ? 'Editar Produto' : 'Novo Produto'}</h2>
          <button onClick={onCancel} className={styles.btnClose}>✖</button>
        </div>
        
        <form onSubmit={handleSubmit} className={styles.formScroll}>
          <Input label="Nome *" value={formData.nome} onChange={e => setFormData({...formData, nome: e.target.value})} />
          
          <div className={styles.row}>
            <Input label="Preço *" type="number" value={formData.preco} onChange={e => setFormData({...formData, preco: Number(e.target.value)})} />
            <Input label="Estoque *" type="number" value={formData.estoque} onChange={e => setFormData({...formData, estoque: Number(e.target.value)})} />
          </div>

          <Input label="Categoria *" value={formData.categoria} onChange={e => setFormData({...formData, categoria: e.target.value})} />
          <Input label="URL Imagem" value={formData.imagemUrl} onChange={e => setFormData({...formData, imagemUrl: e.target.value})} />

          <div className={styles.previewContainer}>
            <p className={styles.previewLabel}>Preview da Imagem:</p>
            <div className={styles.imageBox}>
              <img 
                src={formData.imagemUrl || 'https://via.placeholder.com/150'} 
                alt="Preview" 
                onError={(e) => (e.currentTarget.src = 'https://via.placeholder.com/150?text=Sem+Imagem')}
              />
            </div>
          </div>

          {/* CHECKBOX DE ATIVAÇÃO */}
          <div className={styles.toggleField}>
            <label className={styles.checkboxLabel}>
              <input 
                type="checkbox" 
                checked={formData.ativo} 
                onChange={e => setFormData({...formData, ativo: e.target.checked})} 
              />
              <span>Produto Ativo (Disponível para venda)</span>
            </label>
          </div>

          <div className={styles.actions}>
            <button type="button" onClick={onCancel} className={styles.btnCancel}>Cancelar</button>
            <button type="submit" className={styles.btnSave}>Salvar Produto</button>
          </div>
        </form>
      </div>
    </div>
  );
};