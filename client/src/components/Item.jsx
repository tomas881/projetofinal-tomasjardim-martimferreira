import React from 'react';

function Item({ jogo }) {
  return (
    <div style={{ border: '1px solid #ccc', padding: '10px', margin: '10px', borderRadius: '5px', width: '200px'}}>
      <h3>{jogo.nome}</h3>
      <p><strong>Plataforma:</strong> {jogo.plataform}</p>
      <p><strong>Horas:</strong> {jogo.horas}</p>
    </div>
  );
}

export default Item;