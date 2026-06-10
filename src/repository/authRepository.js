const db = require('../config/database');

exports.buscarPorUsuario = async (usuario) => {
    const resultado = await db.query(
        'SELECT * FROM usuarios WHERE usuario = ?', [usuario]
    );
    return resultado[0];
};