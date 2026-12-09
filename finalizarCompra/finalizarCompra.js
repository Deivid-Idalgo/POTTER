// Endereço da API. Troque se a API estiver em outro lugar.
const API_URL = "http://localhost:3000";

let idCliente = localStorage.getItem("idCliente");

// De onde vêm os produtos:
//  - veio do botão "Comprar agora" (endereço com ?agora=1) -> só aquele produto ("compraAgora")
//  - veio do carrinho                                     -> todos os produtos do "carrinho"
let lista = "carrinho";
if (new URLSearchParams(window.location.search).get("agora") == "1") {
    lista = "compraAgora";
}

let carrinho = JSON.parse(localStorage.getItem(lista)) || [];

// Deixa o número no formato R$ 0,00
function formatarPreco(valor) {
    return "R$ " + valor.toFixed(2).replace(".", ",");
}

// 1. Precisa estar logado para comprar
if (!idCliente) {
    alert("Faça login para finalizar a compra.");
    window.location.href = "../Login/Login.html";
}

// 2. Monta a tabela de produtos e soma o total
let tabela = document.getElementById("tabelaProdutos");
let total = 0;

for (let i = 0; i < carrinho.length; i++) {
    let item = carrinho[i];
    let subtotal = item.preco * item.quantidade;
    total += subtotal;

    tabela.innerHTML +=
        '<tr>' +
            '<td><img src="../Principal/imgsProdutos/' + item.imagem + '" alt="">' + item.nome + '</td>' +
            '<td>' + item.quantidade + '</td>' +
            '<td>' + formatarPreco(item.preco) + '</td>' +
            '<td>' + formatarPreco(subtotal) + '</td>' +
        '</tr>';
}

document.getElementById("totalCompra").textContent = formatarPreco(total);

// 3. Já preenche o endereço com o do cadastro do cliente
//    (a pessoa ainda pode mudar, se quiser entregar em outro lugar)
async function preencherEndereco() {
    let resposta = await fetch(API_URL + "/cliente/" + idCliente);

    // Se o cliente não existe mais no banco, pede para entrar de novo
    if (!resposta.ok) {
        localStorage.removeItem("idCliente");
        alert("Faça login novamente para finalizar a compra.");
        window.location.href = "../Login/Login.html";
        return;
    }

    let cliente = await resposta.json();

    document.getElementById("cep").value = cliente.cepCliente || "";
    document.getElementById("rua").value = cliente.ruaCliente || "";
    document.getElementById("numero").value = cliente.numeroCliente || "";
    document.getElementById("complemento").value = cliente.complementoCliente || "";
    document.getElementById("bairro").value = cliente.bairroCliente || "";
    document.getElementById("cidade").value = cliente.cidadeCliente || "";
    document.getElementById("estado").value = cliente.estadoCliente || "";
}

if (idCliente) {
    preencherEndereco();
}

// 4. Confirma a compra: manda tudo para a API gravar no banco
async function confirmarCompra() {
    let endereco = {
        cep: document.getElementById("cep").value,
        rua: document.getElementById("rua").value,
        numero: document.getElementById("numero").value,
        complemento: document.getElementById("complemento").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value
    };

    if (carrinho.length == 0) {
        alert("Seu carrinho está vazio!");
        return;
    }

    if (endereco.cep == "" || endereco.rua == "" || endereco.numero == "" ||
        endereco.bairro == "" || endereco.cidade == "" || endereco.estado == "") {
        alert("Preencha o endereço de entrega!");
        return;
    }

    // A API só precisa do id e da quantidade (o preço ela busca no banco)
    let itens = [];
    for (let i = 0; i < carrinho.length; i++) {
        // "personalizado" só existe quando o item veio de uma proposta aceita
        itens.push({ id: carrinho[i].id, quantidade: carrinho[i].quantidade, personalizado: carrinho[i].personalizado });
    }

    try {
        let resposta = await fetch(API_URL + "/pedido", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                idCliente: idCliente,
                endereco: endereco,
                pagamento: document.getElementById("pagamento").value,
                itens: itens
            })
        });

        if (resposta.ok) {
            let dados = await resposta.json();
            // Limpa só a lista que foi comprada (o carrinho continua se a compra foi "Comprar agora")
            localStorage.removeItem(lista);
            alert("Pedido nº " + dados.idPedido + " confirmado!");
            window.location.href = "../meusPedidos/meusPedidos.html";
        } else {
            alert("Não foi possível finalizar a compra. Tente novamente.");
        }
    } catch (erro) {
        alert("Não foi possível conectar à API.");
    }
}
