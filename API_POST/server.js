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
//    GET  /cliente/1  -> dados do cliente, sem senha  (página finalizarCompra)
//    POST /pedido     -> grava uma compra             (página finalizarCompra)
//    GET  /pedidos/1  -> pedidos de um cliente        (página meusPedidos)
//    GET  /comentarios/5 -> comentários de um produto (página pagProduto)
//    POST /comentario    -> grava um comentário       (página pagProduto)
//    POST /personalizado -> grava uma encomenda       (página perssonalização)
//    GET  /propostas/1   -> propostas de um cliente   (página propostas)
//    GET  /lote/3/1      -> orçamento de lote         (página orcamentoLote)
//    POST /lote/aceitar  -> aceita o lote e cria o pedido (página orcamentoLote)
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
// O site manda: { nome, email, cpf, telefone, senha, cep, rua, numero, complemento, bairro, cidade, estado }
app.post('/cadastro', (req, res) => {
  const { nome, email, cpf, telefone, senha, cep, rua, numero, complemento, bairro, cidade, estado } = req.body;

  // 1. Confere se veio tudo preenchido (o complemento pode ficar vazio)
  if (!nome || !email || !cpf || !telefone || !senha || !cep || !rua || !numero || !bairro || !cidade || !estado) {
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
    const sqlInsere = `INSERT INTO cliente
      (nomeCliente, emailCliente, cpfCliente, telefoneCliente, senhaCliente,
       cepCliente, ruaCliente, numeroCliente, complementoCliente, bairroCliente, cidadeCliente, estadoCliente)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;

    const valores = [nome, email, cpf, telefone, senha, cep, rua, numero, complemento, bairro, cidade, estado];

    db.query(sqlInsere, valores, (err, result) => {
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


// GET /cliente/1 - Busca os dados de um cliente (sem a senha)
// Usado na página finalizarCompra para já preencher o endereço
app.get('/cliente/:id', (req, res) => {
  const sql = `SELECT idCliente, nomeCliente, cepCliente, ruaCliente, numeroCliente,
                      complementoCliente, bairroCliente, cidadeCliente, estadoCliente
               FROM cliente WHERE idCliente = ?`;

  db.query(sql, [req.params.id], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Cliente não encontrado' });
    }
    res.json(results[0]);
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
// =====================================================================

// POST /pedido - Grava uma compra
// O site manda: { idCliente, endereco: {cep, rua, numero, complemento, bairro, cidade, estado},
//                 pagamento, itens: [ { id, quantidade, personalizado }, ... ] }
// "personalizado" só vem quando o item é uma proposta aceita (id da tabela produtopersonalizado)
app.post('/pedido', (req, res) => {
  const { idCliente, endereco, pagamento, itens } = req.body;

  // 1. Confere se veio tudo
  if (!idCliente || !endereco || !pagamento || !itens || itens.length === 0) {
    return res.status(400).json({ error: 'Dados do pedido incompletos' });
  }

  // 2. Busca os preços no banco (não confiamos no preço que vem do site)
  const ids = itens.map(item => item.id);

  db.query('SELECT idProduto, precoProduto FROM produto WHERE idProduto IN (?)', [ids], (err, produtos) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Monta os itens com preço unitário e preço total, e soma o valor do pedido
    let valorPedido = 0;
    const linhas = [];

    for (const item of itens) {
      const produto = produtos.find(p => p.idProduto == item.id);
      if (!produto) {
        return res.status(400).json({ error: 'Produto não encontrado: ' + item.id });
      }

      const precoUnitario = Number(produto.precoProduto);
      const precoTotal = precoUnitario * item.quantidade;
      valorPedido += precoTotal;

      linhas.push({ id: item.id, quantidade: item.quantidade, precoUnitario, precoTotal,
                    personalizado: item.personalizado || null });
    }

    // 3. Grava o pedido
    //    A situação começa sempre como "Preparando" e a entrega é sorteada entre 3 e 10 dias
    const diasEntrega = Math.floor(Math.random() * 8) + 3;

    const sqlPedido = `INSERT INTO pedido
      (dataPedido, valorPedido, \`situaçãoPedido\`, Cliente_idCliente, previsaoEntrega,
       cepPedido, ruaPedido, numeroPedido, complementoPedido, bairroPedido, cidadePedido, estadoPedido, pagamentoPedido)
      VALUES (NOW(), ?, 'Preparando', ?, DATE_ADD(CURDATE(), INTERVAL ? DAY), ?, ?, ?, ?, ?, ?, ?, ?)`;

    const valores = [valorPedido, idCliente, diasEntrega,
      endereco.cep, endereco.rua, endereco.numero, endereco.complemento,
      endereco.bairro, endereco.cidade, endereco.estado, pagamento];

    db.query(sqlPedido, valores, (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      const idPedido = result.insertId;

      // 4. Grava os itens do pedido
      const sqlItens = `INSERT INTO itempedido
        (qntItemPedido, precoUnItemPedido, precoTotal, Pedido_idPedido, Produto_idProduto,
         ProdutoPersonalizado_idProdutoPersonalizado) VALUES ?`;

      const valoresItens = linhas.map(l => [l.quantidade, l.precoUnitario, l.precoTotal, idPedido, l.id, l.personalizado]);

      db.query(sqlItens, [valoresItens], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        // 5. Se tinha proposta personalizada, marca ela como aceita
        const personalizados = linhas.filter(l => l.personalizado).map(l => l.personalizado);

        if (personalizados.length === 0) {
          return res.status(201).json({ message: 'Pedido confirmado', idPedido: idPedido, valorPedido: valorPedido });
        }

        const sqlAceita = `UPDATE produtopersonalizado SET situacaoPersonalizado = 'Proposta aceita'
                           WHERE idProdutoPersonalizado IN (?) AND Cliente_idCliente = ?`;

        db.query(sqlAceita, [personalizados, idCliente], (err) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }
          res.status(201).json({ message: 'Pedido confirmado', idPedido: idPedido, valorPedido: valorPedido });
        });
      });
    });
  });
});


