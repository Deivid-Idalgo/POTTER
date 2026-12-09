// Endereço da API. Troque se a API estiver em outro lugar.
const API_URL = "http://localhost:3000";

// 1. Pega o id do produto do endereço da página (ex.: pagProduto.html?id=5)
let id = new URLSearchParams(window.location.search).get("id");

// Guarda o produto da página para usar no carrinho
let produto;

// 2. Busca o produto na API e coloca os dados na página
async function carregarProduto() {
    let resposta = await fetch(API_URL + "/produto/" + id);
    produto = await resposta.json();

    let preco = Number(produto.precoProduto).toFixed(2).replace(".", ",");

    document.title = produto.nomeProduto + " | Potter";
    document.getElementById("imagemProduto").src = "../Principal/imgsProdutos/" + produto.imgProduto;
    document.getElementById("imagemProduto").alt = produto.nomeProduto;
    document.getElementById("nomeProduto").textContent = produto.nomeProduto;
    document.getElementById("notaProduto").textContent = produto.notaProduto;
    document.getElementById("avaliacoesProduto").textContent = "(" + produto.avaliacoesProduto + " avaliações)";
    document.getElementById("precoProduto").textContent = "R$ " + preco;
}

carregarProduto();

// 3. Adicionar ao carrinho
// O carrinho fica guardado no navegador (localStorage), numa lista chamada "carrinho".
function adicionarCarrinho() {
    let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
    let quantidade = Number(document.getElementById("quantidade").value);

    // Se o produto já está no carrinho, só soma a quantidade
    let jaTem = false;
    for (let i = 0; i < carrinho.length; i++) {
        if (carrinho[i].id == produto.idProduto) {
            carrinho[i].quantidade += quantidade;
            jaTem = true;
        }
    }

    // Se não está, adiciona o produto novo
    if (!jaTem) {
        carrinho.push({
            id: produto.idProduto,
            nome: produto.nomeProduto,
            preco: Number(produto.precoProduto),
            imagem: produto.imgProduto,
            quantidade: quantidade
        });
    }

    localStorage.setItem("carrinho", JSON.stringify(carrinho));
    alert("Produto adicionado ao carrinho!");
}
