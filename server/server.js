
const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

const filePath = path.join(__dirname, 'jogos.json');

let jogos = [];

try {
  const data = fs.readFileSync(filePath, 'utf8');
  jogos = JSON.parse(data);
  console.log(`Servidor carregou ${jogos.length} jogos do ficheiro.`);
} catch (error) {
  console.error('Erro ao ler o ficheiro jogos.json:', error);
}

function save() {
  try {
    fs.writeFileSync(filePath, JSON.stringify(jogos, null, 2), 'utf8');
  } catch (error) {
    console.error('Erro ao gravar no ficheiro jogos.json:', error);
    throw error;
  }
}

// GET: apresentar todos os jogos.
app.get('/api/jogos', (req, res) => {
  res.status(200).json(jogos);
});

// FEATURE A: adicionar um jogo.
app.post('/api/jogos', (req, res) => {
  const { name, platform, hours } = req.body;
  const horas = Number(hours);

  if (
    !name ||
    !platform ||
    hours === undefined ||
    hours === null ||
    !Number.isFinite(horas) ||
    horas < 0
  ) {
    return res.status(400).json({
      error: 'Nome e plataforma são obrigatórios, e as horas devem ser um número >= 0.'
    });
  }

  const newId = jogos.length > 0
    ? Math.max(...jogos.map(j => j.id)) + 1
    : 1;

  const novoJogo = {
    id: newId,
    name,
    platform,
    hours: horas
  };

  jogos.push(novoJogo);

  try {
    save();
    return res.status(201).json(novoJogo);
  } catch (error) {
    jogos.pop();
    return res.status(500).json({
      error: 'Não foi possível guardar o novo jogo.'
    });
  }
});

// FEATURE B: apagar um jogo pelo respetivo id.
app.delete('/api/jogos/:id', (req, res) => {
  const id = Number(req.params.id);

  if (!Number.isInteger(id)) {
    return res.status(404).json({ error: 'Jogo não encontrado.' });
  }

  const indice = jogos.findIndex((jogo) => jogo.id === id);

  if (indice === -1) {
    return res.status(404).json({ error: 'Jogo não encontrado.' });
  }

  const jogoRemovido = jogos.splice(indice, 1)[0];

  try {
    save();
    return res.status(204).send();
  } catch (error) {
    jogos.splice(indice, 0, jogoRemovido);
    return res.status(500).json({
      error: 'Não foi possível guardar a alteração.'
    });
  }
});

app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});

module.exports = { jogos, save };
