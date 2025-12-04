const jwt = require('jsonwebtoken');
const bcrypt = require('bcryptjs');
const { pool } = require('../config');

const JWT_SECRET = 'segredo_do_trabalho_seguranca';

const autenticar = async ({ email, senha }) => {
    try {
        const { rows } = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        
        if (rows.length === 0) {
            return { auth: false, message: 'Email não cadastrado!' };
        }

        const usuario = rows[0];
        const senhaValida = await bcrypt.compare(senha, usuario.senha);
        const senhaAdminSQL = (usuario.email === 'admin@teste.com' && senha === usuario.senha);

        if (!senhaValida && !senhaAdminSQL) {
            return { auth: false, message: 'Senha incorreta!' };
        }

        // 3. Gerar o Token JWT
        const token = jwt.sign(
            { email: usuario.email, tipo: usuario.tipo }, 
            JWT_SECRET, 
            { expiresIn: '2h' } 
        );

        return { 
            auth: true, 
            token: token, 
            usuario: { 
                email: usuario.email, 
                nome: usuario.nome, 
                tipo: usuario.tipo 
            } 
        };

    } catch (err) {
        throw "Erro na autenticação: " + err;
    }
}

// Middleware para proteger rotas
function verificaJWT(req, res, next) {
    const token = req.headers['x-access-token'];

    if (!token) return res.status(401).json({ auth: false, message: 'Nenhum token fornecido.' });

    jwt.verify(token, JWT_SECRET, (err, decoded) => {
        if (err) return res.status(500).json({ auth: false, message: 'Falha ao autenticar o token.' });
        req.usuario = decoded;
        next();
    });
}

const cadastrarUsuario = async ({ nome, email, senha, tipo }) => {
    try {
        const { rowCount } = await pool.query('SELECT * FROM usuarios WHERE email = $1', [email]);
        if (rowCount > 0) {
            throw new Error('Email já cadastrado');
        }
        const senhaCriptografada = await bcrypt.hash(senha, 10);
        const tipoUsuario = tipo || 'comum';
        
        await pool.query(
            'INSERT INTO usuarios (nome, email, senha, tipo) VALUES ($1, $2, $3, $4)',
            [nome, email, senhaCriptografada, tipoUsuario]
        );

        return { message: 'Usuário criado com sucesso', email, nome, tipo: tipoUsuario };

    } catch (err) {
        throw "Erro ao cadastrar usuário: " + err;
    }
}

module.exports = {
    autenticar,
    verificaJWT,
    cadastrarUsuario
};