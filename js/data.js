const cache = new Map()

async function carregaDados(caminho) {
    if (cache.has(caminho)) {
        return cache.get(caminho)
    }

    const resposta = await fetch(caminho)

    if (!resposta.ok) {
        throw new Error(`Falha ao carregar ${caminho}: ${resposta.status}`)
    }

    const dados = await resposta.json()
    cache.set(caminho, dados)

    return dados
}

export default carregaDados
