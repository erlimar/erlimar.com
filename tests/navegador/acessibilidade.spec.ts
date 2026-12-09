/**
 * axe-core em todas as páginas geradas, nos dois temas, com as regras
 * WCAG 2.x A e AA (tarefa 6.2, design D11).
 */
import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { readdir } from "node:fs/promises";
import { join, relative } from "node:path";

const DIST = join(process.cwd(), "tests/.site-teste/dist");

async function rotas(): Promise<string[]> {
  const saida: string[] = [];
  for (const item of await readdir(DIST, { recursive: true, withFileTypes: true })) {
    if (!item.isFile() || !item.name.endsWith(".html")) continue;
    const rel = "/" + relative(DIST, join(item.parentPath, item.name)).replaceAll("\\", "/");
    if (rel.startsWith("/marca/arquivos/")) continue; // downloads, não páginas do site
    saida.push(rel === "/404.html" ? "/pagina-que-nao-existe/" : rel.replace(/index\.html$/, ""));
  }
  return saida.sort();
}

for (const tema of ["claro", "escuro"] as const) {
  test(`nenhuma violação WCAG A ou AA em nenhuma página, tema ${tema}`, async ({ page }) => {
    test.setTimeout(180_000);
    await page.addInitScript((t) => localStorage.setItem("tema", t), tema);
    const lista = await rotas();
    expect(lista.length).toBeGreaterThan(15);
    const violacoes: string[] = [];
    for (const rota of lista) {
      await page.goto(rota);
      await expect(page.locator("html")).toHaveAttribute("data-tema", tema);
      const r = await new AxeBuilder({ page }).withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"]).analyze();
      expect(r.passes.map((p) => p.id), `o axe não analisou ${rota}`).toContain("color-contrast");
      for (const v of r.violations) {
        violacoes.push(`${rota} [${v.id}] ${v.help}: ${v.nodes.map((n) => n.target.join(" ")).slice(0, 3).join(" | ")}`);
      }
    }
    expect(violacoes, violacoes.join("\n")).toEqual([]);
  });
}
