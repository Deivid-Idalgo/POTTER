-- =====================================================================
--  PRODUTO PERSONALIZADO (simulação de encomenda)
--  Página perssonalização -> página propostas -> finalizarCompra
-- =====================================================================

USE potter;

-- 1. Colunas que faltavam na solicitação do cliente
ALTER TABLE produtopersonalizado
  ADD COLUMN materialPersonalizado VARCHAR(20),
  ADD COLUMN arquivoPersonalizado VARCHAR(255),          -- nome da imagem ou do projeto 3D enviado
  ADD COLUMN situacaoPersonalizado VARCHAR(30) DEFAULT 'Proposta enviada',
  ADD COLUMN Cliente_idCliente INT,
  ADD FOREIGN KEY (Cliente_idCliente) REFERENCES cliente (idCliente);

-- 2. O "produto inventado": é o mesmo para qualquer coisa que o cliente pedir.
--    Fica na tabela produto para poder entrar no pedido (itempedido) como os outros.
--    O tipo 'personalizado' não aparece em nenhuma categoria do site.
INSERT INTO produto
  (idProduto, nomeProduto, precoProduto, corProduto, pesoProduto, materialProduto,
   qntProduto, `DescriçãoProduto`, tipoProduto, imgProduto, notaProduto, avaliacoesProduto)
VALUES
  (23, 'Produto personalizado', 149.90, 'Sob encomenda', 0.30, 'PLA',
   999, 'Peça impressa em 3D sob encomenda, feita a partir da ideia do cliente.',
   'personalizado', 'produtoPersonalizado.svg', 5.0, 0);
