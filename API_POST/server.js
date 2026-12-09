// =====================================================================
//  API DO SITE POTTER
// =====================================================================
//
//  Como ligar:
//    1. Na primeira vez, dentro da pasta API_POST:  npm install
//    2. Para ligar a API:                           node server.js
//       (ou "nodemon server.js", que reinicia sozinho quando você salva)
//
//  Os dados do banco (usuário, senha, nome do banco) ficam no arquivo .env
//  A conexão com o banco fica no arquivo db.js
//
//  ROTAS DESTA API (o que o site pode pedir):
//    POST /cadastro   -> grava um cliente novo        (página Cadastro)
//    POST /login      -> confere e-mail e senha       (página Login)
//    GET  /produtos   -> produtos de uma categoria    (página secaoProdutos)
//    GET  /produto/5  -> um produto pelo id           (página pagProduto)
//
//  Para criar uma rota nova, copie o MODELO que está no fim deste arquivo.
//  Depois de mudar este arquivo, reinicie a API (Ctrl+C e node server.js).
// =====================================================================


// ---------------------------------------------------------------------
//  CONFIGURAÇÃO (não precisa mexer)
// ---------------------------------------------------------------------
const express = require('express');
const cors = require('cors');
const db = require('./db');
require('dotenv').config();

const app = express();
app.use(express.json()); // permite receber dados em JSON do site
app.use(cors());         // permite que o site (outra porta) chame a API

const PORT = process.env.PORT || 3000;


// =====================================================================
//  CLIENTES  (tabela: cliente)
// =====================================================================

// POST /cadastro - Grava um cliente novo
// O site manda: { nome, email, cpf, cep, telefone, senha }
app.post('/cadastro', (req, res) => {
  const { nome, email, cpf, cep, telefone, senha } = req.body;

  // 1. Confere se veio tudo preenchido
  if (!nome || !email || !cpf || !cep || !telefone || !senha) {
    return res.status(400).json({ error: 'Preencha todos os campos' });
  }

  // 2. Confere se o e-mail já existe
  const sqlBusca = 'SELECT idCliente FROM cliente WHERE emailCliente = ?';

  db.query(sqlBusca, [email], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length > 0) {
      return res.status(409).json({ error: 'Este e-mail já está cadastrado' });
    }

    // 3. Grava o cliente no banco
    const sqlInsere = 'INSERT INTO cliente (nomeCliente, emailCliente, cpfCliente, cepCliente, telefoneCliente, senhaCliente) VALUES (?, ?, ?, ?, ?, ?)';

    db.query(sqlInsere, [nome, email, cpf, cep, telefone, senha], (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ message: 'Cliente cadastrado com sucesso', id: result.insertId });
    });
  });
});


// POST /login - Confere se o e-mail e a senha estão certos
// O site manda: { email, senha }
app.post('/login', (req, res) => {
  const { email, senha } = req.body;

  // 1. Confere se veio tudo preenchido
  if (!email || !senha) {
    return res.status(400).json({ error: 'Preencha e-mail e senha' });
  }

  // 2. Procura um cliente com esse e-mail e essa senha
  const sql = 'SELECT idCliente, nomeCliente FROM cliente WHERE emailCliente = ? AND senhaCliente = ?';

  db.query(sql, [email, senha], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // 3. Se não achou ninguém, os dados estão errados
    if (results.length === 0) {
      return res.status(401).json({ error: 'E-mail ou senha incorretos' });
    }

    res.json({ message: 'Login realizado', id: results[0].idCliente, nome: results[0].nomeCliente });
  });
});


// =====================================================================
//  PRODUTOS  (tabela: produto)
// =====================================================================

// GET /produtos?tipo=chaveiros - Busca os produtos de uma categoria
// O site manda o tipo no endereço, por exemplo: /produtos?tipo=cozinha
app.get('/produtos', (req, res) => {
  const tipo = req.query.tipo;

  const sql = 'SELECT * FROM produto WHERE tipoProduto = ?';

  db.query(sql, [tipo], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});


// GET /produto/5 - Busca UM produto pelo id (página pagProduto)
app.get('/produto/:id', (req, res) => {
  const id = req.params.id;

  const sql = 'SELECT * FROM produto WHERE idProduto = ?';

  db.query(sql, [id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Se não achou nenhum produto com esse id
    if (results.length === 0) {
      return res.status(404).json({ error: 'Produto não encontrado' });
    }

    res.json(results[0]);
  });
});


// =====================================================================
//  PEDIDOS  (tabelas: pedido e itempedido)
//  Coloque aqui as rotas de pedidos quando precisar.
// =====================================================================


// =====================================================================
//  MODELO PARA CRIAR UMA ROTA NOVA
//  Copie, tire as barras // do começo das linhas e troque o que precisar.
// =====================================================================
//
//  BUSCAR dados (GET):
//
//  app.get('/nomeDaRota', (req, res) => {
//    const sql = 'SELECT * FROM nomeDaTabela';
//
//    db.query(sql, (err, results) => {
//      if (err) {
//        return res.status(500).json({ error: err.message });
//      }
//      res.json(results);
//    });
//  });
//
//  GRAVAR dados (POST):
//
//  app.post('/nomeDaRota', (req, res) => {
//    const { campo1, campo2 } = req.body;
//
//    const sql = 'INSERT INTO nomeDaTabela (coluna1, coluna2) VALUES (?, ?)';
//
//    db.query(sql, [campo1, campo2], (err, result) => {
//      if (err) {
//        return res.status(500).json({ error: err.message });
//      }
//      res.status(201).json({ message: 'Gravado com sucesso', id: result.insertId });
//    });
//  });


// ---------------------------------------------------------------------
//  LIGA O SERVIDOR (deixe sempre no fim do arquivo)
// ---------------------------------------------------------------------
app.listen(PORT, () => {
  console.log(`Servidor rodando na porta ${PORT}`);
});
