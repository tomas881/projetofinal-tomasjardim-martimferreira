
import { useState, useEffect } from 'react';
import Item from './components/Item';
import './App.css';
 
function App() {
  const [jogos, setJogos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
 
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
 
  if (loading) return <p>A carregar jogos...</p>;
  if (error) return <p style={{ color: 'red' }}>Erro: {error}</p>;
 
  return (
    <div style={{ padding: '20px', fontFamily: 'Arial' }}>
      <h1>Coleção de Jogos</h1>
      {jogos.length === 0 ? (
        <p>Nenhum jogo encontrado.</p>
      ) : (
        jogos.map((jogo) => <Item key={jogo.id} jogo={jogo} />)
      )}
    </div>
  );
}
 
export default App;