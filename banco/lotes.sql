-- =====================================================================
--  QUANTIDADE E GRANDES LOTES (simulação)
--  Página perssonalização (normal ou ?lote=1) -> orcamentoLote -> meusPedidos
-- =====================================================================

USE potter;

ALTER TABLE produtopersonalizado
  ADD COLUMN quantidadePersonalizado INT DEFAULT 1,      -- quantas unidades o cliente quer
  ADD COLUMN lotePersonalizado TINYINT DEFAULT 0,        -- 1 = pedido de Grandes lotes (50 ou mais)
  ADD COLUMN identidadePersonalizado VARCHAR(255),       -- nome da foto da identidade enviada
  ADD COLUMN dataAceite DATETIME;                        -- quando o orçamento de lote foi aceito
