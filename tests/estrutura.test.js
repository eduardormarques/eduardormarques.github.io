const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const raiz = path.join(__dirname, "..");
const html = fs.readFileSync(path.join(raiz, "index.html"), "utf8");
const css = fs.readFileSync(path.join(raiz, "assets/css/style.css"), "utf8");

test("página declara idioma, viewport e título de desenvolvedor", () => {
  assert.match(html, /lang="pt-BR"/);
  assert.match(html, /name="viewport"/);
  assert.match(html, /<title>Eduardo Rodrigues Marques \| Desenvolvedor Júnior<\/title>/);
});

test("seções principais existem", () => {
  for (const id of ["sobre", "competencias", "projetos", "formacao", "contato"]) {
    assert.match(html, new RegExp(`id="${id}"`));
  }
});

test("links apontam para todos os projetos", () => {
  const repos = [
    "MedNet",
    "painel-chamados",
    "analisador-chamados-python",
    "classificador-chamados-ia",
    "Plannerfinanceiro",
    "Flappy_Birdy-",
    "landing-page-html-css",
  ];
  for (const repo of repos) {
    assert.ok(
      html.includes(`https://github.com/eduardormarques/${repo}`),
      `faltou link para ${repo}`
    );
  }
});

test("contatos reais estão na página", () => {
  assert.ok(html.includes("eduardowork022381@gmail.com"));
  assert.ok(html.includes("linkedin.com/in/eduardo-rodrigues-921935234"));
  assert.ok(html.includes("github.com/eduardormarques"));
});

test("não publica telefone nem posicionamento antigo", () => {
  assert.doesNotMatch(html, /98360/);
  assert.doesNotMatch(html, /transiç|transicionando|suporte técnico/i);
});

test("CSS é responsivo", () => {
  assert.match(css, /@media \(max-width: 820px\)/);
  assert.match(css, /@media \(max-width: 560px\)/);
});
