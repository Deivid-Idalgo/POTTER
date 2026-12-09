-- Rode este script no MySQL (Workbench) dentro do banco que está no DB_NAME do seu .env

CREATE TABLE alunos (
  id INT AUTO_INCREMENT PRIMARY KEY,   -- o banco cria o ID sozinho
  nome VARCHAR(100) NOT NULL,
  nota1 DECIMAL(4,2) NOT NULL,         -- aceita notas como 7.50
  nota2 DECIMAL(4,2) NOT NULL,
  nota3 DECIMAL(4,2) NOT NULL,
  nota4 DECIMAL(4,2) NOT NULL
);
