import { useEffect, useState } from 'react';
import Item from './components/Item';

function App() {
  const [jogos, setJogos] = useState([]);
  const [erro, setErro] = useState('');

  useEffect(() => {
    fetch('http://localhost:3000/api/jogos')
      .then((resposta) => resposta.json())
      .then((dados) => setJogos(dados))
      .catch(() => setErro('Erro ao carregar os jogos.'));
  }, []);

  function apagarJogo(id) {
    fetch(`http://localhost:3000/api/jogos/${id}`, {
      method: 'DELETE'
    })
      .then((resposta) => {
        if (resposta.status === 204) {
          setJogos(jogos.filter((jogo) => jogo.id !== id));
        } else {
          setErro('Não foi possível apagar o jogo.');
        }
      })
      .catch(() => setErro('Erro ao apagar o jogo.'));
  }

  return (
    <div>
      <h1>Lista de Jogos</h1>

      {erro && <p>{erro}</p>}

      {jogos.map((jogo) => (
        <Item
          key={jogo.id}
          jogo={jogo}
          onDelete={apagarJogo}
        />
      ))}
    </div>
  );
}

export default App;
