-- =====================================================================
--  ENDEREÇO DO CLIENTE (preenchido no Cadastro e usado na compra)
-- =====================================================================

USE potter;

-- 1. Colunas do endereço (o CEP já existia: cepCliente)
ALTER TABLE cliente
  ADD COLUMN ruaCliente VARCHAR(100),
  ADD COLUMN numeroCliente VARCHAR(10),
  ADD COLUMN complementoCliente VARCHAR(60),
  ADD COLUMN bairroCliente VARCHAR(60),
  ADD COLUMN cidadeCliente VARCHAR(60),
  ADD COLUMN estadoCliente CHAR(2);

-- 2. Zera a tabela de clientes (os antigos não tinham todas as informações)
--    e volta a contagem do id para 1
DELETE FROM cliente;
ALTER TABLE cliente AUTO_INCREMENT = 1;
