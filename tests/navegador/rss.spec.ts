import { expect, test } from "@playwright/test";
import { XMLParser, XMLValidator } from "fast-xml-parser";

test("o feed RSS é válido e traz os artigos publicados com título, link, data, resumo e tema", async ({ request }) => {
  const r = await request.get("/rss.xml");
  expect(r.status()).toBe(200);
  const xml = await r.text();
  expect(XMLValidator.validate(xml)).toBe(true);
  const canal = new XMLParser().parse(xml).rss.channel;
  expect(canal.title).toBe("Erlimar Silva Campos");
  expect(canal.language).toBe("pt-BR");
  const itens = [canal.item].flat();
  const titulos = itens.map((i: { title: string }) => i.title);
  expect(titulos).toContain("Artigo de teste com código");
  expect(titulos).not.toContain("Rascunho secreto de teste");
  const item = itens.find((i: { title: string }) => i.title === "Artigo de teste com código");
  expect(item.link).toBe("https://erlimar.com/artigos/teste-codigo/");
  expect(item.pubDate).toMatch(/2026/);
  expect(item.description).toMatch(/artigo usado só nos testes/);
  expect(item.category).toBe("Código");
});

test("as páginas anunciam o feed no cabeçalho HTML", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator('link[rel="alternate"][type="application/rss+xml"]')).toHaveAttribute("href", "/rss.xml");
});
