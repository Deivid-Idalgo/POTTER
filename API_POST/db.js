const mysql = require('mysql2');
require('dotenv').config();

const connection = mysql.createConnection({
  host: process.env.DB_HOST,
  user: process.env.DB_USER,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  port: process.env.DB_PORT,
  // O MySQL 8 exige conexão criptografada (TLS) para este tipo de login.
  // O certificado dele é gerado na instalação (autoassinado), por isso
  // não verificamos o certificado. Use isso só com o banco local.
  ssl: { rejectUnauthorized: false }
});

connection.connect(err => {
  if (err) {
    console.error('Erro ao conectar no banco de dados:', err);
    return;
  }
  console.log('Conectado ao banco de dados MySQL!');
});

module.exports = connection;