// GET /pedidos/1 - Lista os pedidos de um cliente, com os produtos de cada um
// Usado na página meusPedidos
app.get('/pedidos/:idCliente', (req, res) => {
  const sqlPedidos = 'SELECT * FROM pedido WHERE Cliente_idCliente = ? ORDER BY idPedido DESC';

  db.query(sqlPedidos, [req.params.idCliente], (err, pedidos) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    // Se o cliente ainda não comprou nada, devolve uma lista vazia
    if (pedidos.length === 0) {
      return res.json([]);
    }

    // Busca os itens de todos esses pedidos, junto com o nome e a foto do produto
    const ids = pedidos.map(p => p.idPedido);

    const sqlItens = `SELECT i.*, p.nomeProduto, p.imgProduto
                      FROM itempedido i
                      JOIN produto p ON p.idProduto = i.Produto_idProduto
                      WHERE i.Pedido_idPedido IN (?)`;

    db.query(sqlItens, [ids], (err, itens) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      // Coloca dentro de cada pedido a lista dos seus itens
      for (const pedido of pedidos) {
        pedido.itens = itens.filter(item => item.Pedido_idPedido === pedido.idPedido);
      }

      res.json(pedidos);
    });
  });
});


// =====================================================================
//  COMENTÁRIOS
// =====================================================================

// GET /comentarios/5 - Lista os comentários de um produto, os mais novos primeiro
// Junta com a tabela cliente para mostrar o nome de quem escreveu
app.get('/comentarios/:idProduto', (req, res) => {
  const sql = `SELECT c.idComentario, c.textoComentario, c.dataComentario, cl.nomeCliente
               FROM comentario c
               JOIN cliente cl ON cl.idCliente = c.Cliente_idCliente
               WHERE c.Produto_idProduto = ?
               ORDER BY c.idComentario DESC`;

  db.query(sql, [req.params.idProduto], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});

// POST /comentario - Grava um comentário
// O site manda: { idCliente, idProduto, texto }
app.post('/comentario', (req, res) => {
  const { idCliente, idProduto, texto } = req.body;

  if (!idCliente || !idProduto || !texto) {
    return res.status(400).json({ error: 'Faltam dados do comentário' });
  }

  const sql = `INSERT INTO comentario (textoComentario, dataComentario, Cliente_idCliente, Produto_idProduto)
               VALUES (?, NOW(), ?, ?)`;

  db.query(sql, [texto, idCliente, idProduto], (err, result) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.status(201).json({ message: 'Comentário gravado', idComentario: result.insertId });
  });
});


