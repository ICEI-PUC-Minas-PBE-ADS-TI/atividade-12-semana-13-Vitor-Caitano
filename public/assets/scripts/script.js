async function fetchItems() {
    try {
        const albuns = await fetch('http://localhost:3000/albuns');
        if(albuns.ok) {
            const lista = albuns.json();
            return lista;
        }
        else {
            alert('Algo deu errado')
        }
    }
    catch(erro) {
        console.error('Algo deu errado: ', erro);
    }
}

function createCard(item) {
    const card = document.createElement('div');
    card.innerHTML = `
        <div class="card">
            <img src="${item.capa}">
            <h2>${item.nome}</h2>
            <h3>R$ ${item.preco.toFixed(2)}</h3>
            <p>${item.artista} (${item.genero})</p>
            <p>${item.descricaoCurta}</p>
            <button onclick="window.location = 'details.html?id=${item.id}'">Ver detalhes</button>
        </div>
    `;

    return card;
}

function renderCards(items) {
    const tela = document.getElementById('areaCards');
    tela.innerHTML = '';

    items.forEach(item => {
        const card = createCard(item);
        tela.appendChild(card);
        return;
    })
}

async function init() {
    const albuns = await fetchItems();
    renderCards(albuns)
}