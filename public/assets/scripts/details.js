const params = new URLSearchParams(window.location.search);
const id = params.get("id");


async function carregaDetalhes() {
    try {
        if(id == null) {
            alert("Nenhuma informação foi passada para a página.")
        }
        const dadosAlbum = await fetch(`http://localhost:3000/albuns/${id}`);

        if(dadosAlbum.ok) {
            const info = await dadosAlbum.json();
            const textoTags = info.tags.map(item => `${item}`).join(' - ')
            if(info.tiragemAntiga)
            {
                document.getElementById('areaDetalhes').innerHTML = `
                    <div id="superiorDetalhes">
                        <div>
                            <h2>${info.nome} - ${info.artista}</h2>
                            <img src="${info.capa}">
                        </div>
                        <div>
                            <h3>Ficha Técnica</h3>
                            <p>Preço médio: R$${info.preco.toFixed(2)} (preço do disco em tiragens antigas e mais próximas da data de lançamento)
                            <p>Gênero: ${info.genero}</p>
                            <p>Tags: [${textoTags}]</p>
                        </div>
                    </div>
                    <div>
                        <h3>Informações Gerais</h3>
                        <p>${info.descricaoCompleta}</p>
                    </div>
                `
            }
            else
            {
                document.getElementById('areaDetalhes').innerHTML = `
                    <div id="superiorDetalhes">
                        <div>
                            <h2>${info.nome} - ${info.artista}</h2>
                            <img src="${info.capa}">
                        </div>
                        <div>
                            <h3>Ficha Técnica</h3>
                            <p>Preço médio: R$${info.preco.toFixed(2)} (preço do disco em tiragens modernas)</p>
                            <p>Gênero: ${info.genero}</p>
                            <p>Tags: [${textoTags}]</p>
                        </div>
                    </div>
                    <div>
                        <h3>Informações Gerais</h3>
                        <p>${info.descricaoCompleta}</p>
                    </div>
                `
            }
        }
        else {
            alert('Disco não relacionado no catálogo')
        }
        
    }
    catch(erro) {
        console.error('Erro com o disco solicitado: ', erro);
    }

}