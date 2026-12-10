import { expect, test } from "@playwright/test";

/** Séries de artigos (spec site/series). Fixture: "Série de teste", aberta, com as partes 1 e 2 publicadas e a 3 em rascunho. */
const PARTE_UM = "/artigos/teste-serie-parte-um/";
const PARTE_DOIS = "/artigos/teste-serie-parte-dois/";
const SERIE = "/series/serie-de-teste/";

test("o topo do artigo mostra a série e a parte, com link para a página da série", async ({ page }) => {
  await page.goto(PARTE_UM);
  const topo = page.locator(".artigo__serie");
  await expect(topo).toContainText("Série de teste");
  await expect(topo).toContainText("Parte 1");
  await expect(topo.getByRole("link", { name: "Série de teste" })).toHaveAttribute("href", SERIE);
});

test("o fim da parte 1 lista as partes em ordem, marca a atual sem link e leva à parte 2", async ({ page }) => {
  await page.goto(PARTE_UM);
  const bloco = page.getByRole("region", { name: /Nesta série/ });
  const itens = bloco.locator("ol li");
  await expect(itens).toHaveCount(2);
  await expect(itens.nth(0)).toContainText("Parte um da série de teste");
  await expect(itens.nth(1)).toContainText("Parte dois da série de teste");
  await expect(itens.nth(0).locator('[aria-current="page"]')).toBeVisible();
  await expect(itens.nth(0).getByRole("link")).toHaveCount(0);
  await expect(bloco.locator(".nesta-serie__proxima").getByRole("link")).toHaveText("Parte dois da série de teste");
});

test("a última parte publicada de série aberta não tem próxima parte nem texto provisório", async ({ page }) => {
  await page.goto(PARTE_DOIS);
  const bloco = page.getByRole("region", { name: /Nesta série/ });
  await expect(bloco).toBeVisible();
  await expect(bloco.locator(".nesta-serie__proxima")).toHaveCount(0);
  await expect(bloco).not.toContainText(/em breve|próxima/i);
});

test("a parte em rascunho fica fora da lista, da página da série e dos links", async ({ page }) => {
  for (const url of [PARTE_UM, PARTE_DOIS, SERIE, "/artigos/", "/"]) {
    await page.goto(url);
    await expect(page.locator("body")).not.toContainText("Terceira parte inédita");
    await expect(page.locator('a[href*="teste-serie-parte-tres"]')).toHaveCount(0);
  }
  expect((await page.goto("/artigos/teste-serie-parte-tres/"))?.status()).toBe(404);
});

test("série aberta não mostra total de partes em nenhuma página", async ({ page }) => {
  for (const url of [PARTE_UM, PARTE_DOIS, SERIE, "/artigos/"]) {
    await page.goto(url);
    await expect(page.locator("main")).not.toContainText(/Parte \d+ de \d+/);
  }
});

test("a página da série mostra a descrição e as partes em ordem de parte", async ({ page }) => {
  await page.goto(SERIE);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Série de teste");
  await expect(page.locator("main")).toContainText("Uma série usada só nos testes automáticos");
  expect(await page.locator(".item-artigo__titulo").allTextContents()).toEqual(["Parte um da série de teste", "Parte dois da série de teste"]);
});

test("artigo sem série não mostra nenhum bloco ou indicação de série", async ({ page }) => {
  await page.goto("/artigos/teste-codigo/");
  await expect(page.locator(".artigo__serie, .nesta-serie")).toHaveCount(0);
  await expect(page.locator("main")).not.toContainText("Série");
});

test("nas listas, só os artigos de série mostram a série, e a ordem continua por data", async ({ page }) => {
  await page.goto("/artigos/");
  const itens = page.locator(".item-artigo");
  const titulos = await page.locator(".item-artigo__titulo").allTextContents();
  expect(titulos.indexOf("Parte dois da série de teste")).toBeLessThan(titulos.indexOf("Parte um da série de teste"));
  await expect(itens.filter({ hasText: "Parte um da série de teste" }).locator(".item-artigo__serie")).toContainText(/Série de teste.*Parte 1/);
  await expect(itens.filter({ hasText: "Artigo de teste com código" }).locator(".item-artigo__serie")).toHaveCount(0);
});

test("o BlogPosting da parte indica a série com nome e endereço", async ({ page }) => {
  await page.goto(PARTE_UM);
  const grafo = JSON.parse((await page.locator('script[type="application/ld+json"]').textContent())!)["@graph"] as Record<string, any>[];
  const b = grafo.find((o) => o["@type"] === "BlogPosting")!;
  expect(b.isPartOf).toEqual({ "@type": "CreativeWorkSeries", name: "Série de teste", url: "https://erlimar.com/series/serie-de-teste/" });
});
