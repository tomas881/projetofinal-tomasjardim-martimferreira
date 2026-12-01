
import { useState, useEffect } from 'react';
import Item from './components/Item';
import Formulario from './components/Formulario';
import './App.css';

function App() {
  const [jogos, setJogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [pesquisa, setPesquisa] = useState('');
  const [plataforma, setPlataforma] = useState('Todas');

  useEffect(() => {
    fetch('http://localhost:3000/api/jogos')
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error('Erro ao carregar os jogos.');
        }
        return resposta.json();
      })
      .then((dados) => {
        setJogos(dados);
      })
      .catch((err) => {
        setError(err.message);
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  const handleAddJogo = (novoJogo) => {
    setJogos((prevJogos) => [...prevJogos, novoJogo]);
  };

  function apagarJogo(id) {
    fetch(`http://localhost:3000/api/jogos/${id}`, {
      method: 'DELETE'
    })
      .then((resposta) => {
        if (resposta.status !== 204) {
          throw new Error('Não foi possível apagar o jogo.');
        }

        setJogos((prevJogos) =>
          prevJogos.filter((jogo) => jogo.id !== id)
        );
        setError(null);
      })
      .catch((err) => {
        setError(err.message);
      });
  }

  const jogosFiltrados = jogos.filter((jogo) => {
    const nomeCorresponde = jogo.name
      .toLowerCase()
      .includes(pesquisa.toLowerCase());

    const plataformaCorresponde =
      plataforma === 'Todas' || jogo.platform === plataforma;

    return nomeCorresponde && plataformaCorresponde;
  });

  if (loading) {
    return <p>A carregar jogos...</p>;
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Coleção de Jogos</h1>

      <Formulario onAddJogo={handleAddJogo} />

      <hr />

      {error && <p style={{ color: 'red' }}>{error}</p>}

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
