const authRepository = require('../repository/authRepository');
const bcrypt = require('bcrypt');

exports.login = async (usuario, senha) => {
    const user = await authRepository.buscarPorUsuario(usuario);

    if (!user) throw new Error('Usuário não encontrado');

    const senhaCorreta = await bcrypt.compare(senha, user.senha);
    if (!senhaCorreta) throw new Error('Senha incorreta');

    return { perfil: user.perfil }; // 'medico', 'enfermeiro' ou 'secretario'
};