import carregaDados from './data.js'

const containerHabilidade = document.querySelectorAll('.container-habilidades')

// modo: se o modo for "light" o algoritmo carrega os icones do modo claro
function pegaIconePath(icones, modo) {
    return modo === 'light' ? icones[0].iconeLight : icones[0].iconeDark
}

function renderSkillIcon(habilidade, modo) {
    const container = document.createElement('div')
    container.className = 'habilidades-icones'

    const icone = document.createElement('img')
    icone.src = pegaIconePath(habilidade.icones, modo)
    icone.alt = `Ícone de ${habilidade.titulo}`

    const titulo = document.createElement('h4')
    titulo.textContent = habilidade.titulo

    container.append(icone, titulo)

    return container
}

async function carregaHabilidades(modo) {
    const categoriaHabilidades = await carregaDados('data/habilidades.json')

    containerHabilidade.forEach((secao) => {
        const containerIcones = secao.querySelector('.container-habilidades-icones')

        // reseta o conteiner para evitar duplicação nos icones
        containerIcones.innerHTML = ''

        const categoria = secao.dataset.categoria

        categoriaHabilidades[categoria].forEach((habilidade) => {
            containerIcones.appendChild(renderSkillIcon(habilidade, modo))
        })
    })
}

export default carregaHabilidades
