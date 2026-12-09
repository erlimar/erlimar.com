import { expect, test } from "@playwright/test";

const NOTA = "e·s·c — Erlimar Silva Campos.";

test.describe("nota da tecla Esc", () => {
  test("aparece com Esc e some sozinha depois de 4 segundos, sem mudar URL nem rolagem", async ({ page }) => {
    await page.clock.install();
    await page.goto("/");
    await page.evaluate(() => window.scrollTo(0, 0));
    const url = page.url();
    await page.keyboard.press("Escape");
    const nota = page.locator("[data-nota-esc]");
    await expect(nota).toHaveText(NOTA);
    await expect(nota).toBeVisible();
    await page.clock.runFor(3900);
    await expect(nota).toHaveText(NOTA);
    await page.clock.runFor(200);
    await expect(nota).toBeEmpty();
    expect(page.url()).toBe(url);
  });

  test("Esc de novo esconde a nota e não abre outra", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Escape");
    await page.keyboard.press("Escape");
    await expect(page.locator("[data-nota-esc]")).toBeEmpty();
    await expect(page.locator(".nota-esc")).toHaveCount(1);
  });

  test("clicar fora esconde a nota", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Escape");
    await page.mouse.click(400, 300);
    await expect(page.locator("[data-nota-esc]")).toBeEmpty();
  });

  test("com foco num campo de texto, a nota não aparece", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => {
      const campo = document.createElement("input");
      campo.id = "campo-teste";
      document.querySelector("main")!.append(campo);
    });
    await page.locator("#campo-teste").focus();
    await page.keyboard.press("Escape");
    await expect(page.locator("[data-nota-esc]")).toBeEmpty();
  });

  test("um componente que já tratou o Esc impede a nota", async ({ page }) => {
    await page.goto("/");
    await page.evaluate(() => document.addEventListener("keydown", (e) => e.preventDefault(), { capture: true }));
    await page.keyboard.press("Escape");
    await expect(page.locator("[data-nota-esc]")).toBeEmpty();
  });

  test("a região aria-live existe vazia no carregamento e o foco não muda", async ({ page }) => {
    await page.goto("/");
    const regiao = page.locator("[data-nota-esc]");
    await expect(regiao).toHaveAttribute("aria-live", "polite");
    await expect(regiao).toBeEmpty();
    await page.getByRole("link", { name: "Projetos" }).focus();
    await page.keyboard.press("Escape");
    await expect(regiao).toHaveText(NOTA);
    await expect(page.getByRole("link", { name: "Projetos" })).toBeFocused();
  });

  test.describe("movimento reduzido", () => {
    test.use({ reducedMotion: "reduce" });
    test("a nota aparece sem animação", async ({ page }) => {
      await page.goto("/");
      await page.keyboard.press("Escape");
      const duracao = await page.locator("[data-nota-esc]").evaluate((el) => getComputedStyle(el).transitionDuration);
      expect(duracao.split(",").every((d) => parseFloat(d) === 0)).toBeTruthy();
    });
  });

  test("sem preferência de movimento, o esmaecimento dura no máximo 200 ms", async ({ page }) => {
    await page.goto("/");
    const duracao = await page.locator("[data-nota-esc]").evaluate((el) => getComputedStyle(el).transitionDuration);
    expect(Math.max(...duracao.split(",").map((d) => parseFloat(d)))).toBeLessThanOrEqual(0.2);
  });
});

test.describe("página de não encontrado", () => {
  test("Esc leva ao início e o voltar retorna à 404", async ({ page }) => {
    await page.goto("/nao-existe/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada.");
    await expect(page.getByRole("link", { name: "Voltar ao início" })).toBeVisible();
    await page.keyboard.press("Escape");
    await page.waitForURL((u) => u.pathname === "/");
    await page.goBack();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Página não encontrada.");
  });

  test("na 404, Esc com menu aberto só fecha o menu", async ({ page }) => {
    await page.setViewportSize({ width: 360, height: 740 });
    await page.goto("/nao-existe/");
    await page.getByRole("button", { name: "Menu" }).click();
    await page.keyboard.press("Escape");
    await expect(page.locator("#navegacao-lista")).toBeHidden();
    expect(new URL(page.url()).pathname).toBe("/nao-existe/");
    await page.keyboard.press("Escape");
    await page.waitForURL((u) => u.pathname === "/");
  });
});

test.describe("iniciais no rodapé", () => {
  test("com foco de teclado, E, S e C acendem em petróleo e o nome é lido inteiro", async ({ page }) => {
    await page.emulateMedia({ colorScheme: "light" });
    await page.goto("/");
    const nome = page.getByRole("link", { name: "Erlimar Silva Campos", exact: true });
    for (let i = 0; i < 40 && !(await nome.evaluate((el) => el === document.activeElement)); i++) await page.keyboard.press("Tab");
    await expect(nome).toBeFocused();
    await expect
      .poll(() => nome.locator(".inicial").evaluateAll((els) => els.map((el) => getComputedStyle(el).color)))
      .toEqual(["rgb(11, 110, 102)", "rgb(11, 110, 102)", "rgb(11, 110, 102)"]);
    await expect(nome.locator(".inicial")).toHaveText(["E", "S", "C"]);
  });

  test.describe("movimento reduzido", () => {
    test.use({ reducedMotion: "reduce" });
    test("as letras mudam de cor sem transição", async ({ page }) => {
      await page.goto("/");
      const duracao = await page.locator(".inicial").first().evaluate((el) => getComputedStyle(el).transitionDuration);
      expect(parseFloat(duracao)).toBe(0);
    });
  });
});

test("o console mostra só a assinatura, uma vez", async ({ page }) => {
  const mensagens: string[] = [];
  page.on("console", (m) => mensagens.push(`${m.type()}: ${m.text()}`));
  page.on("pageerror", (e) => mensagens.push(`erro: ${e.message}`));
  await page.goto("/");
  await page.waitForLoadState("networkidle");
  expect(mensagens).toHaveLength(1);
  expect(mensagens[0]).toContain("e·s·c — Erlimar Silva Campos");
  expect(mensagens[0]).toContain("github.com/erlimar/erlimar.com");
});
