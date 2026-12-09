// =====================================================================
//  CARROSSEL DO BANNER (página principal)
//  Para colocar mais uma imagem: adicione um <img class="slide"> e um
//  <span class="bolinha"> no HTML do banner. O resto funciona sozinho.
// =====================================================================

let slideAtual = 0;
let slides = document.querySelectorAll(".slide");
let bolinhas = document.querySelectorAll(".bolinha");

// Mostra a imagem de número "n" e esconde as outras
function mostrarSlide(n) {
    // Se passar da última, volta para a primeira (e vice-versa)
    if (n >= slides.length) {
        n = 0;
    }
    if (n < 0) {
        n = slides.length - 1;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].classList.remove("ativo");
        bolinhas[i].classList.remove("ativo");
    }

    slides[n].classList.add("ativo");
    bolinhas[n].classList.add("ativo");
    slideAtual = n;
}

// Setas: passo = 1 (próxima) ou -1 (anterior)
function mudarSlide(passo) {
    mostrarSlide(slideAtual + passo);
}

// Troca sozinho a cada 5 segundos (5000 milissegundos)
setInterval(function () {
    mudarSlide(1);
}, 5000);
