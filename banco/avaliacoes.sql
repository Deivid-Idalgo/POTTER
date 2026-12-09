-- =====================================================================
--  AVALIAÇÕES DOS PRODUTOS (usadas na página pagProduto)
--  Rode depois do produtos.sql
-- =====================================================================

USE potter;

-- notaProduto       = nota de 0 a 5 (ex.: 4.8)
-- avaliacoesProduto = quantas pessoas avaliaram
ALTER TABLE produto
  ADD COLUMN notaProduto DECIMAL(2,1),
  ADD COLUMN avaliacoesProduto INT;

-- Valores de exemplo (troque pelos reais quando tiver)
UPDATE produto SET notaProduto = 4.9, avaliacoesProduto = 124 WHERE idProduto IN (1, 6, 21);
UPDATE produto SET notaProduto = 4.8, avaliacoesProduto = 98  WHERE idProduto IN (2, 3, 4, 5, 22);
UPDATE produto SET notaProduto = 4.7, avaliacoesProduto = 76  WHERE idProduto IN (7, 8, 12, 15, 17);
UPDATE produto SET notaProduto = 4.6, avaliacoesProduto = 152 WHERE idProduto IN (9, 10, 11);
UPDATE produto SET notaProduto = 4.5, avaliacoesProduto = 43  WHERE idProduto IN (13, 14, 16, 18, 19, 20);
