const { Router } = require('express');
const { login, cadastro } = require('../controllers/authController');

const rotasAuth = new Router();

rotasAuth.route('/login')
   .post(login);

rotasAuth.route('/cadastro')
   .post(cadastro);

module.exports = { rotasAuth };