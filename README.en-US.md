<p align="right">
  <a href="README.md">Português</a> · <strong>English</strong>
</p>

<p align="center">
  <img src="https://skillicons.dev/icons?i=html,css,js,github" alt="HTML, CSS, JavaScript and GitHub" />
</p>

<h1 align="center">Site Pessoal</h1>

<p align="center">
  Portfolio of <strong>Luís Fernando Gazola</strong>, published at <a href="https://luisgazola.github.io/sitepessoal/">luisgazola.github.io/sitepessoal</a>. It gathers the projects (OnSiteSuite, MenuCommerce and Flappy Bird Cover), each with its own page, a language filter driven by the URL (<code>?linguagem=</code>) and contact links. It is a lightweight static site with no frameworks or trackers, plus a 404 page and a sitemap.
</p>

<p align="center">
  <a href="https://luisgazola.github.io/sitepessoal/"><img alt="Site status" src="https://img.shields.io/website?url=https%3A%2F%2Fluisgazola.github.io%2Fsitepessoal%2F&style=flat-square&label=site"></a>
  <a href="LICENSE"><img alt="MIT License" src="https://img.shields.io/badge/license-MIT-16a34a?style=flat-square"></a>
  <img alt="GitHub Pages" src="https://img.shields.io/badge/GitHub%20Pages-222222?style=flat-square&logo=githubpages&logoColor=white">
  <img alt="HTML5" src="https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white">
  <img alt="CSS3" src="https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css&logoColor=white">
</p>

<p align="center">
  <a href="#-getting-started">Getting started</a> ·
  <a href="#️-running-the-tests">Tests</a> ·
  <a href="#-deployment">Deployment</a> ·
  <a href="#️-built-with">Built with</a> ·
  <a href="#️-contributing">Contributing</a> ·
  <a href="#-license">License</a>
</p>

## 🚀 Getting started

These instructions will get you a copy of the project up and running on your local machine for development and testing purposes.

See **[Deployment](#-deployment)** for how the site is published.

### 📋 Prerequisites

Git, a browser and any static HTTP server — for example, Python's:

```bash
python3 --version
```

### 🔧 Installing

Clone the published branch:

```bash
git clone --branch gh-pages https://github.com/luisgazola/sitepessoal.git
cd sitepessoal
```

Serve the folder:

```bash
python3 -m http.server 8000
```

And open `http://localhost:8000`. To see the filter in action, visit:

```text
http://localhost:8000/?linguagem=C%2B%2B
http://localhost:8000/?linguagem=TypeScript
```

## ⚙️ Running the tests

The site has no automated tests.

### 🔩 Break down into end to end tests

Before publishing, check by hand that every project page opens, that the filter shows the right message for a language that does not exist and, on the live site, that the 404 page appears for an invalid address:

```text
/trabalhos/onsitesuite/   /trabalhos/menu-commerce/   /trabalhos/flappy-bird-cover/
/?linguagem=Cobol         /nao-existe
```

### ⌨️ And coding style tests

Validate the HTML to keep the markup semantic and accessible:

```bash
npx --yes html-validate index.html 404.html trabalhos/*/index.html
```

## 📦 Deployment

The site is served by **GitHub Pages** from the `gh-pages` branch (root), with `.nojekyll` so files are published as they are. The files in this branch are generated from the site's source; when republishing, keep this README, `LICENSE` and `CONTRIBUTING.md` alongside the output.

## 🛠️ Built with

* HTML5 and CSS3 - Structure and styling, no frameworks
* Plain JavaScript - Project filter by language ([`filter.js`](filter.js))
* [GitHub Pages](https://pages.github.com/) - Hosting

## 🖇️ Contributing

Please read [CONTRIBUTING.md](CONTRIBUTING.md) for details on our code of conduct and the process for submitting pull requests. Found a broken link or a typo? Open an [issue](https://github.com/luisgazola/sitepessoal/issues).

## 📌 Versioning

We use [SemVer](https://semver.org/) for versioning. For the versions available, see the [tags on this repository](https://github.com/luisgazola/sitepessoal/tags).

## ✒️ Authors

* **Luís Fernando Gazola** - *Content and development* - [luisgazola](https://github.com/luisgazola)

See also the list of [contributors](https://github.com/luisgazola/sitepessoal/graphs/contributors) who participated in this project.

## 📄 License

The site's code is licensed under the MIT License - see the [LICENSE](LICENSE) file for details. The texts about the author and the projects remain Luís Fernando Gazola's.

## 🎁 Acknowledgements

* Visit the [site](https://luisgazola.github.io/sitepessoal/) and share it 📢;
* Leave a ⭐ on the projects you liked;
* Send a message on [LinkedIn](https://www.linkedin.com/in/luisgazola) 🫂.

---

<p align="center">
  ⌨️ with ❤️ by <a href="https://github.com/luisgazola">Luís Fernando Gazola</a> 😊
</p>
