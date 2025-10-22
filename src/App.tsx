import { useState, useEffect } from 'react';
import axios from 'axios';
import { Livro } from './tipos/Livro';
import BookList from './components/BookList';
import BookForm from './components/BookForm';
import './App.css';

const API_URL = 'https://crudcrud.com/api/95c1835713ca48dfbc240180d398df0f/livros';

function App( ) {
  const [livros, setLivros] = useState<Livro[]>([]);

  useEffect(() => {
    const fetchLivros = async () => {
      try {
        const resposta = await axios.get<Livro[]>(API_URL);
        setLivros(resposta.data);
      } catch (error) {
        console.error("Erro ao buscar livros:", error);
      }
    };
    fetchLivros();
  }, []);

  const handleAdicionarLivro = async (novoLivro: Omit<Livro, '_id'>) => {
    try {
      const resposta = await axios.post<Livro>(API_URL, novoLivro);
      setLivros(prevLivros => [...prevLivros, resposta.data]);
    } catch (error) {
      console.error("Erro ao adicionar livro:", error);
    }
  };

  const handleRemoverLivro = async (id: string) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setLivros(prevLivros => prevLivros.filter(livro => livro._id !== id));
    } catch (error) {
      console.error("Erro ao remover livro:", error);
    }
  };

  const handleAtualizarStatus = async (livro: Livro) => {
    const novoStatus = livro.status === 'Lido' ? 'Não lido' : 'Lido';
    
    const { _id, ...dadosParaAtualizar } = livro;
    dadosParaAtualizar.status = novoStatus;

    try {
      await axios.put(`${API_URL}/${livro._id}`, dadosParaAtualizar);

      setLivros(prevLivros => 
        prevLivros.map(l => 
          l._id === livro._id ? { ...l, status: novoStatus } : l
        )
      );
    } catch (error) {
      console.error("Erro ao atualizar status:", error);
    }
  };

  return (
    <div className="App">
      <h1>Catálogo de Livros</h1>
      <BookForm onAddLivro={handleAdicionarLivro} />
      <BookList 
        livros={livros} 
        onRemoveLivro={handleRemoverLivro}
        onUpdateStatus={handleAtualizarStatus} 
      />
    </div>
  );
}

export default App;





