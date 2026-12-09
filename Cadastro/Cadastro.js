// Endereço da API. Troque quando a API estiver instalada.
const API_URL = "http://localhost:3000";

async function verificarSenha() {
    let gmail = document.getElementById("gmailCad").value;
    let nome = document.getElementById("nomeCad").value;
    let cpf = document.getElementById("cpfCad").value;
    let cep = document.getElementById("cepCad").value;
    let telefone = document.getElementById("telefoneCad").value;
    let senha = document.getElementById("senhaCad").value;
    let confirmarSenha = document.getElementById("confirSenCad").value;

    if (gmail == "" || nome == "" || cpf == "" || cep == "" || telefone == "" || senha == "" || confirmarSenha == "") {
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
            body: JSON.stringify({ nome: nome, email: gmail, cpf: cpf, cep: cep, telefone: telefone, senha: senha })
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
