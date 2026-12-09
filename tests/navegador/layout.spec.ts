import { expect, test } from "@playwright/test";

const LARGURAS = [320, 768, 1280];

for (const largura of LARGURAS) {
  test(`em ${largura}px nada rola na horizontal nem é cortado`, async ({ page }) => {
    await page.setViewportSize({ width: largura, height: 800 });
    await page.goto("/");
    const larguraDoc = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(larguraDoc).toBeLessThanOrEqual(largura);
    const cortados = await page.evaluate(() =>
      [...document.querySelectorAll("header *, footer *, main *")]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && (r.right > innerWidth + 0.5 || r.left < -0.5) && !el.closest(".so-leitor, .pular");
        })
        .map((el) => el.outerHTML.slice(0, 80)),
    );
    expect(cortados).toEqual([]);
  });
}

test("o primeiro Tab foca o link para pular ao conteúdo", async ({ page }) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(page.locator(":focus")).toHaveText("Pular para o conteúdo");
});

test("a página declara o idioma pt-BR", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("html")).toHaveAttribute("lang", "pt-BR");
});
