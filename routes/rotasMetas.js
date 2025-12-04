const { Router } = require('express');
const { getMetas, addMeta, updateMeta, deleteMeta, getMetaPorId } = require('../controllers/metaController');
const { verificaJWT, verificaAdmin } = require('../usecases/security');

const rotasMetas = new Router();

rotasMetas.use(verificaJWT);

rotasMetas.route('/meta')
   .get(getMetas)
   .post(addMeta)
   .put(updateMeta);

rotasMetas.route('/meta/:id')
   .get(getMetaPorId)
   .delete(verificaAdmin, deleteMeta); 

module.exports = { rotasMetas };