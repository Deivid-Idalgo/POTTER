// Endereço da API. Troque se a API estiver em outro lugar.
const API_URL = "http://localhost:3000";

let idCliente = localStorage.getItem("idCliente");

// Número do orçamento, que vem no endereço (ex.: orcamentoLote.html?id=3)
let idOrcamento = new URLSearchParams(window.location.search).get("id");

// Deixa o número no formato R$ 0,00 (com ponto nos milhares: R$ 14.990,00)
function formatarPreco(valor) {
    return "R$ " + Number(valor).toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

function formatarData(data) {
    return new Date(data).toLocaleDateString("pt-BR");
}

// 1. Precisa estar logado
if (!idCliente) {
    alert("Faça login para ver o orçamento.");
    window.location.href = "../Login/Login.html";
}

// 2. Busca o orçamento na API e monta o documento
async function carregarOrcamento() {
    let resposta = await fetch(API_URL + "/lote/" + idOrcamento + "/" + idCliente);

    if (!resposta.ok) {
        document.getElementById("documento").innerHTML = "<p>Orçamento não encontrado.</p>";
        return;
    }

    let o = await resposta.json();

    let aceito = o.situacaoPersonalizado == "Orçamento aceito";
    let subtotal = o.precoPersonalizado * o.quantidadePersonalizado;
    let total = subtotal - o.desconto;

    let endereco = o.ruaCliente + ", " + o.numeroCliente;
    if (o.complementoCliente) {
        endereco += " - " + o.complementoCliente;
    }
    endereco += " - " + o.bairroCliente + ", " + o.cidadeCliente + "/" + o.estadoCliente + " - CEP " + o.cepCliente;

    // Código da "assinatura digital": só um código montado com o número e a data
    let dataCodigo = new Date(o.dataSolicitacao).toISOString().slice(0, 10).replaceAll("-", "");
    let codigo = "PTR-LOTE-" + String(o.idProdutoPersonalizado).padStart(4, "0") + "-" + dataCodigo;

    // Assinatura do cliente: aparece só depois de aceitar
    let assinaturaCliente = '<div class="rubrica"><span class="aguardando">Aguardando aceite</span></div>' +
                            '<p>' + o.nomeCliente + '</p>';
    let carimbo = "";

    if (aceito) {
        assinaturaCliente = '<div class="rubrica">' + o.nomeCliente + '</div>' +
                            '<p>' + o.nomeCliente + '</p>' +
                            '<p>Assinado digitalmente em ' + formatarData(o.dataAceite) + '</p>';
        carimbo = '<div class="carimbo">ACEITO · PEDIDO Nº ' + o.idPedido + '</div>';
    }

    document.getElementById("documento").innerHTML =
        '<div class="topo-documento">' +
            '<div>' +
                '<p class="marca">POTTER</p>' +
                '<p class="marca-sub">IMPRESSÕES 3D SOB ENCOMENDA</p>' +
            '</div>' +
            '<div class="numero-documento">' +
                '<strong>ORÇAMENTO Nº ' + String(o.idProdutoPersonalizado).padStart(4, "0") + '</strong>' +
                'Emitido em ' + formatarData(o.dataSolicitacao) + '<br>' +
                'Válido por 15 dias' +
            '</div>' +
        '</div>' +

        '<h2>Dados do cliente</h2>' +
        '<div class="dados">' +
            '<p><span>Nome:</span> ' + o.nomeCliente + '</p>' +
            '<p><span>CPF:</span> ' + o.cpfCliente + '</p>' +
            '<p><span>E-mail:</span> ' + o.emailCliente + '</p>' +
            '<p><span>Telefone:</span> ' + o.telefoneCliente + '</p>' +
        '</div>' +
        '<p class="endereco-doc"><span>Entrega em:</span> ' + endereco + '</p>' +

        '<h2>Descrição do pedido</h2>' +
        '<p class="descricao-cliente" id="descricaoCliente"></p>' +

        '<h2>Especificações</h2>' +
        '<div class="dados">' +
            '<p><span>Tamanho:</span> ' + o.tamanhoPersonalizado + ' cm de altura</p>' +
            '<p><span>Material:</span> ' + o.materialPersonalizado + '</p>' +
            '<p><span>Acabamento:</span> lixado e pintado à mão</p>' +
            '<p><span>Prazo de produção:</span> 20 a 30 dias</p>' +
        '</div>' +

        '<h2>Valores</h2>' +
        '<table>' +
            '<tr><th>Produto</th><th>Quantidade</th><th class="direita">Preço unitário</th><th class="direita">Subtotal</th></tr>' +
            '<tr>' +
                '<td>' + o.nomeProduto + '</td>' +
                '<td>' + o.quantidadePersonalizado + ' un.</td>' +
                '<td class="direita">' + formatarPreco(o.precoPersonalizado) + '</td>' +
                '<td class="direita">' + formatarPreco(subtotal) + '</td>' +
            '</tr>' +
            '<tr class="desconto"><td colspan="3">Desconto para grandes lotes</td><td class="direita">- ' + formatarPreco(o.desconto) + '</td></tr>' +
            '<tr class="total"><td colspan="3">Total</td><td class="direita">' + formatarPreco(total) + '</td></tr>' +
        '</table>' +

        '<h2>Condições</h2>' +
        '<ul class="condicoes">' +
            '<li>Pagamento faturado por boleto, com vencimento em 30 dias após o aceite.</li>' +
            '<li>A produção começa depois da conferência da documentação do cliente.</li>' +
            '<li>A entrega é feita no endereço cadastrado acima.</li>' +
        '</ul>' +

        '<div class="assinaturas">' +
            '<div class="assinatura">' +
                '<div class="rubrica">Potter Impressões 3D</div>' +
                '<p>POTTER Impressões 3D</p>' +
                '<p>Assinado digitalmente em ' + formatarData(o.dataSolicitacao) + '</p>' +
            '</div>' +
            '<div class="assinatura">' + assinaturaCliente + '</div>' +
        '</div>' +

        '<p class="codigo">Código de verificação da assinatura digital: ' + codigo + '</p>' +
        carimbo;

    // O texto que o cliente escreveu entra com textContent, para aparecer só como texto
    document.getElementById("descricaoCliente").textContent = '"' + o.ProdutoPersonalizadocoldescricaoPersonalizada + '"';

    // 3. Parte de baixo: enviar identidade e aceitar, ou baixar o PDF
    if (aceito) {
        document.getElementById("acoes").innerHTML =
            '<h3>✓ Orçamento aceito</h3>' +
            '<p>Seu pedido nº ' + o.idPedido + ' já está em Meus pedidos. Baixe o orçamento assinado:</p>' +
            '<button type="button" class="botao" onclick="baixarPDF()">Baixar PDF</button>' +
            '<a href="../meusPedidos/meusPedidos.html" class="link-pedidos">Ver em Meus pedidos</a>';
    } else {
        document.getElementById("acoes").innerHTML =
            '<h3>Documentação</h3>' +
            '<p>Por ser um pedido de grande quantidade, envie uma foto do seu documento de identidade (RG ou CNH).</p>' +
            '<input type="file" id="identidade" accept="image/png, image/jpeg, image/webp, application/pdf"><br>' +
            '<button type="button" class="botao" onclick="aceitarOrcamento()">Aceitar orçamento</button>';
    }
}

if (idCliente) {
    carregarOrcamento();
}

// 4. Botão "Aceitar orçamento": precisa da foto da identidade
async function aceitarOrcamento() {
    let arquivo = document.getElementById("identidade").files[0];

    if (!arquivo) {
        alert("Envie a foto do seu documento de identidade para aceitar o orçamento.");
        return;
    }

    let resposta = await fetch(API_URL + "/lote/aceitar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            idPersonalizado: idOrcamento,
            idCliente: idCliente,
            identidade: arquivo.name   // simulação: guarda só o nome do arquivo
        })
    });

    if (resposta.ok) {
        let dados = await resposta.json();
        alert("Orçamento aceito! Pedido nº " + dados.idPedido + " criado. Agora você já pode baixar o PDF.");
        carregarOrcamento();   // monta a página de novo, agora com a assinatura e o botão do PDF
    } else {
        alert("Não foi possível aceitar o orçamento.");
    }
}

// 5. Botão "Baixar PDF": abre a impressão do navegador.
//    Lá, escolha "Salvar como PDF". Só o documento aparece (veja o @media print no CSS).
function baixarPDF() {
    window.print();
}
