// Endereço da API. Troque se a API estiver em outro lugar.
const API_URL = "http://localhost:3000";

// Esta mesma página serve para "Personalize" e para "Grandes lotes".
// Grandes lotes abre com ?lote=1 no endereço.
let modoLote = new URLSearchParams(window.location.search).get("lote") == "1";

// No modo Grandes lotes: troca os textos e a quantidade passa a ser no mínimo 50
if (modoLote) {
    document.title = "Grandes lotes | POTTER";
    document.getElementById("tituloPagina").textContent = "Grandes lotes";
    document.getElementById("subtituloPagina").textContent = "PRODUÇÃO EM GRANDE QUANTIDADE";
    document.getElementById("textoPagina").textContent =
        "Para pedidos a partir de 50 unidades. Envie sua ideia e receba um orçamento formal, com desconto.";

    let campoQuantidade = document.getElementById("quantidade");
    campoQuantidade.min = 50;
    campoQuantidade.removeAttribute("max");
    campoQuantidade.value = 50;
    document.getElementById("avisoQuantidade").textContent = "Mínimo de 50 unidades";
}

// Botão "Enviar solicitação": grava a encomenda no banco (tabela produtopersonalizado).
// É uma simulação: qualquer pedido recebe a mesma proposta.
async function enviarPersonalizado(evento) {
    // Não deixa o formulário recarregar a página
    evento.preventDefault();

    let idCliente = localStorage.getItem("idCliente");

    if (!idCliente) {
        alert("Faça login para enviar sua solicitação.");
        window.location.href = "../Login/Login.html";
        return;
    }

    let descricao = document.getElementById("descricao").value.trim();
    let tamanho = document.getElementById("tamanho").value;
    let material = document.getElementById("material").value;
    let quantidade = Number(document.getElementById("quantidade").value);

    if (descricao == "" || tamanho == "" || material == "") {
        alert("Preencha a descrição, o tamanho e o material.");
        return;
    }

    // Confere a quantidade de cada modo
    if (modoLote && quantidade < 50) {
        alert("Grandes lotes são a partir de 50 unidades.");
        return;
    }
    if (!modoLote && (quantidade < 1 || quantidade > 49)) {
        alert("A quantidade deve ser de 1 a 49. Para 50 ou mais, use Grandes lotes.");
        return;
    }

    // Guarda só o NOME do arquivo escolhido (a imagem ou o projeto 3D)
    let arquivo = "";
    let imagem = document.getElementById("imagemProduto").files[0];
    let projeto = document.getElementById("projeto3D").files[0];

    if (projeto) {
        arquivo = projeto.name;
    } else if (imagem) {
        arquivo = imagem.name;
    }

    try {
        let resposta = await fetch(API_URL + "/personalizado", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                idCliente: idCliente,
                descricao: descricao,
                tamanho: tamanho,
                material: material,
                arquivo: arquivo,
                quantidade: quantidade,
                lote: modoLote
            })
        });

        if (resposta.ok) {
            let dados = await resposta.json();

            if (modoLote) {
                // Grandes lotes: vai direto para o orçamento formal
                window.location.href = "../orcamentoLote/orcamentoLote.html?id=" + dados.idPersonalizado;
            } else {
                alert("Solicitação enviada! Sua proposta de orçamento chegou no ícone de mensagens.");
                window.location.href = "../propostas/propostas.html";
            }
        } else {
            alert("Não foi possível enviar a solicitação.");
        }
    } catch (erro) {
        alert("Não foi possível conectar à API.");
    }
}
