# Portfólio — Willian de Oliveira Ribeiro

Site de portfólio pessoal, construído em **HTML, CSS e JavaScript puro (sem frameworks)**, com modo claro/escuro, animações de digitação e de entrada por scroll, e seções de Sobre, Formação, Habilidades, Projetos e Contatos.

Publicado via GitHub Pages em [portifolio.willian-ribeiro.com](https://portifolio.willian-ribeiro.com) (domínio configurado em `CNAME`).

## Stack

- HTML5 semântico
- CSS3 (sem pré-processador)
- JavaScript (ES Modules), sem build step
- Dados de conteúdo (habilidades e projetos) em arquivos `.json`, carregados em tempo de execução via `fetch`

## Estrutura do projeto

```
.
├── index.html
├── css/
│   ├── reset.css
│   └── style.css
├── data/
│   ├── habilidades.json      # skills por categoria (linguagens, frameworks, etc.)
│   └── projetos.json         # cards da seção "Projetos"
├── js/
│   ├── main.js                # ponto de entrada, orquestra os módulos
│   ├── data.js                # fetch com cache para os arquivos de /data
│   ├── carregaHabilidades.js  # renderiza os ícones da seção Habilidades
│   ├── carregaProjetos.js     # renderiza os cards da seção Projetos
│   ├── lightMode.js           # alterna entre modo claro/escuro
│   ├── modal.js                # menu hambúrguer (mobile)
│   ├── sectionScrollAnimated.js # animação de entrada das seções ao rolar a página
│   └── typingAnimation.js     # animação de "digitação" do cabeçalho
└── assets/                    # imagens, ícones e currículo em PDF
```

### Sobre os dados em `/data`

`habilidades.json` e `projetos.json` guardam apenas conteúdo (texto, links de imagem, links de projeto). Os módulos em `js/` contêm só a lógica de renderização, lendo esses arquivos via `fetch` (com cache em memória, em `data.js`, para não refazer a requisição a cada troca de modo claro/escuro). Isso significa que **atualizar uma habilidade ou adicionar um projeto novo não exige tocar em código JavaScript** — basta editar o `.json` correspondente.

Cada projeto em `projetos.json` referencia habilidades pelo campo `titulo` (ex.: `"HTML"`, `"Express"`), que é resolvido contra as categorias de `habilidades.json` na hora de montar o card.

Projetos sem link público de acesso/repositório (ex.: os desenvolvidos internamente para empresas) mantêm `"acesso": ""` e `"repositorio": ""` propositalmente.

## Rodando localmente

Como os dados são carregados via `fetch`, **é necessário servir os arquivos por HTTP** — abrir `index.html` diretamente no navegador (`file://`) faz o `fetch` falhar por restrição de CORS do navegador para arquivos locais.

```bash
npm install
npm start
```

`npm start` sobe um servidor estático (via `serve`) servindo a raiz do projeto. Acesse a URL exibida no terminal.

Qualquer outro servidor estático funciona igualmente, por exemplo:

```bash
python3 -m http.server 5500
```

## Qualidade de código

O projeto usa ESLint e Prettier para manter o JavaScript consistente.

```bash
npm run lint     # analisa js/ em busca de problemas
npm run format   # formata o projeto com Prettier
```

## Contato

- [GitHub](https://github.com/oliver-will61)
- [LinkedIn](https://www.linkedin.com/in/willian-oliveira-ribeiro-97b851243/)
