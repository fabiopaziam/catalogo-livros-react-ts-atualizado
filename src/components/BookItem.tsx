import { Livro } from '../tipos/Livro';
import styles from './BookItem.module.css';

type Props = {
  livro: Livro;
  onRemove: (id: string) => void;
  onUpdateStatus: (livro: Livro) => void;
};

const BookItem = ({ livro, onRemove, onUpdateStatus }: Props) => {
  
  const itemClasses = `${styles.item} ${livro.status === 'Lido' ? styles.itemLido : ''}`;

  return (
    <div className={itemClasses}>
      <div className={styles.info}>
        <h3>{livro.title}</h3>
        <p>Autor: {livro.author}</p>
        <p>Status: {livro.status}</p>
      </div>
      <div className={styles.actions}>
        <button onClick={() => onUpdateStatus(livro)}>
          {livro.status === 'Lido' ? '↩️' : '✅'}
        </button>
        <button onClick={() => onRemove(livro._id!)}>
          🗑️
        </button>
      </div>
    </div>
  );
};

export default BookItem;










