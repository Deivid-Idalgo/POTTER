-- =====================================================================
--  PRODUTOS DO SITE POTTER
--  Rode este script no Workbench, depois do bancoPOTTER.sql
-- =====================================================================

USE potter;

-- 1. Novas colunas da tabela produto
--    tipoProduto = categoria do produto (é por ela que a página busca os produtos)
--    imgProduto  = nome do arquivo da foto (fica na pasta Principal/imgsProdutos)
ALTER TABLE produto
  ADD COLUMN tipoProduto VARCHAR(30),
  ADD COLUMN imgProduto VARCHAR(100);

-- 2. Cadastro dos produtos
--    Categorias (tipoProduto): colecionaveis, decoracao, chaveiros, cozinha, escritorio, suportes
INSERT INTO produto
  (nomeProduto, corProduto, pesoProduto, materialProduto, qntProduto, precoProduto, DescriçãoProduto, tipoProduto, imgProduto)
VALUES
-- COLECIONÁVEIS
('miniatura The Knight',          'Preto e branco', 120.00, 'Resina', 10, 40.90, 'Miniatura do cavaleiro de Hollow Knight, pintada à mão.',            'colecionaveis', 'miniatura_The_Knight.png'),
('funco pop Satoru Gojo',         'Colorido',       150.00, 'Resina', 10, 35.90, 'Boneco estilo funco do Satoru Gojo, de Jujutsu Kaisen.',            'colecionaveis', 'gojofunco.png'),
('funco do Luffy',                'Colorido',       150.00, 'Resina', 10, 40.90, 'Boneco estilo funco do Luffy, de One Piece.',                       'colecionaveis', 'luffyfunco.png'),
('funco do Zoro',                 'Colorido',       150.00, 'Resina', 10, 40.90, 'Boneco estilo funco do Zoro, de One Piece.',                        'colecionaveis', 'funcozoro.png'),
('figure Nezuko Demon Slayer',    'Colorido',       200.00, 'Resina',  8, 39.90, 'Figure da Nezuko, de Demon Slayer, com base.',                      'colecionaveis', 'figurenezuco.png'),
('figure Hu Tao Genshin Impact',  'Colorido',       250.00, 'Resina',  5, 90.90, 'Figure detalhada da Hu Tao, de Genshin Impact, com base.',          'colecionaveis', 'figurehutao.png'),

-- DECORAÇÃO
('decoração impostor Among Us',   'Vermelho',       180.00, 'PLA',    15, 40.90, 'Enfeite do impostor de Among Us para mesa ou estante.',             'decoracao',     'amongus.png'),
('polvo decorativo articulado',   'Colorido',        90.00, 'PLA',    20, 42.90, 'Polvo com tentáculos articulados que se mexem.',                    'decoracao',     'polvoarticulado.png'),

-- CHAVEIROS
('chaveiro de esqueleto',         'Branco',          10.00, 'PLA',    50,  6.90, 'Chaveiro em formato de esqueleto.',                                 'chaveiros',     'chaveiroesqueleto.png'),
('chaveiro de tubarão',           'Azul',            10.00, 'PLA',    50,  6.90, 'Chaveiro em formato de tubarão.',                                   'chaveiros',     'chaveiroDeTubarão.png'),
('chaveiro de cruz',              'Dourado',         10.00, 'PLA',    50,  6.90, 'Chaveiro em formato de cruz.',                                      'chaveiros',     'chaveirocristão.png'),

-- COZINHA
('porta papel toalha',            'Verde',          350.00, 'PETG',   10, 39.90, 'Suporte para papel toalha com porta guardanapos de folha.',         'cozinha',       'portapapeltolha.png'),
('porta ovos',                    'Branco',         200.00, 'PETG',   10, 32.90, 'Suporte organizador para ovos.',                                    'cozinha',       'portaovos.png'),
('fruteira',                      'Verde',          400.00, 'PETG',   10, 28.90, 'Fruteira vazada para mesa ou bancada.',                             'cozinha',       'fruteiras.png'),
('porta copos Squirtle',          'Azul',           150.00, 'PLA',    12, 36.90, 'Porta copos com o tema do Squirtle, de Pokémon.',                   'cozinha',       'portacopossquirtle.png'),
('copos coluna espinhal',         'Branco',         120.00, 'PETG',   12, 19.90, 'Copos em formato de coluna espinhal.',                              'cozinha',       'canecasdecolunaespinhal.png'),
('dispensador de bebida polvo',   'Branco',         300.00, 'PETG',    8, 30.90, 'Dispensador de bebida em formato de polvo que serve vários copos.', 'cozinha',       'dispensadorpolvo.png'),
('dispenser em formato de baleia','Azul',           180.00, 'PETG',   10, 15.90, 'Dispenser em formato de baleia.',                                   'cozinha',       'dispenserbaleia.png'),

-- ESCRITÓRIO
('porta lápis de queijo',         'Amarelo',        150.00, 'PLA',    15, 20.90, 'Porta lápis em formato de queijo.',                                 'escritorio',    'portalapisdequeijo.png'),
('marca-página monstro do lago',  'Azul',            15.00, 'PLA',    30, 18.90, 'Marca-página em formato de monstro do lago.',                       'escritorio',    'marcapaginadetubarão.png'),

-- SUPORTES
('apoiador de fone de gatinho',   'Colorido',       250.00, 'PLA',    10, 89.90, 'Suporte de fone de ouvido em formato de gatinho.',                  'suportes',      'apoiadordefonegato.png'),
('apoiador de fone estátua Moai', 'Cinza',          400.00, 'PLA',    10, 79.90, 'Suporte de fone de ouvido em formato de estátua Moai.',             'suportes',      'apoiadordefoneestatua.png');
