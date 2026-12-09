// Endereço da API. Troque quando a API estiver instalada.
const API_URL = "http://localhost:3000";

async function verificarLogin() {
    let gmail = document.getElementById("gmailLogin").value;
    let senha = document.getElementById("senhaLogin").value;

    if (gmail == "" || senha == "") {
        alert("Preencha todos os campos!");
        return;
    }

    // Pergunta para a API se o e-mail e a senha estão certos.
    try {
        let resposta = await fetch(API_URL + "/login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email: gmail, senha: senha })
        });

        if (resposta.ok) {
            // Guarda no navegador quem entrou (usado na hora de comprar)
            let dados = await resposta.json();
            localStorage.setItem("idCliente", dados.id);

            window.location.href = "../Principal/principal.html";
        } else {
            alert("E-mail ou senha incorretos!");
        }
    } catch (erro) {
        alert("Não foi possível conectar à API.");
    }
}
