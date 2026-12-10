/** Cada verificação de tools/verificar falha uma vez com um caso proposital (tarefa 6.1). */
import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { test } from "node:test";
import { contato, externos, lerPaginas, mapa, provisorio, titulos, verificacaoDeLinks, type Pagina } from "../../tools/verificar.ts";

const links = verificacaoDeLinks("");

const doc = (titulo: string, descricao: string, corpo = "") =>
  `<!doctype html><html><head><title>${titulo}</title><meta name="description" content="${descricao}"></head><body>${corpo}</body></html>`;
const pg = (caminho: string, html: string): Pagina => ({ arquivo: `${caminho.slice(1)}index.html`, caminho, html });

async function site(arquivos: Record<string, string>) {
  const pasta = await mkdtemp(join(tmpdir(), "verificar-"));
  for (const [rel, texto] of Object.entries(arquivos)) {
    await mkdir(dirname(join(pasta, rel)), { recursive: true });
    await writeFile(join(pasta, rel), texto);
  }
  return pasta;
}

test("links: passa com links, âncoras e recursos que existem; falha com link, recurso e âncora quebrados", async () => {
  const pasta = await site({
    "index.html": doc("A", "a", '<a href="/sobre/#perfil">s</a><a href="#topo" id="topo">t</a><img src="/img.png" alt=""><a href="https://example.com/x">e</a>'),
    "sobre/index.html": doc("B", "b", '<h2 id="perfil">p</h2>'),
    "img.png": "x",
  });
  try {
    assert.deepEqual(await links.rodar(await lerPaginas(pasta), pasta), []);
    await writeFile(join(pasta, "index.html"), doc("A", "a", '<a href="/nada/">n</a><a href="/sobre/#outro">o</a><img src="/falta.png" alt=""><a href="#sumiu">s</a>'));
    const problemas = await links.rodar(await lerPaginas(pasta), pasta);
    assert.equal(problemas.length, 4, problemas.join("\n"));
    assert.match(problemas.join("\n"), /quebrado: \/nada\//);
    assert.match(problemas.join("\n"), /quebrado: \/falta\.png/);
    assert.match(problemas.join("\n"), /âncora inexistente: \/sobre\/#outro/);
    assert.match(problemas.join("\n"), /âncora inexistente: #sumiu/);
  } finally {
    await rm(pasta, { recursive: true });
  }
});

test("contato: falha com mailto:, e-mail, telefone e tel:, e não confunde datas nem o @ do YouTube", () => {
  const ok = pg("/", doc("A", "a", '<a href="https://www.youtube.com/@erlimar">YouTube</a><p>Desde 2019-2022, 1200×630, R$ 1.500,00.</p><img src="/x@2x.png" alt="">'));
  assert.deepEqual(contato.rodar([ok], ""), []);
  const casos = [
    '<a href="mailto:alguem@example.com">e-mail</a>',
    "<p>Escreva para alguem@example.com</p>",
    "<p>Ligue (11) 98765-4321</p>",
    '<a href="tel:+5511987654321">ligar</a>',
  ];
  for (const corpo of casos) assert.ok((contato.rodar([pg("/", doc("A", "a", corpo))], "") as string[]).length > 0, corpo);
});

test("provisório: falha com TODO, lorem e em breve, e aceita a palavra todo", () => {
  assert.deepEqual(provisorio.rodar([pg("/", doc("A", "a", "<p>Todo o código e todo dia.</p>"))], ""), []);
  for (const t of ["TODO: texto", "Lorem ipsum", "Em breve"]) {
    assert.equal((provisorio.rodar([pg("/", doc("A", "a", `<p>${t}</p>`))], "") as string[]).length, 1, t);
  }
  assert.equal((provisorio.rodar([pg("/", doc("A", "TODO: descrição"))], "") as string[]).length, 1);
});

test("externos: falha com script, folha de estilo, imagem e fonte de outro domínio; links comuns passam", () => {
  assert.deepEqual(externos.rodar([pg("/", doc("A", "a", '<a href="https://github.com/erlimar">g</a><link rel="canonical" href="https://erlimar.com/">'))], ""), []);
  const casos = [
    '<script src="https://cdn.example.com/x.js"></script>',
    '<link rel="stylesheet" href="https://fonts.googleapis.com/css">',
    '<img src="https://i.ytimg.com/vi/x/hq.jpg" alt="">',
    "<style>@font-face{src:url(https://example.com/f.woff2)}</style>",
    '<iframe src="https://www.youtube.com/embed/x"></iframe>',
  ];
  for (const corpo of casos) assert.equal((externos.rodar([pg("/", doc("A", "a", corpo))], "") as string[]).length, 1, corpo);
});

test("títulos: falha com título repetido, descrição repetida e página sem título", () => {
  assert.deepEqual(titulos.rodar([pg("/", doc("A", "a")), pg("/b/", doc("B", "b"))], ""), []);
  assert.equal((titulos.rodar([pg("/", doc("A", "a")), pg("/b/", doc("A", "b"))], "") as string[]).length, 1);
  assert.equal((titulos.rodar([pg("/", doc("A", "a")), pg("/b/", doc("B", "a"))], "") as string[]).length, 1);
  assert.equal((titulos.rodar([pg("/", doc("", "a"))], "") as string[]).length, 1);
});

test("mapa: as páginas do mapa passam e /en/ falha", () => {
  const boas = ["/", "/404", "/sobre/", "/artigos/", "/artigos/um-artigo/", "/temas/codigo/", "/series/uma-serie/", "/projetos/x/", "/links/", "/marca/", "/videos/"];
  assert.deepEqual(mapa.rodar(boas.map((c) => pg(c, "")), ""), []);
  assert.equal((mapa.rodar([pg("/en/", "")], "") as string[]).length, 1);
  assert.equal((mapa.rodar([pg("/series/", "")], "") as string[]).length, 1, "/series/ sem série não está no mapa");
});
