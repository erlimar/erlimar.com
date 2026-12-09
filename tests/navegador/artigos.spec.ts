import { expect, test } from "@playwright/test";

const ARTIGO = "/artigos/teste-codigo/";

test("a página do artigo mostra título, datas, tema, tempo de leitura e licença", async ({ page }) => {
  await page.goto(ARTIGO);
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Artigo de teste com código");
  await expect(page.getByText(/Publicado em\s+20 de novembro de 2026/)).toBeVisible();
  await expect(page.getByText(/Atualizado em\s+1 de dezembro de 2026/)).toBeVisible();
  await expect(page.locator(".artigo__tema a")).toHaveAttribute("href", "/temas/codigo/");
  await expect(page.getByText(/\d+ min de leitura/)).toBeVisible();
  const licenca = page.locator(".artigo__licenca");
  await expect(licenca).toContainText("Erlimar Silva Campos");
  await expect(licenca.getByRole("link", { name: /CC BY-NC-ND 4.0/ })).toHaveAttribute("href", /creativecommons\.org\/licenses\/by-nc-nd\/4\.0/);
});

test("título em Geist, texto em Newsreader e código em Geist Mono", async ({ page }) => {
  await page.goto(ARTIGO);
  await expect(page.locator("h1")).toHaveCSS("font-family", /^Geist,/);
  await expect(page.locator(".prosa p").first()).toHaveCSS("font-family", /^Newsreader,/);
  await expect(page.locator(".prosa pre code")).toHaveCSS("font-family", /^"Geist Mono"/);
});

for (const largura of [1440, 1920]) test(`em tela larga (${largura}px), as linhas do texto têm no máximo cerca de 75 caracteres`, async ({ page }) => {
  await page.setViewportSize({ width: largura, height: 900 });
  await page.goto(ARTIGO);
  const maior = await page.locator(".prosa p").first().evaluate((p) => {
    const texto = p.firstChild!;
    const range = document.createRange();
    const linhas = new Map<number, number>();
    for (let i = 0; i < texto.textContent!.length; i++) {
      range.setStart(texto, i);
      range.setEnd(texto, i + 1);
      const topo = Math.round(range.getBoundingClientRect().top);
      linhas.set(topo, (linhas.get(topo) ?? 0) + 1);
    }
    return Math.max(...linhas.values());
  });
  expect(maior).toBeLessThanOrEqual(78);
});

test("em tela grande, o texto e a coluna de leitura crescem; no celular, ficam no tamanho base", async ({ page }) => {
  const medir = async (largura: number) => {
    await page.setViewportSize({ width: largura, height: 900 });
    await page.goto(ARTIGO);
    return page.locator(".prosa").first().evaluate((el) => ({
      fonte: parseFloat(getComputedStyle(el).fontSize),
      coluna: el.getBoundingClientRect().width,
    }));
  };
  const celular = await medir(390);
  const grande = await medir(1920);
  expect(celular.fonte).toBe(19);
  expect(grande.fonte).toBeGreaterThanOrEqual(22);
  expect(grande.coluna).toBeGreaterThanOrEqual(690);
});

test("tabelas têm cabeçalho destacado, linhas separadas e números à direita", async ({ page }) => {
  await page.goto(ARTIGO);
  const tabela = page.locator(".prosa table");
  await expect(tabela).toHaveCSS("border-collapse", "collapse");
  await expect(tabela.locator("th").first()).not.toHaveCSS("background-color", "rgba(0, 0, 0, 0)");
  await expect(tabela.locator("th").first()).toHaveCSS("border-bottom-width", "2px");
  await expect(tabela.locator("td").first()).toHaveCSS("border-bottom-width", "1px");
  await expect(tabela.locator("td").first()).toHaveCSS("text-align", /^(left|start)$/);
  await expect(tabela.locator("td").nth(1)).toHaveCSS("text-align", "right");
});

test("em 320px, a tabela cabe na tela sem rolagem horizontal", async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 });
  await page.goto(ARTIGO);
  await expect(page.locator(".prosa table")).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("código tem destaque de sintaxe sem JavaScript e rola só dentro do bloco no celular", async ({ browser }) => {
  const contexto = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 360, height: 740 } });
  const page = await contexto.newPage();
  await page.goto(ARTIGO);
  const pre = page.locator(".prosa pre");
  await expect(pre.locator("span[style*='--astro-code-token-keyword']").first()).toBeVisible();
  const { doc, bloco, rolavel } = await pre.evaluate((el) => ({
    doc: document.documentElement.scrollWidth,
    bloco: el.getBoundingClientRect().right,
    rolavel: el.scrollWidth > el.clientWidth,
  }));
  expect(doc).toBeLessThanOrEqual(360);
  expect(bloco).toBeLessThanOrEqual(360);
  expect(rolavel).toBeTruthy();
  await contexto.close();
});

test("imagens do artigo têm dimensões declaradas e texto alternativo", async ({ page }) => {
  await page.goto(ARTIGO);
  const img = page.getByRole("img", { name: "Um diagrama de teste" });
  await expect(img).toHaveAttribute("width", /\d+/);
  await expect(img).toHaveAttribute("height", /\d+/);
});

test("a lista de artigos mostra do mais recente para o mais antigo, sem rascunho", async ({ page }) => {
  await page.goto("/artigos/");
  const titulos = await page.locator(".item-artigo__titulo").allTextContents();
  expect(titulos.indexOf("Artigo de teste com código")).toBeLessThan(titulos.indexOf("Artigo de teste de arquitetura"));
  expect(titulos).not.toContain("Rascunho secreto de teste");
});

test("o rascunho não tem página publicada", async ({ page }) => {
  const r = await page.goto("/artigos/teste-rascunho/");
  expect(r?.status()).toBe(404);
});

test("a página de tema mostra a descrição e só os artigos do tema", async ({ page }) => {
  await page.goto("/temas/arquitetura/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("Arquitetura");
  const titulos = await page.locator(".item-artigo__titulo").allTextContents();
  expect(titulos).toEqual(["Artigo de teste de arquitetura"]);
});

test("tema sem artigos não tem página", async ({ page }) => {
  const r = await page.goto("/temas/infra-e-operacao/");
  expect(r?.status()).toBe(404);
});

test("a navegação mostra Artigos quando há artigo publicado", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Artigos" })).toBeVisible();
});

test("o fim do artigo leva ao artigo anterior", async ({ page }) => {
  await page.goto(ARTIGO);
  await expect(page.getByRole("navigation", { name: "Outros artigos" }).getByRole("link")).toHaveText(["Artigo de teste de arquitetura"]);
});

test("nenhum arquivo do site publicado menciona o rascunho", async () => {
  const { readdir, readFile } = await import("node:fs/promises");
  const { join } = await import("node:path");
  const dist = join(process.cwd(), "tests/.site-teste/dist");
  const vazados: string[] = [];
  for (const item of await readdir(dist, { recursive: true, withFileTypes: true })) {
    if (!item.isFile() || !/\.(html|xml|json|txt|js)$/.test(item.name)) continue;
    const arquivo = join(item.parentPath, item.name);
    if (/teste-rascunho|Rascunho secreto/.test(await readFile(arquivo, "utf8"))) vazados.push(arquivo);
  }
  expect(vazados).toEqual([]);
});
