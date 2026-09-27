import carregaDados from './data.js'

function achataHabilidades(categoriaHabilidades) {
    return Object.values(categoriaHabilidades).flat()
}

function encontraHabilidade(habilidadesAchatadas, titulo) {
    return habilidadesAchatadas.find((item) => item.titulo === titulo)
}

function pegaIconePath(icones, modo) {
    return modo === 'light' ? icones[0].iconeLight : icones[0].iconeDark
}

function renderIconeHabilidade(habilidade, modo) {
    const icone = document.createElement('img')
    icone.src = pegaIconePath(habilidade.icones, modo)
    icone.alt = `Ícone de ${habilidade.titulo}`

    return icone
}

function renderBotaoCard(texto, classe, href) {
    const botao = document.createElement('a')
    botao.className = classe
    botao.target = '_blank'
    botao.href = href
    botao.textContent = texto

    return botao
}

function renderCard(projeto, habilidadesAchatadas, modo) {
    const card = document.createElement('div')
    card.className = 'projeto-card'

    const titulo = document.createElement('h4')
    titulo.textContent = projeto.nome

    const imagem = document.createElement('img')
    imagem.className = 'imagem-projeto'
    imagem.src = projeto.imagem
    imagem.alt = `Imagem do projeto ${projeto.nome}`

    const descricao = document.createElement('p')
    descricao.textContent = projeto.descricao

    const iconesContainer = document.createElement('div')
    iconesContainer.className = 'icones-container'

    projeto.habilidades
        .map((tituloHabilidade) => encontraHabilidade(habilidadesAchatadas, tituloHabilidade))
        .filter(Boolean)
        .forEach((habilidade) => {
            iconesContainer.appendChild(renderIconeHabilidade(habilidade, modo))
        })

    const containerBtn = document.createElement('div')
    containerBtn.className = 'container-btn-card'
    containerBtn.append(
        renderBotaoCard('ACESSAR', 'btn', projeto.acesso),
        renderBotaoCard('REPOSITÓRIO', 'btn btn-alt', projeto.repositorio),
    )

    card.append(titulo, imagem, descricao, iconesContainer, containerBtn)

    return card
}

async function carregaCardProjetos(modo) {
    const [projetos, categoriaHabilidades] = await Promise.all([
        carregaDados('data/projetos.json'),
        carregaDados('data/habilidades.json'),
    ])

    const habilidadesAchatadas = achataHabilidades(categoriaHabilidades)
    const containerProjetoCardHTML = document.querySelector('#container-projeto-card')

    // carrega os cards de projetos no HTML
    containerProjetoCardHTML.innerHTML = ''

    projetos.forEach((projeto) => {
        containerProjetoCardHTML.appendChild(renderCard(projeto, habilidadesAchatadas, modo))
    })
}

export default carregaCardProjetos
