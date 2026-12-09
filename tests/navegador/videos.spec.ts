import { expect, test } from "@playwright/test";

const EXTERNO = /youtube\.com|ytimg\.com|googlevideo\.com|google\.com|gstatic\.com|doubleclick\.net/;

test("a página de vídeos lista do mais recente ao mais antigo, com miniatura, título e data", async ({ page }) => {
  await page.goto("/videos/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Vídeos");
  await expect(page.locator(".video__titulo a")).toHaveText([/Vídeo de teste mais recente/, /Vídeo de teste antigo/]);
  const primeiro = page.locator(".video").first();
  await expect(primeiro.locator("time")).toHaveText("7 de dezembro de 2026");
  await expect(primeiro.locator("img")).toBeVisible();
  await expect(primeiro.getByRole("link")).toHaveAttribute("href", "https://www.youtube.com/watch?v=video-novo1");
});

test("a miniatura tem proporção 16:9, sem as faixas pretas do YouTube", async ({ page }) => {
  await page.goto("/videos/");
  const img = page.locator(".video img").first();
  const { w, h } = await img.evaluate((i: HTMLImageElement) => ({ w: i.naturalWidth, h: i.naturalHeight }));
  expect(Math.abs(w / h - 16 / 9)).toBeLessThan(0.02);
});

test("a página tem link para o canal", async ({ page }) => {
  await page.goto("/videos/");
  await expect(page.locator(".canal a")).toHaveAttribute("href", "https://www.youtube.com/@erlimar");
});

for (const rota of ["/", "/videos/", "/links/"]) {
  test(`nenhuma requisição vai ao YouTube ou ao Google ao abrir ${rota}`, async ({ page }) => {
    const externas: string[] = [];
    page.on("request", (r) => {
      if (EXTERNO.test(new URL(r.url()).hostname)) externas.push(r.url());
    });
    await page.goto(rota, { waitUntil: "networkidle" });
    expect(externas).toEqual([]);
  });
}

test("a navegação mostra Vídeos e a página inicial mostra o vídeo mais recente", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Vídeos" })).toBeVisible();
  await expect(page.locator(".ultimo-video .video__titulo")).toHaveText(/Vídeo de teste mais recente/);
});