// =====================================================================
//  PRODUTO PERSONALIZADO  (simulação de encomenda)
//  Qualquer coisa que o cliente pedir recebe a MESMA proposta:
//  o "Produto personalizado" (id 23 da tabela produto), com o mesmo preço e a mesma imagem.
// =====================================================================

const ID_PRODUTO_PERSONALIZADO = 23;

// POST /personalizado - Grava a solicitação do cliente
// O site manda: { idCliente, descricao, tamanho, material, arquivo, quantidade, lote }
// lote = 1 quando veio da página Grandes lotes (quantidade mínima de 50)
app.post('/personalizado', (req, res) => {
  const { idCliente, descricao, tamanho, material, arquivo } = req.body;
  const quantidade = Number(req.body.quantidade);
  const lote = req.body.lote ? 1 : 0;

  if (!idCliente || !descricao || !tamanho || !material || !quantidade) {
    return res.status(400).json({ error: 'Preencha a descrição, o tamanho, o material e a quantidade' });
  }

  if (lote && quantidade < 50) {
    return res.status(400).json({ error: 'Grandes lotes são a partir de 50 unidades' });
  }
  if (!lote && (quantidade < 1 || quantidade > 49)) {
    return res.status(400).json({ error: 'A quantidade deve ser de 1 a 49 (acima disso, use Grandes lotes)' });
  }

  // O preço da proposta é o do produto inventado
  db.query('SELECT precoProduto FROM produto WHERE idProduto = ?', [ID_PRODUTO_PERSONALIZADO], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }

    const preco = results[0].precoProduto;

    const sql = `INSERT INTO produtopersonalizado
      (ProdutoPersonalizadocoldescricaoPersonalizada, tamanhoPersonalizado, materialPersonalizado,
       arquivoPersonalizado, precoPersonalizado, dataSolicitacao, Cliente_idCliente,
       quantidadePersonalizado, lotePersonalizado)
      VALUES (?, ?, ?, ?, ?, NOW(), ?, ?, ?)`;

    const valores = [descricao, tamanho, material, arquivo || null, preco, idCliente, quantidade, lote];

    db.query(sql, valores, (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }
      res.status(201).json({ message: 'Solicitação enviada', idPersonalizado: result.insertId });
    });
  });
});

// GET /propostas/1 - Lista as propostas de orçamento de um cliente, as mais novas primeiro
app.get('/propostas/:idCliente', (req, res) => {
  const sql = `SELECT pp.*, c.nomeCliente, p.idProduto, p.nomeProduto, p.imgProduto
               FROM produtopersonalizado pp
               JOIN cliente c ON c.idCliente = pp.Cliente_idCliente
               JOIN produto p ON p.idProduto = ?
               WHERE pp.Cliente_idCliente = ?
               ORDER BY pp.idProdutoPersonalizado DESC`;

  db.query(sql, [ID_PRODUTO_PERSONALIZADO, req.params.idCliente], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    res.json(results);
  });
});


// ---------- GRANDES LOTES ----------
// Todo orçamento de lote tem um desconto fixo, só para mostrar que tem desconto
const DESCONTO_LOTE = 50;

// GET /lote/3/1 - Busca um orçamento de lote (id 3) do cliente 1, com os dados do cliente
// Usado na página orcamentoLote
app.get('/lote/:id/:idCliente', (req, res) => {
  const sql = `SELECT pp.*, p.nomeProduto, p.imgProduto,
                      c.nomeCliente, c.emailCliente, c.cpfCliente, c.telefoneCliente,
                      c.cepCliente, c.ruaCliente, c.numeroCliente, c.complementoCliente,
                      c.bairroCliente, c.cidadeCliente, c.estadoCliente,
                      i.Pedido_idPedido AS idPedido
               FROM produtopersonalizado pp
               JOIN cliente c ON c.idCliente = pp.Cliente_idCliente
               JOIN produto p ON p.idProduto = ?
               LEFT JOIN itempedido i ON i.ProdutoPersonalizado_idProdutoPersonalizado = pp.idProdutoPersonalizado
               WHERE pp.idProdutoPersonalizado = ? AND pp.Cliente_idCliente = ? AND pp.lotePersonalizado = 1`;

  db.query(sql, [ID_PRODUTO_PERSONALIZADO, req.params.id, req.params.idCliente], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Orçamento não encontrado' });
    }

    const orcamento = results[0];
    orcamento.desconto = DESCONTO_LOTE;
    res.json(orcamento);
  });
});

