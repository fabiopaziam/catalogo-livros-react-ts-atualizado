import { Livro } from '../tipos/Livro';
import BookItem from './BookItem';

type Props = {
  livros: Livro[];
  onRemoveLivro: (id: string) => void;
  onUpdateStatus: (livro: Livro) => void;
};

const BookList = ({ livros, onRemoveLivro, onUpdateStatus }: Props) => {
  return (
    <div>
      <h2>Livros Cadastrados</h2>
      {livros.map((livro) => (
        <BookItem
          key={livro._id}
          livro={livro}
          onRemove={onRemoveLivro}
          onUpdateStatus={onUpdateStatus}
        />
      ))}
    </div>
  );
};

export default BookList;






