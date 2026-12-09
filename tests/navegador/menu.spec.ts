import { expect, test } from "@playwright/test";

test.use({ viewport: { width: 360, height: 740 } });

test("o menu abre e fecha pelo teclado e devolve o foco", async ({ page }) => {
  await page.goto("/");
  const botao = page.getByRole("button", { name: "Menu" });
  await expect(botao).toHaveAttribute("aria-expanded", "false");
  await botao.focus();
  await page.keyboard.press("Enter");
  await expect(botao).toHaveAttribute("aria-expanded", "true");
  const lista = page.locator("#navegacao-lista");
  await expect(lista).toBeVisible();
  await expect(lista.locator("a").first()).toBeFocused();
  await page.keyboard.press("Shift+Tab");
  await expect(botao).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(lista).toBeHidden();
  await expect(botao).toHaveAttribute("aria-expanded", "false");
});

test("Esc fecha o menu, devolve o foco e não mostra a nota do esc", async ({ page }) => {
  await page.goto("/");
  const botao = page.getByRole("button", { name: "Menu" });
  await botao.click();
  await expect(page.locator("#navegacao-lista")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.locator("#navegacao-lista")).toBeHidden();
  await expect(botao).toBeFocused();
  await expect(page.locator("[data-nota-esc]")).toBeEmpty();
  await expect(page.locator("[data-nota-esc]")).not.toHaveClass(/visivel/);
});

test("clicar fora fecha o menu", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "Menu" }).click();
  await page.mouse.click(20, 700);
  await expect(page.locator("#navegacao-lista")).toBeHidden();
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test("a navegação aparece sem menu", async ({ page }) => {
    await page.goto("/");
    await expect(page.getByRole("link", { name: "Sobre" })).toBeVisible();
    await expect(page.getByRole("button", { name: "Menu" })).toBeHidden();
  });
});
