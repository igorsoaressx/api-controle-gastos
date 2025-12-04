const { Router } = require('express');
const { login, cadastro, update } = require('../controllers/authController');
const { verificaJWT } = require('../usecases/security');

const rotasAuth = new Router();

rotasAuth.route('/login')
   .post(login);

rotasAuth.route('/cadastro')
   .post(cadastro);

rotasAuth.route('/atualizar')
   .put(verificaJWT, update);

module.exports = { rotasAuth };