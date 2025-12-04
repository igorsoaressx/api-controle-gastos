const { Router } = require('express');
const { getCategorias, addCategoria, updateCategoria, deleteCategoria, getCategoriaPorId } = require('../controllers/categoriaController');
const { verificaJWT } = require('../usecases/security'); 

const rotasCategorias = new Router();

rotasCategorias.use(verificaJWT);

rotasCategorias.route('/categoria')
   .get(getCategorias)
   .post(addCategoria)
   .put(updateCategoria);

rotasCategorias.route('/categoria/:id')
   .get(getCategoriaPorId)
   .delete(deleteCategoria);

module.exports = { rotasCategorias };