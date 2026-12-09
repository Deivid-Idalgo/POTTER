-- =====================================================================
--  PEDIDOS (usados na página finalizarCompra)
--  Rode depois do bancoPOTTER.sql
-- =====================================================================

USE potter;

-- 1. Endereço de entrega e forma de pagamento ficam no pedido
--    (assim cada compra pode ir para um endereço diferente)
ALTER TABLE pedido
  ADD COLUMN cepPedido CHAR(8),
  ADD COLUMN ruaPedido VARCHAR(100),
  ADD COLUMN numeroPedido VARCHAR(10),
  ADD COLUMN complementoPedido VARCHAR(60),
  ADD COLUMN bairroPedido VARCHAR(60),
  ADD COLUMN cidadePedido VARCHAR(60),
  ADD COLUMN estadoPedido CHAR(2),
  ADD COLUMN pagamentoPedido VARCHAR(20);

-- 2. Um item comum não tem produto personalizado,
--    então essa coluna precisa aceitar ficar vazia (NULL)
ALTER TABLE itempedido
  MODIFY ProdutoPersonalizado_idProdutoPersonalizado INT NULL;
