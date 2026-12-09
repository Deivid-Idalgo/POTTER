// Carrinho: mostra os produtos que foram adicionados na página de produto.
// Eles ficam guardados no navegador (localStorage), numa lista chamada "carrinho".

let carrinho = JSON.parse(localStorage.getItem("carrinho")) || [];
let lista = document.getElementById("listaCarrinho");
let total = 0;

// Deixa o número no formato R$ 0,00
function formatarPreco(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

// Se o carrinho estiver vazio
if (carrinho.length == 0) {
    lista.innerHTML = "<p>Seu carrinho está vazio.</p>";
}

// Monta uma linha para cada produto e soma o total
for (let i = 0; i < carrinho.length; i++) {
    let item = carrinho[i];
    let subtotal = item.preco * item.quantidade;
    total += subtotal;

    lista.innerHTML +=
        '<div class="item">' +
            '<img src="../Principal/imgsProdutos/' + item.imagem + '" alt="' + item.nome + '">' +
            '<p class="nome">' + item.nome + '</p>' +
            '<p class="quantidade">' + item.quantidade + 'x ' + formatarPreco(item.preco) + '</p>' +
            '<p class="subtotal">' + formatarPreco(subtotal) + '</p>' +
        '</div>';
}

document.getElementById("totalCarrinho").textContent = formatarPreco(total);
