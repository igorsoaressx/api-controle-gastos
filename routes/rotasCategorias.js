const { Router } = require('express');
const { getCategorias, addCategoria, updateCategoria, deleteCategoria, getCategoriaPorId } = require('../controllers/categoriaController');
const { verificaJWT, verificaAdmin } = require('../usecases/security'); 
const rotasCategorias = new Router();

rotasCategorias.use(verificaJWT);

rotasCategorias.route('/categoria')
   .get(getCategorias)
   .post(addCategoria)
   .put(updateCategoria);

rotasCategorias.route('/categoria/:id')
   .get(getCategoriaPorId)
   .delete(verificaAdmin, deleteCategoria); 

module.exports = { rotasCategorias };