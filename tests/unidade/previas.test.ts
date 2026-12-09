import assert from "node:assert/strict";
import { mkdtemp, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { chromium } from "@playwright/test";
import { RAIZ, lerTokens } from "../../tools/marca.ts";
import { escapar, gerar, pedidos, preencher } from "../../tools/previas.ts";
import { readFile } from "node:fs/promises";

const LONGO =
  "O que eu aprendi em quinze anos levando código do editor até a produção: deploys de sexta, incidentes às três da manhã, times pequenos, sistemas grandes e as decisões que eu tomaria de novo";

test("título longo reduz até 52px, corta com reticências e não invade a marca nem o rodapé", async () => {
  const modelo = await readFile(join(RAIZ, "brand/dist/social/og-modelo.html"), "utf8");
  const logo = await readFile(join(RAIZ, "brand/dist/logo/erlimar-completa-principal.svg"), "utf8");
  const html = preencher(modelo, logo, await lerTokens(), join(RAIZ, "brand/fonts"), { tipo: "artigos", slug: "x", titulo: LONGO, tema: "Código" }, "claro");
  const pasta = await mkdtemp(join(tmpdir(), "previa-"));
  await writeFile(join(pasta, "p.html"), html);
  const navegador = await chromium.launch();
  try {
    const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
    await pagina.goto(`file://${join(pasta, "p.html")}`);
    const r = await pagina.evaluate(async () => {
      await document.fonts.ready;
      (window as unknown as { ajustar: () => void }).ajustar();
      const t = document.getElementById("titulo")!;
      const caixa = (id: string) => document.getElementById(id)!.getBoundingClientRect();
      return {
        tamanho: getComputedStyle(t).fontSize,
        cortado: t.dataset.cortado,
        tituloTopo: caixa("titulo").top,
        tituloBase: caixa("titulo").bottom,
        marcaBase: caixa("marca").bottom,
        rodapeTopo: caixa("rodape").top,
        geist: document.fonts.check('650 52px Geist'),
      };
    });
    assert.equal(r.tamanho, "52px");
    assert.equal(r.cortado, "1");
    assert.ok(r.tituloTopo >= r.marcaBase, "o título invade a marca");
    assert.ok(r.tituloBase <= r.rodapeTopo, "o título invade o rodapé");
    assert.ok(r.geist, "a fonte Geist não carregou");
  } finally {
    await navegador.close();
    await rm(pasta, { recursive: true });
  }
});

test("o título é escapado no HTML do modelo", () => {
  assert.equal(escapar('<script>"&'), "&lt;script&gt;&quot;&amp;");
});

async function raizCom(conteudo: Record<string, string>) {
  const raiz = await mkdtemp(join(tmpdir(), "previas-"));
  for (const [arquivo, texto] of Object.entries(conteudo)) {
    await mkdir(join(raiz, "src/content", arquivo, ".."), { recursive: true });
    await writeFile(join(raiz, "src/content", arquivo), texto);
  }
  return raiz;
}

test("pede prévia para artigos publicados e projetos sem banner; rascunho só com --rascunhos", async () => {
  const raiz = await raizCom({
    "artigos/a/index.md": "---\ntitulo: A\ntema: codigo\n---\n",
    "artigos/r/index.md": "---\ntitulo: R\ntema: codigo\nrascunho: true\n---\n",
    "projetos/sem/index.md": "---\ntitulo: Sem\n---\n",
    "projetos/com/index.md": "---\ntitulo: Com\nbanner: ./b.png\n---\n",
  });
  try {
    const slugs = (await pedidos(raiz, false)).map((p) => `${p.tipo}/${p.slug}:${p.tema}`).sort();
    assert.deepEqual(slugs, ["artigos/a:Código", "projetos/sem:Projeto"]);
    assert.equal((await pedidos(raiz, true)).length, 3);
  } finally {
    await rm(raiz, { recursive: true });
  }
});

test("um segundo build sem mudanças não captura nada", async () => {
  const raiz = await raizCom({ "artigos/cache-teste/index.md": "---\ntitulo: Cache\ntema: arquitetura\n---\n" });
  const cache = join(raiz, "cache");
  try {
    const primeiro = await gerar(raiz, { cache });
    assert.deepEqual(primeiro, { capturadas: 2, total: 2 });
    const segundo = await gerar(raiz, { cache });
    assert.deepEqual(segundo, { capturadas: 0, total: 2 });
    assert.deepEqual((await readdir(join(raiz, "src/assets/previas/artigos"))).sort(), ["cache-teste-claro.png", "cache-teste-escuro.png"]);
  } finally {
    await rm(raiz, { recursive: true });
  }
});
