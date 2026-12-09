// Endereço da API. Troque quando a API estiver instalada.
const API_URL = "http://localhost:3000";

async function verificarSenha() {
    let gmail = document.getElementById("gmailCad").value;
    let nome = document.getElementById("nomeCad").value;
    let cpf = document.getElementById("cpfCad").value;
    let cep = document.getElementById("cepCad").value;
    let telefone = document.getElementById("telefoneCad").value;
    let rua = document.getElementById("ruaCad").value;
    let numero = document.getElementById("numeroCad").value;
    let complemento = document.getElementById("complementoCad").value;
    let bairro = document.getElementById("bairroCad").value;
    let cidade = document.getElementById("cidadeCad").value;
    let estado = document.getElementById("estadoCad").value;
    let senha = document.getElementById("senhaCad").value;
    let confirmarSenha = document.getElementById("confirSenCad").value;

    // O complemento é o único campo que pode ficar vazio
    if (gmail == "" || nome == "" || cpf == "" || cep == "" || telefone == "" ||
        rua == "" || numero == "" || bairro == "" || cidade == "" || estado == "" ||
        senha == "" || confirmarSenha == "") {
        alert("Preencha todos os campos!");
        return;
    }

    if (senha != confirmarSenha) {
        alert("As senhas não são iguais!");
        return;
    }

    // Envia os dados para a API, que grava na tabela `cliente`.
    try {
        let resposta = await fetch(API_URL + "/cadastro", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                nome: nome, email: gmail, cpf: cpf, telefone: telefone, senha: senha,
                cep: cep, rua: rua, numero: numero, complemento: complemento,
                bairro: bairro, cidade: cidade, estado: estado
            })
        });

        if (resposta.ok) {
            alert("Cadastro realizado com sucesso!");
            window.location.href = "../Login/Login.html";
        } else {
            alert("Não foi possível cadastrar. Tente novamente.");
        }
    } catch (erro) {
        alert("Não foi possível conectar à API.");
    }
}
