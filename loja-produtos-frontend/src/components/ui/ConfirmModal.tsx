import styles from './ConfirmModal.module.css';

interface Props {
  isOpen: boolean;
  title: string;
  message: string;
  onConfirm: () => void;
  onCancel: () => void;
}

export const ConfirmModal = ({ isOpen, title, message, onConfirm, onCancel }: Props) => {
  if (!isOpen) return null;

  return (
    <div className={styles.overlay}>
      <div className={styles.modal}>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.message}>{message}</p>
        <div className={styles.actions}>
          <button onClick={onCancel} className={styles.btnCancel}>Cancelar</button>
          <button onClick={onConfirm} className={styles.btnDelete}>🗑️ Excluir</button>
        </div>
      </div>
    </div>
  );
};