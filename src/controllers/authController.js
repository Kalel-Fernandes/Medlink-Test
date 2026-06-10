const authService = require('../services/authService');

exports.login = async (req, res) => {
    const { usuario, senha } = req.body;
    try {
        const resultado = await authService.login(usuario, senha);
        res.json(resultado);
    } catch (error) {
        res.status(401).json({ mensagem: error.message });
    }
};