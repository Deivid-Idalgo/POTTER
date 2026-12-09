-- =====================================================================
--  PREVISÃO DE ENTREGA (usada na página meusPedidos)
-- =====================================================================

USE potter;

-- Data em que o pedido chega. É sorteada pela API quando o pedido é feito
-- (entre 3 e 10 dias depois da compra) e fica guardada aqui.
ALTER TABLE pedido
  ADD COLUMN previsaoEntrega DATE;

-- Pedidos antigos, feitos antes desta coluna existir, ganham uma data sorteada também
UPDATE pedido
  SET previsaoEntrega = DATE_ADD(DATE(dataPedido), INTERVAL FLOOR(3 + RAND() * 8) DAY)
  WHERE previsaoEntrega IS NULL;
