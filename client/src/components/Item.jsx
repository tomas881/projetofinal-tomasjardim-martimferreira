function Item({ jogo, onDelete }) {
  return (
    <div>
      <h2>{jogo.name}</h2>
      <p>Plataforma: {jogo.platform}</p>
      <p>Horas: {jogo.hours}</p>
      <button onClick={() => onDelete(jogo.id)}>
        Apagar
      </button>
    </div>
  );
}

export default Item;
