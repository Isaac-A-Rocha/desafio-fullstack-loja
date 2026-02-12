import { useProducts } from '../features/catalog/hooks/useCatalog';
import styles from './DashboardPage.module.css';

export const DashboardPage = () => {
  // Buscamos os produtos sem filtros iniciais para o painel geral
  const { products, loading } = useProducts();

  if (loading) return <div className={styles.loader}>Carregando indicadores...</div>;

  // --- Lógica de Negócio ---
  const totalGeral = products.length;
  const ativos = products.filter(p => p.ativo).length;
  const inativos = totalGeral - ativos;

  const valorEstoque = products.reduce((acc, p) => p.ativo ? acc + (p.preco * p.estoque) : acc, 0);
  
  const estoqueBaixo = products.filter(p => p.ativo && p.estoque < 10);
  
  const maisCaro = [...products].sort((a, b) => b.preco - a.preco)[0];
  const maisBarato = [...products].sort((a, b) => a.preco - b.preco)[0];

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Painel de Controle</h1>

      <div className={styles.statsGrid}>
        {/* Card: Status Geral */}
        <div className={styles.card}>
          <h3>📊 Inventário</h3>
          <div className={styles.row}>
            <span>Total:</span> <strong>{totalGeral}</strong>
          </div>
          <div className={styles.row}>
            <span>Ativos:</span> <span className={styles.textSuccess}>{ativos}</span>
          </div>
          <div className={styles.row}>
            <span>Inativos:</span> <span className={styles.textDanger}>{inativos}</span>
          </div>
        </div>

        {/* Card: Financeiro */}
        <div className={styles.card}>
          <h3>💰 Financeiro</h3>
          <span>Valor Total em Estoque:</span>
          <p className={styles.bigNumber}>
            {new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(valorEstoque)}
          </p>
        </div>

        {/* Card: Extremos de Preço */}
        <div className={styles.card}>
          <h3>🏷️ Destaques de Preço</h3>
          <small>Mais Caro:</small>
          <p>{maisCaro?.nome} - <strong>{maisCaro?.preco.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}</strong></p>
          <hr />
          <small>Mais Barato:</small>
          <p>{maisBarato?.nome} - <strong>{maisBarato?.preco.toLocaleString('pt-BR', {style: 'currency', currency: 'BRL'})}</strong></p>
        </div>
      </div>

      {/* Seção de Alertas */}
      <div className={styles.alertSection}>
        <h3>⚠️ Alerta de Reposição ({estoqueBaixo.length})</h3>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Produto</th>
              <th>Categoria</th>
              <th>Qtd Atual</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {estoqueBaixo.map(p => (
              <tr key={p.id}>
                <td>{p.nome}</td>
                <td>{p.categoria}</td>
                <td className={styles.textDanger}><strong>{p.estoque}</strong></td>
                <td><span className={styles.badgeWarning}>Estoque Baixo</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};