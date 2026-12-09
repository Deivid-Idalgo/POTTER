-- =====================================================================
--  COMENTÁRIOS DOS PRODUTOS (página pagProduto)
-- =====================================================================

USE potter;

-- Cada comentário guarda o texto, a data, quem escreveu e em qual produto
CREATE TABLE comentario (
  idComentario INT NOT NULL AUTO_INCREMENT,
  textoComentario VARCHAR(500) NOT NULL,
  dataComentario DATETIME NOT NULL,
  Cliente_idCliente INT NOT NULL,
  Produto_idProduto INT NOT NULL,
  PRIMARY KEY (idComentario),
  FOREIGN KEY (Cliente_idCliente) REFERENCES cliente (idCliente),
  FOREIGN KEY (Produto_idProduto) REFERENCES produto (idProduto)
);
