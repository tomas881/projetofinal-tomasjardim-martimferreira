# Projeto Final — Gestão de Jogos

## 1. Tema e equipa

**Tema:** Aplicação de gestão de jogos.

**Elementos do grupo:**
- Tomás Jardim — Feature A: adicionar jogos.
- Martim Ferreira — Feature B: eliminar jogos, pesquisar e filtrar jogos.

## 2. Como executar a aplicação

É necessário ter o Node.js instalado.

### Servidor

Abrir um terminal:

```bash
cd server
npm install
npm start
```

### Cliente

Abrir um segundo terminal:

```bash
cd client
npm install
npm run dev
```

Depois, abrir no navegador o endereço indicado pelo Vite.

## 3. API — Contrato

### GET /api/jogos
Obtém a lista de jogos.

### POST /api/jogos
Adiciona um novo jogo.

### DELETE /api/jogos/:id
Elimina um jogo através do seu ID.

- Se o jogo existir, é eliminado e os dados são guardados.
- Se não existir, devolve o erro 404.

Elimina um jogo através do seu ID.

Parâmetros do pedido:

    id — ID do jogo a eliminar, enviado no URL.

    Não necessita de corpo JSON (body).

Exemplo de pedido:

DELETE /api/jogos/3

Respostas possíveis:

Sucesso — 204 No Content

O jogo foi eliminado e os dados foram guardados no ficheiro jogos.json. Não devolve conteúdo no corpo da resposta.

Jogo não encontrado — 404 Not Found

{
  "error": "Jogo não encontrado."
}

Erro ao guardar — 500 Internal Server Error

{
  "error": "Não foi possível guardar a alteração."
}

## 4. Revisão do colega

### Revisão da Feature A — por Martim

A Feature A permite adicionar novos jogos à lista através de um formulário.
A funcionalidade comunica com o servidor através de um pedido POST, permitindo guardar os novos jogos no ficheiro de dados.
Um dos pontos positivos é que os jogos são adicionados sem ser necessário atualizar manualmente a página.
Também é importante a validação dos campos, que ajuda a evitar a introdução de dados inválidos.
Como melhoria, poderia ser apresentada uma mensagem mais clara ao utilizador quando um jogo é adicionado ou quando ocorre algum erro.

### Revisão da Feature B — por Tomás

A Feature B permite eliminar jogos, pesquisar pelo nome e filtrar os jogos por plataforma.
A funcionalidade de eliminar comunica com o servidor e só remove o jogo da lista quando recebe a confirmação, garantindo que os dados ficam atualizados.
Um dos pontos positivos é a organização das funcionalidades e a facilidade de utilização da pesquisa e dos filtros.
Também é positivo que os jogos eliminados continuem eliminados depois de reiniciar o servidor.
Como melhoria, poderia ser apresentada uma mensagem de confirmação antes de eliminar um jogo, para evitar eliminações acidentais.

## 5. Registo semanal

| Data | Quem | Trabalho realizado | Bloqueios e soluções |
|---|---|---|---|
| 26/11/2026 | Martim e Tomás | Martim criou a base do servidor, organizou as dependências e preparou o export do cliente. Tomás preparou a base do cliente e iniciou o README com a documentação da API. | Foi necessário organizar as dependências do projeto, colocando os módulos na pasta correta do servidor. |
| 01/12/2026 | Martim | Implementação da funcionalidade de eliminar jogos e desenvolvimento da pesquisa por nome e dos filtros por plataforma. | Foi necessário garantir que a eliminação só atualizava a lista depois da confirmação do servidor. A funcionalidade foi testada. |
| 02/12/2026 | Tomás | Desenvolvimento da Feature A, permitindo adicionar novos jogos, e correção de erros de sintaxe durante o desenvolvimento. | Surgiram erros de sintaxe no código, que foram corrigidos através de alterações sucessivas. |
| 03/12/2026 | Martim e Tomás | Integração das funcionalidades A e B, recuperação dos commits antigos de Martim e testes da aplicação com as funcionalidades de adicionar, eliminar, pesquisar e filtrar jogos. | As branches tinham históricos diferentes e surgiram conflitos nos ficheiros `App.jsx` e `server.js`. Foram resolvidos manualmente, preservando as funcionalidades dos dois elementos. |
Data	Quem	Trabalho realizado	Bloqueios e soluções
03/12/2026	Martim e Tomás	Integração das funcionalidades A e B na branch main, testes da aplicação e confirmação do funcionamento de adicionar, eliminar, pesquisar e filtrar jogos.	Existiam históricos diferentes nas branches e conflitos em App.jsx e server.js. Foram resolvidos manualmente e as alterações foram integradas através de um Pull Request.