const { Router } = require('express');
const { getTransacoes, addTransacao, updateTransacao, deleteTransacao, getTransacaoPorId } = require('../controllers/transacaoController');
const { verificaJWT, verificaAdmin } = require('../usecases/security');

const rotasTransacoes = new Router();

rotasTransacoes.use(verificaJWT);

rotasTransacoes.route('/transacao')
   .get(getTransacoes)
   .post(addTransacao)
   .put(updateTransacao);

rotasTransacoes.route('/transacao/:id')
   .get(getTransacaoPorId)
   .delete(verificaAdmin, deleteTransacao); 

module.exports = { rotasTransacoes };