// POST /lote/aceitar - Aceita o orçamento de lote e já cria o pedido
// O site manda: { idPersonalizado, idCliente, identidade }
// O pedido vai para o endereço do cadastro, com pagamento "Faturado (boleto)"
app.post('/lote/aceitar', (req, res) => {
  const { idPersonalizado, idCliente, identidade } = req.body;

  if (!idPersonalizado || !idCliente || !identidade) {
    return res.status(400).json({ error: 'Envie a foto da identidade para aceitar o orçamento' });
  }

  // 1. Busca o orçamento e o endereço do cliente
  const sqlBusca = `SELECT pp.*, c.* FROM produtopersonalizado pp
                    JOIN cliente c ON c.idCliente = pp.Cliente_idCliente
                    WHERE pp.idProdutoPersonalizado = ? AND pp.Cliente_idCliente = ? AND pp.lotePersonalizado = 1`;

  db.query(sqlBusca, [idPersonalizado, idCliente], (err, results) => {
    if (err) {
      return res.status(500).json({ error: err.message });
    }
    if (results.length === 0) {
      return res.status(404).json({ error: 'Orçamento não encontrado' });
    }

    const o = results[0];
    if (o.situacaoPersonalizado === 'Orçamento aceito') {
      return res.status(409).json({ error: 'Este orçamento já foi aceito' });
    }

    // 2. Calcula os valores (preço unitário x quantidade - desconto)
    const precoUnitario = Number(o.precoPersonalizado);
    const subtotal = precoUnitario * o.quantidadePersonalizado;
    const total = subtotal - DESCONTO_LOTE;

    // Lote demora mais: entrega sorteada entre 20 e 30 dias
    const diasEntrega = Math.floor(Math.random() * 11) + 20;

    // 3. Grava o pedido
    const sqlPedido = `INSERT INTO pedido
      (dataPedido, valorPedido, \`situaçãoPedido\`, Cliente_idCliente, previsaoEntrega,
       cepPedido, ruaPedido, numeroPedido, complementoPedido, bairroPedido, cidadePedido, estadoPedido, pagamentoPedido)
      VALUES (NOW(), ?, 'Preparando', ?, DATE_ADD(CURDATE(), INTERVAL ? DAY), ?, ?, ?, ?, ?, ?, ?, 'Faturado (boleto)')`;

    const valores = [total, idCliente, diasEntrega,
      o.cepCliente, o.ruaCliente, o.numeroCliente, o.complementoCliente,
      o.bairroCliente, o.cidadeCliente, o.estadoCliente];

    db.query(sqlPedido, valores, (err, result) => {
      if (err) {
        return res.status(500).json({ error: err.message });
      }

      const idPedido = result.insertId;

      // 4. Grava o item do pedido, ligado ao orçamento
      const sqlItem = `INSERT INTO itempedido
        (qntItemPedido, precoUnItemPedido, precoTotal, Pedido_idPedido, Produto_idProduto,
         ProdutoPersonalizado_idProdutoPersonalizado) VALUES (?, ?, ?, ?, ?, ?)`;

      db.query(sqlItem, [o.quantidadePersonalizado, precoUnitario, subtotal, idPedido,
                         ID_PRODUTO_PERSONALIZADO, idPersonalizado], (err) => {
        if (err) {
          return res.status(500).json({ error: err.message });
        }

        // 5. Marca o orçamento como aceito e guarda o nome da foto da identidade
        const sqlAceita = `UPDATE produtopersonalizado
                           SET situacaoPersonalizado = 'Orçamento aceito', identidadePersonalizado = ?, dataAceite = NOW()
                           WHERE idProdutoPersonalizado = ?`;

        db.query(sqlAceita, [identidade, idPersonalizado], (err) => {
          if (err) {
            return res.status(500).json({ error: err.message });
          }
          res.status(201).json({ message: 'Orçamento aceito', idPedido: idPedido, total: total });
        });
      });
    });
  });
});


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
