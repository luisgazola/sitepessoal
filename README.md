<p align="right">
  <strong>Português</strong> · <a href="README.en-US.md">English</a>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,github" alt="HTML, CSS, JavaScript e GitHub" />
</p>

<h1 align="center">Site Pessoal</h1>

<p align="center">
  Portfólio de <strong>Luís Fernando Gazola</strong>, publicado em <a href="https://luisgazola.github.io/sitepessoal/">luisgazola.github.io/sitepessoal</a>. Reúne os trabalhos (OnSiteSuite, MenuCommerce e Flappy Bird Cover), cada um com página própria, um filtro por linguagem que funciona pela URL (<code>?linguagem=</code>) e os contatos. É um site estático leve, sem frameworks nem rastreadores, com página 404 e sitemap.
</p>

<p align="center">
  <a href="https://luisgazola.github.io/sitepessoal/"><img alt="Site no ar" src="https://img.shields.io/website?url=https%3A%2F%2Fluisgazola.github.io%2Fsitepessoal%2F&style=flat-square&label=site"></a>
  <a href="LICENSE"><img alt="Licença MIT" src="https://img.shields.io/badge/licen%C3%A7a-MIT-16a34a?style=flat-square"></a>
  <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white">
</p>

<p align="center">
  <a href="#-começando">Começando</a> ·
  <a href="#️-executando-os-testes">Testes</a> ·
  <a href="#-implantação">Implantação</a> ·
  <a href="#️-construído-com">Construído com</a> ·
  <a href="#️-colaborando">Colaborando</a> ·
  <a href="#-licença">Licença</a>
</p>

## 🚀 Começando

Essas instruções permitirão que você obtenha uma cópia do projeto em operação na sua máquina local para fins de desenvolvimento e teste.

Consulte **[Implantação](#-implantação)** para saber como o site é publicado.

### 📋 Pré-requisitos

Git, um navegador e qualquer servidor HTTP estático — por exemplo, o do Python:

```bash
python3 --version
```

### 🔧 Instalação

Clone a branch publicada:

```bash
git clone --branch gh-pages https://github.com/luisgazola/sitepessoal.git
cd sitepessoal
```

Sirva a pasta:

```bash
python3 -m http.server 8000
```

E abra `http://localhost:8000`. Para ver o filtro em ação, acesse:

```text
http://localhost:8000/?linguagem=C%2B%2B
http://localhost:8000/?linguagem=TypeScript
```

## ⚙️ Executando os testes

O site não tem testes automatizados.

### 🔩 Analise os testes de ponta a ponta

Antes de publicar, confira manualmente se cada página de trabalho abre, se o filtro mostra a mensagem correta para uma linguagem inexistente e, no site publicado, se a página 404 aparece num endereço inválido:

```text
/trabalhos/onsitesuite/   /trabalhos/menu-commerce/   /trabalhos/flappy-bird-cover/
/?linguagem=Cobol         /nao-existe
```

### ⌨️ E testes de estilo de codificação

Valide o HTML no [validador do W3C](https://validator.w3.org/) para manter a marcação semântica e acessível:

```bash
npx --yes html-validate index.html 404.html trabalhos/*/index.html
```

## 📦 Implantação

O site é servido pelo **GitHub Pages** a partir da branch `gh-pages` (raiz), com `.nojekyll` para publicar os arquivos como estão. Os arquivos desta branch são gerados a partir do código-fonte do site; ao republicar, mantenha este README, o `LICENSE` e o `CONTRIBUTING.md` junto do resultado.

## 🛠️ Construído com

* HTML5 e CSS3 - Estrutura e estilo, sem frameworks
* JavaScript puro - Filtro de trabalhos por linguagem ([`filter.js`](filter.js))
* [GitHub Pages](https://pages.github.com/) - Hospedagem

## 🖇️ Colaborando

Por favor, leia o [CONTRIBUTING.md](CONTRIBUTING.md) para obter detalhes sobre o nosso código de conduta e o processo para nos enviar pull requests. Encontrou um link quebrado ou erro de digitação? Abra uma [issue](https://github.com/luisgazola/sitepessoal/issues).

## 📌 Versão

Nós usamos [SemVer](https://semver.org/lang/pt-BR/) para controle de versão. Para as versões disponíveis, observe as [tags neste repositório](https://github.com/luisgazola/sitepessoal/tags).

## ✒️ Autores

* **Luís Fernando Gazola** - *Conteúdo e desenvolvimento* - [luisgazola](https://github.com/luisgazola)

Você também pode ver a lista de todos os [colaboradores](https://github.com/luisgazola/sitepessoal/graphs/contributors) que participaram deste projeto.

## 📄 Licença

O código deste site está sob a licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes. Os textos sobre o autor e os projetos continuam sendo de Luís Fernando Gazola.

## 🎁 Expressões de gratidão

* Visite o [site](https://luisgazola.github.io/sitepessoal/) e compartilhe 📢;
* Deixe uma ⭐ nos projetos que você curtiu;
* Mande uma mensagem pelo [LinkedIn](https://www.linkedin.com/in/luisgazola) 🫂.

---

<p align="center">
  ⌨️ com ❤️ por <a href="https://github.com/luisgazola">Luís Fernando Gazola</a> 😊
</p>
