import { useState, useEffect } from 'react';
import Item from './components/Item';
import Formulario from './components/Formulario';
import './App.css';

function App() {
  const [jogos, setJogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // Erro do GET

  const [pesquisa, setPesquisa] = useState('');
  const [plataforma, setPlataforma] = useState('Todas');

  useEffect(() => {
    fetch('http://localhost:3000/api/jogos')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Falha ao carregar os dados do servidor.');
        }
        return response.json();
      })
      .then((data) => {
        setJogos(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  // Função para adicionar o item novo ao useState partilhado (Feature A)[cite: 2]
  const handleAddJogo = (novoJogo) => {
    setJogos((prevJogos) => [...prevJogos, novoJogo]);
  };

  // Função para apagar o jogo (Feature B)
  function apagarJogo(id) {
    fetch(`http://localhost:3000/api/jogos/${id}`, {
      method: 'DELETE'
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error('Não foi possível apagar o jogo.');
        }
        setJogos(jogos.filter((jogo) => jogo.id !== id));
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  const jogosFiltrados = jogos.filter((jogo) => {
    const nomeCorresponde = jogo.name.toLowerCase().includes(pesquisa.toLowerCase());
    const plataformaCorresponde = plataforma === 'Todas' || jogo.platform === plataforma;
    return nomeCorresponde && plataformaCorresponde;
  });

  if (loading) return <p>A carregar jogos...</p>;
  if (error) return <p style={{ color: 'red' }}>Erro do GET: {error}</p>;

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Coleção de Jogos</h1>

      {/* Componente do Formulário (Feature A) */}
      <Formulario onAddJogo={handleAddJogo} />

      <hr />

      {/* Controlos de Pesquisa e Filtro (Feature B) */}
      <div style={{ margin: '15px 0' }}>
        <input
          type="text"
          placeholder="Pesquisar jogo..."
          value={pesquisa}
          onChange={(e) => setPesquisa(e.target.value)}
          style={{ marginRight: '10px', padding: '5px' }}
        />

        <select
          value={plataforma}
          onChange={(e) => setPlataforma(e.target.value)}
          style={{ padding: '5px' }}
        >
          <option value="Todas">Todas as plataformas</option>
          <option value="PC">PC</option>
          <option value="Switch">Switch</option>
          <option value="PlayStation">PlayStation</option>
        </select>
      </div>

      <p>
        A mostrar {jogosFiltrados.length} de {jogos.length}
      </p>

      {jogosFiltrados.length === 0 ? (
        <p>Nenhum jogo encontrado.</p>
      ) : (
        jogosFiltrados.map((jogo) => (
          <Item
            key={jogo.id}
            jogo={jogo}
            onDelete={apagarJogo}
          />
        ))
      )}
    </div>
  );
}

export default App;