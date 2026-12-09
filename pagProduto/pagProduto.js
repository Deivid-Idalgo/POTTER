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

// 3. Botão "Adicionar ao carrinho"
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

// 4. Botão "Comprar agora"
// Compra SÓ este produto: guarda ele separado do carrinho, numa lista chamada "compraAgora",
// e abre a finalização com "?agora=1" no endereço.
function comprarAgora() {
    let compraAgora = [{
        id: produto.idProduto,
        nome: produto.nomeProduto,
        preco: Number(produto.precoProduto),
        imagem: produto.imgProduto,
        quantidade: Number(document.getElementById("quantidade").value)
    }];

    localStorage.setItem("compraAgora", JSON.stringify(compraAgora));
    window.location.href = "../finalizarCompra/finalizarCompra.html?agora=1";
}

// 5. Comentários
// Busca os comentários deste produto na API e mostra na lista
async function carregarComentarios() {
    let resposta = await fetch(API_URL + "/comentarios/" + id);
    let comentarios = await resposta.json();

    let lista = document.getElementById("listaComentarios");
    lista.innerHTML = "";

    if (comentarios.length == 0) {
        lista.innerHTML = '<p class="sem-comentarios">Ainda não há comentários. Seja o primeiro!</p>';
        return;
    }

    for (let i = 0; i < comentarios.length; i++) {
        let comentario = comentarios[i];
        let data = new Date(comentario.dataComentario).toLocaleDateString("pt-BR");

        // Monta o comentário com createElement e textContent,
        // assim o que a pessoa escreveu aparece só como texto (não vira HTML)
        let caixa = document.createElement("div");
        caixa.className = "comentario";

        let autor = document.createElement("p");
        autor.className = "autor-comentario";
        autor.textContent = comentario.nomeCliente + " · " + data;

        let texto = document.createElement("p");
        texto.textContent = comentario.textoComentario;

        caixa.appendChild(autor);
        caixa.appendChild(texto);
        lista.appendChild(caixa);
    }
}

carregarComentarios();

// Botão "Comentar": manda o comentário para a API gravar
async function comentar() {
    let idCliente = localStorage.getItem("idCliente");
    let texto = document.getElementById("textoComentario").value.trim();

    if (!idCliente) {
        alert("Faça login para comentar.");
        window.location.href = "../Login/Login.html";
        return;
    }

    if (texto == "") {
        alert("Escreva alguma coisa antes de comentar.");
        return;
    }

    let resposta = await fetch(API_URL + "/comentario", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ idCliente: idCliente, idProduto: id, texto: texto })
    });

    if (resposta.ok) {
        document.getElementById("textoComentario").value = "";
        carregarComentarios();
    } else {
        alert("Não foi possível gravar o comentário.");
    }
}
