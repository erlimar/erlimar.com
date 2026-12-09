import { test } from "node:test";
import assert from "node:assert/strict";
import { caracteres, textoVisivel } from "../../tools/verificar.ts";

const pagina = (html: string) => [{ arquivo: "x/index.html", caminho: "/x/", html }];

test("texto visível ignora scripts, estilos e SVG, e inclui alt", () => {
  const t = textoVisivel('<style>.a{content:"✓"}</style><p>Olá &amp; até</p><script>"🚀"</script><img alt="ação">');
  assert.match(t, /Olá & até/);
  assert.match(t, /ação/);
  assert.doesNotMatch(t, /✓|🚀/);
});

test("caracteres do pt-BR passam na verificação do recorte", () => {
  assert.deepEqual(caracteres.rodar(pagina("<p>Ação, coração · “aspas” — e·s·c… 10 €</p>"), ""), []);
});

test("um caractere fora do recorte faz a verificação falhar", () => {
  const problemas = caracteres.rodar(pagina("<p>Feito com 🚀 e ✓</p>"), "") as string[];
  assert.equal(problemas.length, 1);
  assert.match(problemas[0]!, /U\+1F680/);
  assert.match(problemas[0]!, /U\+2713/);
});
