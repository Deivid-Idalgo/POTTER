// Endereço da API. Troque se a API estiver em outro lugar.
const API_URL = "http://localhost:3000";

let idCliente = localStorage.getItem("idCliente");

// Guarda as propostas para usar no botão "Aceitar proposta"
let propostas = [];

// Deixa o número no formato R$ 0,00
function formatarPreco(valor) {
    // toLocaleString coloca o ponto dos milhares: R$ 14.940,00
    return "R$ " + Number(valor).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

// 1. Precisa estar logado para ver as propostas
if (!idCliente) {
    alert("Faça login para ver suas propostas.");
    window.location.href = "../Login/Login.html";
}

// 2. Busca as propostas na API e monta um "documento" para cada uma
async function carregarPropostas() {
    let resposta = await fetch(API_URL + "/propostas/" + idCliente);
    propostas = await resposta.json();

    let lista = document.getElementById("listaPropostas");

    if (propostas.length == 0) {
        lista.innerHTML = "<p>Você ainda não tem propostas. Faça uma solicitação na página Personalize seu produto.</p>";
        return;
    }

    for (let i = 0; i < propostas.length; i++) {
        let proposta = propostas[i];
        let data = new Date(proposta.dataSolicitacao).toLocaleDateString("pt-BR");

        // Valor: preço x quantidade (Grandes lotes tem R$ 50 de desconto)
        let valor = proposta.precoPersonalizado * proposta.quantidadePersonalizado;
        if (proposta.lotePersonalizado == 1) {
            valor = valor - 50;
        }

        // Se ainda não foi aceita, mostra o botão. Se já foi, mostra um aviso.
        let acao = '<button type="button" class="botao-aceitar" onclick="aceitarProposta(' + i + ')">Aceitar proposta</button>';
        if (proposta.situacaoPersonalizado == "Proposta aceita") {
            acao = '<p class="aceita">✓ Proposta aceita</p>';
        }

        // Grandes lotes: o botão leva para o orçamento formal (onde aceita e baixa o PDF)
        if (proposta.lotePersonalizado == 1) {
            acao = '<a class="botao-aceitar" href="../orcamentoLote/orcamentoLote.html?id=' +
                   proposta.idProdutoPersonalizado + '">Ver orçamento</a>';
        }

        lista.innerHTML +=
            '<div class="proposta">' +
                '<div class="topo-proposta">' +
                    '<div>' +
                        '<h2>Proposta de orçamento nº ' + proposta.idProdutoPersonalizado + '</h2>' +
                        '<p class="data-proposta">Solicitada em ' + data + '</p>' +
                    '</div>' +
                    '<span class="situacao">' + proposta.situacaoPersonalizado + '</span>' +
                '</div>' +

                '<div class="corpo-proposta">' +
                    '<div class="imagem-proposta">' +
                        '<img src="../Principal/imgsProdutos/' + proposta.imgProduto + '" alt="Prévia do produto">' +
                        '<span>Prévia ilustrativa do seu produto</span>' +
                    '</div>' +

                    '<div class="texto-proposta">' +
                        '<p>Olá, <strong>' + proposta.nomeCliente + '</strong>! Analisamos a sua solicitação:</p>' +
                        '<p class="pedido-cliente" id="pedidoCliente' + i + '"></p>' +
                        '<p>Seu produto vai ficar assim:</p>' +
                        '<ul class="detalhes-proposta">' +
                            '<li><span>Quantidade:</span> ' + proposta.quantidadePersonalizado + ' unidade(s)</li>' +
                            '<li><span>Tamanho:</span> ' + proposta.tamanhoPersonalizado + ' cm de altura</li>' +
                            '<li><span>Material:</span> ' + proposta.materialPersonalizado + '</li>' +
                            '<li><span>Acabamento:</span> lixado e pintado à mão</li>' +
                            '<li><span>Prazo de produção:</span> 7 dias úteis</li>' +
                        '</ul>' +
                        '<p>Depois de aceitar, é só escolher o endereço e a forma de pagamento.</p>' +
                    '</div>' +
                '</div>' +

                '<div class="rodape-proposta">' +
                    '<p class="valor-proposta">Valor: ' + formatarPreco(valor) + '</p>' +
                    acao +
                '</div>' +
            '</div>';
    }

    // O texto que o cliente escreveu entra com textContent, para aparecer só como texto
    for (let i = 0; i < propostas.length; i++) {
        document.getElementById("pedidoCliente" + i).textContent =
            '"' + propostas[i].ProdutoPersonalizadocoldescricaoPersonalizada + '"';
    }
}

if (idCliente) {
    carregarPropostas();
}

// 3. Botão "Aceitar proposta": leva para a tela de pagamento só com este produto
//    (usa a mesma lista "compraAgora" do botão Comprar agora da página do produto)
function aceitarProposta(posicao) {
    let proposta = propostas[posicao];

    let compraAgora = [{
        id: proposta.idProduto,
        nome: proposta.nomeProduto,
        preco: Number(proposta.precoPersonalizado),
        imagem: proposta.imgProduto,
        quantidade: proposta.quantidadePersonalizado,
        personalizado: proposta.idProdutoPersonalizado
    }];

    localStorage.setItem("compraAgora", JSON.stringify(compraAgora));
    window.location.href = "../finalizarCompra/finalizarCompra.html?agora=1";
}
