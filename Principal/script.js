// Pesquisa: mostra só os produtos com o texto digitado no nome.
function pesquisar() {
    let busca = document.getElementById("campoPesquisa").value.toLowerCase();
    let produtos = document.querySelectorAll(".produto");

    for (let i = 0; i < produtos.length; i++) {
        let nome = produtos[i].querySelector(".nome-produto").textContent.toLowerCase();

        if (nome.includes(busca)) {
            produtos[i].style.display = "";
        } else {
            produtos[i].style.display = "none";
        }
    }
}
