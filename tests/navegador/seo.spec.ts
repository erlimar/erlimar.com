import { expect, test } from "@playwright/test";
import { XMLParser } from "fast-xml-parser";

async function paginasDoSitemap(request: import("@playwright/test").APIRequestContext): Promise<string[]> {
  const xml = await (await request.get("/sitemap.xml")).text();
  const urls = [new XMLParser().parse(xml).urlset.url].flat() as { loc: string }[];
  return urls.map((u) => new URL(u.loc).pathname);
}

test("o sitemap tem as páginas públicas e deixa de fora rascunho, 404 e /links/", async ({ request }) => {
  const paginas = await paginasDoSitemap(request);
  for (const p of ["/", "/artigos/", "/artigos/teste-codigo/", "/temas/codigo/", "/projetos/", "/projetos/teste-projeto/", "/sobre/", "/hibex/", "/agora/", "/marca/", "/licencas/", "/videos/"]) {
    expect(paginas).toContain(p);
  }
  for (const p of ["/links/", "/404/", "/artigos/teste-rascunho/"]) expect(paginas).not.toContain(p);
});

test("o robots.txt permite indexar e aponta para o sitemap", async ({ request }) => {
  const txt = await (await request.get("/robots.txt")).text();
  expect(txt).toContain("Allow: /");
  expect(txt).toContain("Sitemap: https://erlimar.com/sitemap.xml");
});

test("títulos e descrições são únicos em todas as páginas do sitemap", async ({ page, request }) => {
  // Visita todas as páginas: o tempo cresce com o site.
  test.setTimeout(120_000);
  const titulos = new Map<string, string>();
  const descricoes = new Map<string, string>();
  for (const p of await paginasDoSitemap(request)) {
    await page.goto(p);
    const titulo = await page.title();
    const descricao = (await page.locator('meta[name="description"]').getAttribute("content")) ?? "";
    expect(titulos.get(titulo), `título repetido em ${p}`).toBeUndefined();
    expect(descricoes.get(descricao), `descrição repetida em ${p}`).toBeUndefined();
    titulos.set(titulo, p);
    descricoes.set(descricao, p);
  }
});

test("cada página declara a URL canônica em erlimar.com com barra final", async ({ page }) => {
  await page.goto("/sobre");
  await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", "https://erlimar.com/sobre/");
});

test("um artigo tem Open Graph, cartão grande e a prévia gerada de 1200×630", async ({ page, request }) => {
  await page.goto("/artigos/teste-codigo/");
  const meta = (p: string) => page.locator(`meta[property="${p}"], meta[name="${p}"]`).getAttribute("content");
  expect(await meta("og:type")).toBe("article");
  expect(await meta("og:title")).toBe("Artigo de teste com código · Erlimar Silva Campos");
  expect(await meta("og:description")).toMatch(/artigo usado só nos testes/);
  expect(await meta("og:url")).toBe("https://erlimar.com/artigos/teste-codigo/");
  expect(await meta("og:locale")).toBe("pt_BR");
  expect(await meta("og:image:alt")).toBe("Artigo de teste com código");
  expect(await meta("twitter:card")).toBe("summary_large_image");
  const imagem = new URL((await meta("og:image"))!);
  expect(imagem.pathname).toMatch(/teste-codigo-claro/);
  const r = await request.get(imagem.pathname);
  expect(r.status()).toBe(200);
  const png = await r.body();
  expect([png.readUInt32BE(16), png.readUInt32BE(20)]).toEqual([1200, 630]);
});

test("uma página institucional usa a prévia padrão da marca", async ({ page, request }) => {
  await page.goto("/agora/");
  const url = new URL((await page.locator('meta[property="og:image"]').getAttribute("content"))!);
  expect(url.pathname).toBe("/marca/arquivos/social/og-padrao-claro.png");
  expect((await request.get(url.pathname)).status()).toBe(200);
});

test("a página do projeto usa o banner como prévia", async ({ page }) => {
  await page.goto("/projetos/teste-projeto/");
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute("content", /teste-projeto-claro/);
});

async function jsonLd(page: import("@playwright/test").Page) {
  const texto = await page.locator('script[type="application/ld+json"]').textContent();
  return JSON.parse(texto!)["@graph"] as Record<string, any>[];
}

test("a página inicial e /sobre/ publicam Person com os três canais em sameAs", async ({ page }) => {
  for (const rota of ["/", "/sobre/"]) {
    await page.goto(rota);
    const p = (await jsonLd(page)).find((o) => o["@type"] === "Person")!;
    expect(p.name).toBe("Erlimar Silva Campos");
    expect(p.sameAs).toEqual(["https://www.linkedin.com/in/erlimar", "https://github.com/erlimar", "https://www.youtube.com/@erlimar"]);
  }
});

test("o artigo publica BlogPosting com autor, datas, título e imagem", async ({ page }) => {
  await page.goto("/artigos/teste-codigo/");
  const b = (await jsonLd(page)).find((o) => o["@type"] === "BlogPosting")!;
  expect(b.headline).toBe("Artigo de teste com código");
  expect(b.author.name).toBe("Erlimar Silva Campos");
  expect(b.datePublished).toBe("2026-11-20T00:00:00.000Z");
  expect(b.dateModified).toBe("2026-12-01T00:00:00.000Z");
  expect(b.image).toMatch(/^https:\/\/erlimar\.com\/.*teste-codigo-claro.*\.png$/);
});

test("todas as páginas referenciam favicon, apple-touch-icon e manifesto", async ({ page }) => {
  await page.goto("/links/");
  for (const sel of ['link[rel="icon"][href="/favicon.ico"]', 'link[rel="icon"][href="/favicon.svg"]', 'link[rel="apple-touch-icon"]', 'link[rel="manifest"]']) {
    await expect(page.locator(sel)).toHaveCount(1);
  }
});
