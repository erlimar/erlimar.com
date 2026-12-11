/**
 * Faixa "RASCUNHO" (spec site/previa-de-rascunhos). O build de rascunhos do
 * site de teste é servido na porta PORTA_RASCUNHOS; o de publicação, na
 * baseURL padrão. Fixture: teste-rascunho (rascunho) e teste-codigo (publicado).
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { PORTA_RASCUNHOS } from "../../playwright.config.ts";

const RASCUNHOS = `http://localhost:${PORTA_RASCUNHOS}`;

test("o rascunho mostra a faixa no topo do artigo, no build de rascunhos", async ({ page }) => {
  await page.goto(`${RASCUNHOS}/artigos/teste-rascunho/`);
  const faixa = page.locator(".faixa-rascunho");
  await expect(faixa).toBeVisible();
  await expect(faixa).toContainText("RASCUNHO");
  const [yFaixa, yTitulo] = await Promise.all([faixa, page.locator("h1")].map(async (l) => (await l.boundingBox())!.y));
  expect(yFaixa).toBeLessThan(yTitulo!);
});

for (const tema of ["claro", "escuro"] as const) {
  test(`a página do rascunho passa no axe-core, tema ${tema}`, async ({ page }) => {
    await page.addInitScript((t) => localStorage.setItem("tema", t), tema);
    await page.goto(`${RASCUNHOS}/artigos/teste-rascunho/`);
    await expect(page.locator("html")).toHaveAttribute("data-tema", tema);
    const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
    expect(r.passes.map((p) => p.id)).toContain("color-contrast");
    expect(r.violations.map((v) => `[${v.id}] ${v.help}`)).toEqual([]);
  });
}

test("artigo publicado não tem a faixa, nem no build de rascunhos nem no de publicação", async ({ page }) => {
  for (const url of [`${RASCUNHOS}/artigos/teste-codigo/`, "/artigos/teste-codigo/"]) {
    await page.goto(url);
    await expect(page.locator("h1")).toBeVisible();
    await expect(page.locator(".faixa-rascunho")).toHaveCount(0);
  }
});
