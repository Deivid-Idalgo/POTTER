// Catálogo: mostra os produtos numa ordem aleatória a cada vez que a página abre.
// Cada card no HTML tem o id "produto" + número (ex.: produto5 = produto de id 5 no banco).

let totalProdutos = 22;
let vetor = [];

// 1. Sorteia números de 1 a 22 sem repetir (ex.: [5, 4, 3, 2, 1, ...])
while (vetor.length < totalProdutos) {
    let numero = Math.floor(Math.random() * totalProdutos) + 1;

    if (!vetor.includes(numero)) {
        vetor.push(numero);
    }
}

// 2. Coloca os cards no catálogo na ordem do vetor
let grade = document.getElementById("gradeProdutos");

for (let i = 0; i < vetor.length; i++) {
    let card = document.getElementById("produto" + vetor[i]);
    grade.appendChild(card);
}
