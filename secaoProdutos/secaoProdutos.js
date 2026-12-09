// Endereço da API. Troque se a API estiver em outro lugar.
const API_URL = "http://localhost:3000";

// Nome que aparece no título para cada categoria
const nomesCategorias = {
    colecionaveis: "Colecionáveis",
    decoracao: "Decoração",
    chaveiros: "Chaveiros",
    cozinha: "Cozinha",
    escritorio: "Escritório",
    suportes: "Suportes"
};

// 1. Pega a categoria do endereço da página (ex.: secaoProdutos.html?tipo=cozinha)
let tipo = new URLSearchParams(window.location.search).get("tipo");

document.getElementById("tituloCategoria").textContent = nomesCategorias[tipo];

// 2. Busca os produtos dessa categoria na API e monta os cards
async function carregarProdutos() {
    let resposta = await fetch(API_URL + "/produtos?tipo=" + tipo);
    let produtos = await resposta.json();

    let grade = document.getElementById("gradeProdutos");

    for (let i = 0; i < produtos.length; i++) {
        let produto = produtos[i];
        let preco = Number(produto.precoProduto).toFixed(2).replace(".", ",");

        grade.innerHTML +=
            '<a class="produto" href="../pagProduto/pagProduto.html?id=' + produto.idProduto + '">' +
                '<img src="../Principal/imgsProdutos/' + produto.imgProduto + '" alt="' + produto.nomeProduto + '">' +
                '<div class="informacoes-produto">' +
                    '<h3 class="nome-produto">' + produto.nomeProduto + '</h3>' +
                    '<div class="preco-produto">R$ ' + preco + '</div>' +
                '</div>' +
            '</a>';
    }
}

carregarProdutos();
