const resultsDiv = document.getElementById("results")


async function ferthrelogios(){
    resultsDiv.innerHTML = "<p>carregando...</p>"

    try {
        const response = await fetch('../dados/data.json')
        const data = await response.json()
        //console.log(data)

        if(data.error){
            resultsDiv.innerHTML = "<p>erro ao buscar produtos...</p>"
            return
        }
        resultsDiv.innerHTML = ''

        data.forEach(relogios => {
            const card=document.createElement("div")
            card.className = "card"
            card.innerHTML = `
                <img src="${relogios.imagem}" alt="${relogios.nome}"
                <h2>${relogios.nome}</h2>
                <h3>${relogios.descricao}</h3>
                <p>R$${relogios.preco.toFixed(2)}</p>
            `
            resultsDiv.appendChild(card)
        });

    } catch (error) {
            resultsDiv.innerHTML = "<p>erro ao buscar produtos...</p>"
    }
}

ferthrelogios()