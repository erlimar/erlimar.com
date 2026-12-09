import { expect, test } from "@playwright/test";

test("o guia aparece na ordem conceito, aplicação, downloads e licença", async ({ page }) => {
  await page.goto("/marca/");
  const ids = await page.locator(".guia__secao").evaluateAll((els) => els.map((e) => e.id));
  expect(ids).toEqual(["conceito", "aplicacao", "downloads", "licenca"]);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("A marca");
  await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
});

test("todos os links e imagens da página /marca/ respondem", async ({ page, request }) => {
  await page.goto("/marca/");
  const hrefs = await page.locator(".guia a[href]").evaluateAll((els) => els.map((e) => (e as HTMLAnchorElement).getAttribute("href")!));
  const srcs = await page.locator(".guia img").evaluateAll((els) => els.map((e) => (e as HTMLImageElement).getAttribute("src")!));
  expect(hrefs.length).toBeGreaterThan(150);
  expect(srcs.length).toBe(10);
  const quebrados: string[] = [];
  for (const url of [...new Set([...hrefs, ...srcs])]) {
    if (url.startsWith("#")) {
      if ((await page.locator(url.replace(/([^\w#-])/g, "\\$1")).count()) === 0) quebrados.push(url);
      continue;
    }
    if (/^https?:/.test(url)) continue;
    const r = await request.get(url);
    if (r.status() !== 200) quebrados.push(`${url} (${r.status()})`);
  }
  expect(quebrados).toEqual([]);
});

test("um download entrega o arquivo de brand/dist", async ({ request }) => {
  const r = await request.get("/marca/arquivos/logo/erlimar-completa-principal.svg");
  expect(r.status()).toBe(200);
  expect(await r.text()).toContain("<svg");
});

test("as imagens do guia têm dimensões declaradas", async ({ page }) => {
  await page.goto("/marca/");
  const semDimensao = await page.locator(".guia img").evaluateAll((els) => els.filter((e) => !e.getAttribute("width") || !e.getAttribute("height")).length);
  expect(semDimensao).toBe(0);
});
