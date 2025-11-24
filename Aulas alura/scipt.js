let cardContainer = document.querySelector(".card-container");
let dados = [];

async function IniciarBusca() {
    let inputBusca = document.querySelector("input");
    let termoBusca = inputBusca.value.toLowerCase();

    let resposta = await fetch("data.json");
    dados = await resposta.json();

    let resultados = dados.filter(dado => {
        return dado.nome.toLowerCase().includes(termoBusca) ||
               dado.descricao.toLowerCase().includes(termoBusca);
    });

    renderizarCards(resultados);
}

function renderizarCards(dados) {
    cardContainer.innerHTML = ""; // Limpa os cards existentes

    for (let dado of dados) {
        let article = document.createElement("article");
        article.classList.add("card");
        article.innerHTML = `
        <h2>${dado.nome}</h2>
        <p>${dado.descricao} Foi criada em  ${dado.data_criacao}.</p>
        <a href="${dado.link}" target="_blank">Saiba mais</a>
        `

        cardContainer.appendChild(article);
    }

    }
