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
  console.log(`> Servidor carregou ${jogos.length} jogos do ficheiro.`);
} catch (error) {
  console.error('Erro ao ler o ficheiro jogos.json:', error);
}


function save() {
  try {
    fs.writeFileSync(filePath, JSON.stringify(jogos, null, 2), 'utf8');
  } catch (error) {
    console.error('Erro ao gravar no ficheiro jogos.json:', error);
  }
}

app.get('/api/jogos', (req, res) => {
  res.json(jogos);
});


app.listen(PORT, () => {
  console.log(`Servidor a correr em http://localhost:${PORT}`);
});

module.exports = { jogos, save };

