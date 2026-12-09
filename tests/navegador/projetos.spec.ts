import { expect, test } from "@playwright/test";

test("a lista abre com a frase da página e mostra os projetos na ordem definida", async ({ page }) => {
  await page.goto("/projetos/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projetos");
  const titulos = await page.locator(".card__titulo").allTextContents();
  // Hibex (ordem 1), Projeto de teste (ordem 2), depois os sem ordem do mais recente ao mais antigo.
  expect(titulos.slice(0, 3)).toEqual(["Hibex Solutions", "Projeto de teste", "Projeto de teste com site"]);
});

test("cada card é um único link com o nome do projeto e cobre o card inteiro", async ({ page }) => {
  await page.goto("/projetos/");
  const card = page.locator(".card").filter({ hasText: "Projeto de teste com site" });
  await expect(card.getByRole("link")).toHaveCount(1);
  await expect(card.getByRole("link")).toHaveAccessibleName("Projeto de teste com site");
  await card.scrollIntoViewIfNeeded();
  const caixa = (await card.boundingBox())!;
  await page.mouse.click(caixa.x + 10, caixa.y + caixa.height - 10);
  await page.waitForURL("**/projetos/teste-site/");
});

test("período, situação e resumo aparecem no card", async ({ page }) => {
  await page.goto("/projetos/");
  const card = page.locator(".card").filter({ hasText: "Projeto de teste com site" });
  await expect(card).toContainText("desde agosto de 2024");
  await expect(card).toContainText("Ativo");
  await expect(card).toContainText("em andamento, com site e sem código aberto");
});

test("o card da Hibex leva a /hibex/ e /projetos/hibex/ não existe", async ({ page }) => {
  await page.goto("/projetos/");
  await expect(page.locator(".card").filter({ hasText: "Hibex Solutions" }).getByRole("link")).toHaveAttribute("href", "/hibex/");
  const r = await page.goto("/projetos/hibex/");
  expect(r?.status()).toBe(404);
});

test("a página do projeto mostra a ficha, o depoimento e os artigos relacionados", async ({ page }) => {
  await page.goto("/projetos/teste-projeto/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projeto de teste");
  await expect(page.locator(".ficha")).toContainText("março de 2019 a junho de 2022");
  await expect(page.locator(".ficha")).toContainText("autor e mantenedor");
  await expect(page.locator(".ficha")).toContainText("Encerrado");
  for (const secao of ["Do que se tratou", "Os desafios", "O que aprendi"]) {
    await expect(page.getByRole("heading", { level: 2, name: secao })).toBeVisible();
  }
  await expect(page.getByRole("heading", { name: "Artigos sobre este projeto" })).toBeVisible();
  await expect(page.locator(".relacionados .item-artigo__titulo")).toHaveText(["Artigo de teste com código"]);
});

test("só os botões que existem aparecem", async ({ page }) => {
  await page.goto("/projetos/teste-site/");
  await expect(page.getByRole("link", { name: /Visitar o site/ })).toHaveAttribute("href", "https://example.com");
  await expect(page.getByRole("link", { name: /Ver o código/ })).toHaveCount(0);
  await page.goto("/projetos/teste-projeto/");
  await expect(page.getByRole("link", { name: /Ver o código/ })).toBeVisible();
  await expect(page.getByRole("link", { name: /Visitar o site/ })).toHaveCount(0);
});

test("projeto sem artigos relacionados não mostra a seção", async ({ page }) => {
  await page.goto("/projetos/teste-site/");
  await expect(page.getByRole("heading", { name: "Artigos sobre este projeto" })).toHaveCount(0);
});

test("projeto sem imagens tem card e banner gerados com o título, nos dois temas", async ({ page }) => {
  await page.goto("/projetos/");
  const card = page.locator(".card").filter({ hasText: "Projeto de teste" }).first();
  const claro = card.locator("img.imagem-claro");
  await expect(claro).toBeVisible();
  await expect(claro).toHaveAttribute("src", /teste-projeto-claro/);
  await expect(card.locator("img.imagem-escuro")).toBeHidden();
  await page.getByRole("button", { name: /Usar tema escuro/ }).click();
  await expect(card.locator("img.imagem-escuro")).toBeVisible();
  await expect(claro).toBeHidden();
  await page.goto("/projetos/teste-projeto/");
  await expect(page.locator(".ficha img.imagem-escuro")).toBeVisible();
});

test("card próprio é usado como está, e o banner que falta é gerado", async ({ page }) => {
  await page.goto("/projetos/");
  const card = page.locator(".card").filter({ hasText: "Projeto de teste com site" });
  await expect(card.locator("img")).toHaveCount(1);
  await expect(card.locator("img")).toHaveAttribute("src", /card/);
  await page.goto("/projetos/teste-site/");
  await expect(page.locator(".ficha img.imagem-claro")).toHaveAttribute("src", /teste-site-claro/);
});
