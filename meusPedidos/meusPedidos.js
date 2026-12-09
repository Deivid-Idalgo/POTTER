// Endereço da API. Troque se a API estiver em outro lugar.
const API_URL = "http://localhost:3000";

let idCliente = localStorage.getItem("idCliente");

// Deixa o número no formato R$ 0,00
function formatarPreco(valor) {
    // toLocaleString coloca o ponto dos milhares: R$ 14.940,00
    return "R$ " + Number(valor).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// Deixa a data no formato 09/12/2026
function formatarData(data) {
    return new Date(data).toLocaleDateString("pt-BR");
}

// 1. Precisa estar logado para ver os pedidos
if (!idCliente) {
    alert("Faça login para ver seus pedidos.");
    window.location.href = "../Login/Login.html";
}

// 2. Busca os pedidos do cliente na API e monta um cartão para cada um
async function carregarPedidos() {
    let resposta = await fetch(API_URL + "/pedidos/" + idCliente);
    let pedidos = await resposta.json();

    let lista = document.getElementById("listaPedidos");

    if (pedidos.length == 0) {
        lista.innerHTML = "<p>Você ainda não fez nenhum pedido.</p>";
        return;
    }

    for (let i = 0; i < pedidos.length; i++) {
        let pedido = pedidos[i];

        // Linhas da tabela com os produtos do pedido
        let linhas = "";
        let somaItens = 0;
        for (let j = 0; j < pedido.itens.length; j++) {
            let item = pedido.itens[j];
            somaItens += Number(item.precoTotal);
            linhas +=
                '<tr>' +
                    '<td><img src="../Principal/imgsProdutos/' + item.imgProduto + '" alt="">' + item.nomeProduto + '</td>' +
                    '<td>' + item.qntItemPedido + '</td>' +
                    '<td>' + formatarPreco(item.precoUnItemPedido) + '</td>' +
                    '<td>' + formatarPreco(item.precoTotal) + '</td>' +
                '</tr>';
        }

        // Se o total é menor que a soma dos produtos, o pedido teve desconto (Grandes lotes)
        let desconto = "";
        if (Number(pedido.valorPedido) < somaItens) {
            desconto = '<p class="desconto-pedido">Desconto: - ' + formatarPreco(somaItens - pedido.valorPedido) + '</p>';
        }

        let endereco = pedido.ruaPedido + ", " + pedido.numeroPedido;
        if (pedido.complementoPedido) {
            endereco += " - " + pedido.complementoPedido;
        }
        endereco += " - " + pedido.bairroPedido + ", " + pedido.cidadePedido + "/" + pedido.estadoPedido +
                    " - CEP " + pedido.cepPedido;

        lista.innerHTML +=
            '<div class="pedido">' +
                '<div class="topo-pedido">' +
                    '<h2>Pedido nº ' + pedido.idPedido + '</h2>' +
                    '<span class="situacao">' + pedido["situaçãoPedido"] + '</span>' +
                '</div>' +

                '<div class="detalhes">' +
                    '<p><span>Data da compra:</span> ' + formatarData(pedido.dataPedido) + '</p>' +
                    '<p><span>Previsão de entrega:</span> ' + formatarData(pedido.previsaoEntrega) + '</p>' +
                    '<p><span>Pagamento:</span> ' + pedido.pagamentoPedido + '</p>' +
                    '<p><span>Entrega em:</span> ' + endereco + '</p>' +
                '</div>' +

                '<table>' +
                    '<tr><th>Produto</th><th>Quantidade</th><th>Preço unitário</th><th>Subtotal</th></tr>' +
                    linhas +
                '</table>' +

                desconto +
                '<p class="total-pedido">Total: ' + formatarPreco(pedido.valorPedido) + '</p>' +
            '</div>';
    }
}

if (idCliente) {
    carregarPedidos();
}
