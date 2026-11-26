API:
 
 
Item de Exemplo
 
json
{
  "id": 1,
  "name": "Celeste",
  "platform": "PC",
  "hours": 40,
  "genre": "Indie"
}

Rotas:
GET /api/jogos recebe nada. responde a retornar um array JSON com todos os itens guardados. status code: 200 OK
POST /api/jogos recebe Um objeto JSON com os dados do novo item (nome e campo de escolha obrigatórios; número \ge 0). Em caso de sucesso, devolve o item recém-criado (com o seu novo id). Em caso de falha na validação, devolve { error } e não guarda. status code: 201 Created (sucesso)400 Bad Request (dados inválidos)
DELETE /api/jogos/:id; recebe o parâmetro id na URL correspondente ao item a eliminar. responde com resposta vazia em caso de sucesso. Se o item não existir, responde com { error }. status code: 204 No Content (sucesso)404 Not Found (item inexistente)
