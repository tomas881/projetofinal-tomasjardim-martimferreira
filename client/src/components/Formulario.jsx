import { useState } from 'react';

function Formulario({ onAddJogo }) {
  const [name, setName] = useState('');
  const [platform, setPlatform] = useState('PC');
  const [hours, setHours] = useState('');
  
  const [formError, setFormError] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setFormError(null);
    setIsSubmitting(true);

    try {
      const response = await fetch('http://localhost:3000/api/jogos', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, platform, hours: Number(hours) })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || 'Erro ao submeter o jogo.');
      }

      onAddJogo(data); // Adiciona à lista sem recarregar[cite: 2]
      setName('');
      setPlatform('PC');
      setHours('');
    } catch (err) {
      setFormError(err.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ border: '1px solid #ccc', padding: '15px', marginBottom: '20px', borderRadius: '5px' }}>
      <h3>Adicionar Novo Jogo</h3>
      
      {/* Erro do formulário separado do erro do GET */}
      {formError && <p style={{ color: 'red', fontWeight: 'bold' }}>{formError}</p>}

      <div style={{ margin: '10px 0' }}>
        <label>Nome: </label>
        <input 
          type="text" 
          value={name} 
          onChange={(e) => setName(e.target.value)} 
          required 
        />
      </div>

      <div style={{ margin: '10px 0' }}>
        <label>Plataforma: </label>
        <select value={platform} onChange={(e) => setPlatform(e.target.value)}>
          <option value="PC">PC</option>
          <option value="Switch">Switch</option>
          <option value="PlayStation">PlayStation</option>
        </select>
      </div>

      <div style={{ margin: '10px 0' }}>
        <label>Horas: </label>
        <input 
          type="number" 
          min="0" 
          value={hours} 
          onChange={(e) => setHours(e.target.value)} 
          required 
        />
      </div>

      {/* Botão desativado enquanto envia[cite: 2] */}
      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'A enviar...' : 'Adicionar Jogo'}
      </button>
    </form>
  );
}

export default Formulario;