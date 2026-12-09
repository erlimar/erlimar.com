import { expect, test } from "@playwright/test";

const ROTAS = ["/", "/artigos/", "/temas/codigo/", "/sobre/", "/hibex/", "/projetos/", "/agora/", "/marca/", "/licencas/"];

for (const rota of ROTAS) {
  test(`a rota ${rota} existe`, async ({ page }) => {
    const r = await page.goto(rota);
    expect(r?.status()).toBe(200);
  });
}

test("rota sem barra final leva à rota com barra", async ({ page }) => {
  await page.goto("/sobre");
  expect(new URL(page.url()).pathname).toBe("/sobre/");
});

test("/en/ dá 404 e nenhuma página tem link para /en/", async ({ page }) => {
  const r = await page.goto("/en/");
  expect(r?.status()).toBe(404);
  await page.goto("/");
  await expect(page.locator('a[href^="/en"]')).toHaveCount(0);
});

test("a página inicial mostra nome, rótulo e apresentação sem rolar no celular, e depois os artigos", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 740 });
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Erlimar Silva Campos");
  for (const seletor of ["h1", ".apresentacao__rotulo", ".apresentacao__texto"]) {
    const caixa = (await page.locator(seletor).boundingBox())!;
    expect(caixa.y + caixa.height).toBeLessThanOrEqual(740);
  }
  await expect(page.locator(".apresentacao__rotulo")).toHaveText("Do código à produção");
  await expect(page.getByRole("heading", { name: "Artigos recentes" })).toBeVisible();
});

test("o título da página inicial é o nome com o rótulo", async ({ page }) => {
  await page.goto("/");
  await expect(page).toHaveTitle("Erlimar Silva Campos · Do código à produção");
});

test("a página Sobre termina com os três canais", async ({ page }) => {
  await page.goto("/sobre/");
  const canais = page.locator(".contato").getByRole("link");
  await expect(canais).toHaveText([/LinkedIn/, /GitHub/, /YouTube/]);
  await expect(canais.nth(0)).toHaveAttribute("href", "https://www.linkedin.com/in/erlimar");
  await expect(canais.nth(1)).toHaveAttribute("href", "https://github.com/erlimar");
  await expect(canais.nth(2)).toHaveAttribute("href", "https://www.youtube.com/@erlimar");
});

test("a página Hibex mostra a ficha do projeto e o link para hibex.co", async ({ page }) => {
  await page.goto("/hibex/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Hibex Solutions");
  await expect(page.locator(".ficha")).toContainText("Período");
  await expect(page.getByRole("link", { name: /Visitar o site/ })).toHaveAttribute("href", "https://hibex.co");
  await expect(page.locator(".ficha__banner")).toHaveCount(0);
});

test("a página Agora mostra a data da última atualização", async ({ page }) => {
  await page.goto("/agora/");
  await expect(page.getByText(/Atualizado em \d+ de \w+ de \d{4}/)).toBeVisible();
});

test("o rodapé tem os canais, Marca e Licenças", async ({ page }) => {
  await page.goto("/");
  const rodape = page.locator("footer");
  for (const nome of [/LinkedIn/, /GitHub/, /YouTube/, "Marca", "Licenças"]) {
    await expect(rodape.getByRole("link", { name: nome })).toBeVisible();
  }
});

test("links externos são anunciados como externos", async ({ page }) => {
  await page.goto("/");
  await expect(page.locator("footer").getByRole("link", { name: "LinkedIn (site externo)" })).toBeVisible();
});
