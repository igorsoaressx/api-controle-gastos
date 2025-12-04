const { autenticar, cadastrarUsuario } = require('../usecases/security');

const login = async (request, response) => {
    try {
        const { email, senha } = request.body;
        
        const resultado = await autenticar({ email, senha });
        
        if (resultado.auth) {
            response.status(200).json(resultado);
        } else {
            response.status(401).json(resultado);
        }
    } catch (err) {
        response.status(400).json({ status: 'error', message: err });
    }
}

const cadastro = async (request, response) => {
    try {
        const { nome, email, senha, tipo } = request.body;
        const resultado = await cadastrarUsuario({ nome, email, senha, tipo });
        response.status(201).json(resultado); 
    } catch (err) {
        response.status(400).json({ status: 'error', message: err });
    }
}

module.exports = { login, cadastro };