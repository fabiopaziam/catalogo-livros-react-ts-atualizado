import { useState } from 'react';
import { Livro } from '../tipos/Livro';
import styles from './BookForm.module.css';

type Props = {
  onAddLivro: (livro: Omit<Livro, '_id'>) => void;
};

const BookForm = ({ onAddLivro }: Props) => {
  const [title, setTitle] = useState('');
  const [author, setAuthor] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !author) {
      alert('Por favor, preencha o título e o autor.');
      return;
    }
    onAddLivro({
      title,
      author,
      status: 'Não lido',
    });
    setTitle('');
    setAuthor('');
  };

  return (
    <form onSubmit={handleSubmit} className={styles.form}>
      <input
        type="text"
        placeholder="Título do livro"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <input
        type="text"
        placeholder="Autor do livro"
        value={author}
        onChange={(e) => setAuthor(e.target.value)}
      />
      <button type="submit">Adicionar Livro</button>
    </form>
  );
};

export default BookForm;



