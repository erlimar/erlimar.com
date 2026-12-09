import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 360, height: 740 } });

test("no celular, todos os botões aparecem sem rolar e são fáceis de tocar", async ({ page }) => {
  await page.goto("/links/");
  const botoes = page.locator(".links__botao");
  await expect(botoes).toHaveCount(5);
  for (const b of await botoes.all()) {
    const caixa = (await b.boundingBox())!;
    expect(caixa.y + caixa.height).toBeLessThanOrEqual(740);
    expect(caixa.height).toBeGreaterThanOrEqual(44);
  }
});

test("não tem cabeçalho nem navegação do site", async ({ page }) => {
  await page.goto("/links/");
  await expect(page.getByRole("navigation", { name: "Principal" })).toHaveCount(0);
  await expect(page.locator("header.cabecalho")).toHaveCount(0);
});

test("o primeiro botão leva ao conteúdo mais recente, com o título", async ({ page }) => {
  await page.goto("/links/");
  const primeiro = page.locator(".links__botao").first();
  // O vídeo simulado (07/12/2026) é mais recente que o artigo de teste (20/11/2026).
  await expect(primeiro).toContainText("Vídeo mais recente");
  await expect(primeiro).toContainText("Vídeo de teste mais recente");
  await expect(primeiro).toHaveAttribute("href", "https://www.youtube.com/watch?v=video-novo1");
});

test("o botão do site leva à página inicial e os canais vêm em seguida", async ({ page }) => {
  await page.goto("/links/");
  await expect(page.getByRole("link", { name: "erlimar.com" })).toHaveAttribute("href", "/");
  await expect(page.locator(".links__botao").nth(2)).toHaveAttribute("href", "https://www.linkedin.com/in/erlimar");
});

test("a página pede para não ser indexada", async ({ page }) => {
  await page.goto("/links/");
  await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", "noindex");
});
