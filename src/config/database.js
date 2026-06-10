require('dotenv').config(); // Carrega as variáveis do .env
const mysql = require('mysql2/promise');

async function checarConexao() {
  try {
    const connection = await mysql.createConnection({
      host: process.env.DB_HOST,
      user: process.env.DB_USER,
      password: process.env.DB_PASSWORD || null,
      database: process.env.DB_NAME,
      port: process.env.DB_PORT || 3306
    });

    console.log('✅ Conexão com o MySQL realizada com sucesso!');
    
    // Fecha a conexão após o teste bem-sucedido
    await connection.end();
  } catch (error) {
    console.error('❌ Erro ao conectar ao banco de dados:');
    console.error(error.message);
  }
}

checarConexao();
