import { expect, test } from "@playwright/test";

test.describe("primeira visita", () => {
  test.use({ colorScheme: "dark" });
  test("com o sistema em modo escuro, o site aparece no tema escuro", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-tema", "escuro");
    const fundo = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
    expect(fundo).toBe("rgb(20, 19, 18)");
  });
});

test.describe("escolha lembrada", () => {
  test.use({ colorScheme: "dark" });
  test("a escolha do tema claro vale na volta, sem passar pelo escuro", async ({ page }) => {
    await page.goto("/");
    await page.getByRole("button", { name: /Usar tema claro/ }).click();
    await expect(page.locator("html")).toHaveAttribute("data-tema", "claro");
    // Registra o tema no primeiro momento em que o <html> existe, antes de qualquer pintura.
    await page.addInitScript(() => {
      new MutationObserver((_, obs) => {
        if (document.documentElement) {
          (window as unknown as { temas: string[] }).temas = [];
          const registrar = () => (window as unknown as { temas: string[] }).temas.push(document.documentElement.dataset["tema"] ?? "nenhum");
          new MutationObserver(registrar).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
          obs.disconnect();
        }
      }).observe(document, { childList: true });
    });
    await page.reload();
    const temas = await page.evaluate(() => (window as unknown as { temas: string[] }).temas);
    expect(temas).not.toContain("escuro");
    await expect(page.locator("html")).toHaveAttribute("data-tema", "claro");
  });
});

test("o botão de tema é alcançável pelo teclado e anuncia o tema e a ação", async ({ page }) => {
  await page.emulateMedia({ colorScheme: "light" });
  await page.goto("/");
  const botao = page.getByRole("button", { name: "Tema claro. Usar tema escuro" });
  await expect(botao).toBeVisible();
  await botao.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("button", { name: "Tema escuro. Usar tema claro" })).toBeFocused();
});

test.describe("sem JavaScript", () => {
  test.use({ javaScriptEnabled: false, colorScheme: "dark" });
  test("o tema segue o sistema e o botão não aparece", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveCSS("background-color", "rgb(20, 19, 18)");
    await expect(page.locator("html")).not.toHaveAttribute("data-tema", /.*/);
    await expect(page.locator("[data-botao-tema]")).toBeHidden();
  });
});
