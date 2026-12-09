/**
 * Gera as imagens de prévia (1200×630) a partir do modelo da marca
 * brand/dist/social/og-modelo.html (design D6 de fundar-site):
 *
 *   - artigos: título e tema do artigo, para o Open Graph;
 *   - projetos sem banner próprio: título e "Projeto", usada como banner,
 *     card e prévia.
 *
 * Cada imagem sai nos temas claro e escuro em src/assets/previas/<tipo>/
 * <slug>-<tema>.png (pasta ignorada pelo git). As capturas ficam em cache
 * por hash de (título, tema, modelo, cores e logo), em node_modules/.cache/
 * previas: um build sem mudanças não abre o navegador.
 *
 *   node tools/previas.ts [raiz] [--rascunhos]
 *
 * Sem --rascunhos (o build), artigos em rascunho não geram imagem.
 */
import { createHash } from "node:crypto";
import { copyFile, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { parse } from "yaml";
import { RAIZ, lerTokens, type Tokens } from "./marca.ts";
import { TEMAS } from "../src/config/site.ts";

export type Pedido = { tipo: "artigos" | "projetos"; slug: string; titulo: string; tema: string };
type TemaCor = "claro" | "escuro";
const LOGO: Record<TemaCor, string> = { claro: "principal", escuro: "fundo-escuro" };
const RODAPE = "erlimar.com · do código à produção";

export function escapar(texto: string): string {
  return texto.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

function fichaDe(md: string): Record<string, unknown> {
  const m = md.match(/^---\r?\n([\s\S]*?)\r?\n---/);
  return m ? (parse(m[1]!) as Record<string, unknown>) ?? {} : {};
}

/** O que precisa de prévia no conteúdo de `raiz`. */
export async function pedidos(raiz: string, rascunhos: boolean): Promise<Pedido[]> {
  const lista: Pedido[] = [];
  for (const tipo of ["artigos", "projetos"] as const) {
    const pasta = join(raiz, "src/content", tipo);
    const slugs = await readdir(pasta).catch(() => [] as string[]);
    for (const slug of slugs) {
      const md = await readFile(join(pasta, slug, "index.md"), "utf8").catch(() => undefined);
      if (md === undefined) continue;
      const f = fichaDe(md);
      if (typeof f.titulo !== "string") continue;
      if (tipo === "artigos") {
        if (f.rascunho === true && !rascunhos) continue;
        const nome = TEMAS.find((t) => t.slug === f.tema)?.nome;
        if (!nome) continue; // a validação do Astro aponta o erro
        lista.push({ tipo, slug, titulo: f.titulo, tema: nome });
      } else if (!f.banner) {
        lista.push({ tipo, slug, titulo: f.titulo, tema: "Projeto" });
      }
    }
  }
  return lista;
}

/** O HTML do modelo preenchido para um pedido num tema. */
export function preencher(modelo: string, logo: string, tokens: Tokens, pastaFontes: string, p: Pedido, cor: TemaCor): string {
  let html = modelo
    .replaceAll("{{FONTES}}", encodeURI(pastaFontes))
    .replace("{{LOGO}}", logo)
    .replace("{{TEMA}}", escapar(p.tema))
    .replace("{{TITULO}}", escapar(p.titulo))
    .replace("{{RODAPE}}", escapar(RODAPE));
  if (cor === "escuro") {
    const c = tokens.cores.escuro;
    const css = `:root{--fundo:${c.fundo};--superficie:${c.superficie};--borda:${c.borda};--texto:${c.texto};--texto-secundario:${c["texto-secundario"]};--destaque:${c.destaque}}`;
    html = html.replace("</head>", `<style>${css}</style></head>`);
  }
  return html;
}

export async function gerar(raiz = RAIZ, opcoes: { rascunhos?: boolean; cache?: string } = {}): Promise<{ capturadas: number; total: number }> {
  const brand = join(RAIZ, "brand");
  const modelo = await readFile(join(brand, "dist/social/og-modelo.html"), "utf8");
  const tokens = await lerTokens();
  const logos = {
    claro: await readFile(join(brand, `dist/logo/erlimar-completa-${LOGO.claro}.svg`), "utf8"),
    escuro: await readFile(join(brand, `dist/logo/erlimar-completa-${LOGO.escuro}.svg`), "utf8"),
  };
  const cache = opcoes.cache ?? join(RAIZ, "node_modules/.cache/previas");
  const saida = join(raiz, "src/assets/previas");
  await rm(saida, { recursive: true, force: true });
  await mkdir(cache, { recursive: true });

  const lista = await pedidos(raiz, opcoes.rascunhos ?? false);
  const faltando: { html: string; arquivo: string; destino: string }[] = [];
  const destinos: { arquivo: string; destino: string }[] = [];
  for (const p of lista) {
    await mkdir(join(saida, p.tipo), { recursive: true });
    for (const cor of ["claro", "escuro"] as const) {
      const html = preencher(modelo, logos[cor], tokens, join(brand, "fonts"), p, cor);
      const hash = createHash("sha256").update(html).digest("hex").slice(0, 20);
      const arquivo = join(cache, `${hash}.png`);
      const destino = join(saida, p.tipo, `${p.slug}-${cor}.png`);
      destinos.push({ arquivo, destino });
      const existe = await readFile(arquivo).then(() => true, () => false);
      if (!existe) faltando.push({ html, arquivo, destino });
    }
  }

  if (faltando.length) {
    const { chromium } = await import("@playwright/test");
    const navegador = await chromium.launch();
    try {
      const pagina = await navegador.newPage({ viewport: { width: 1200, height: 630 } });
      for (const f of faltando) {
        const temp = f.arquivo.replace(/\.png$/, ".html");
        await writeFile(temp, f.html);
        await pagina.goto(`file://${temp}`);
        await pagina.evaluate(async () => {
          await document.fonts.ready;
          (window as unknown as { ajustar: () => void }).ajustar();
        });
        await pagina.screenshot({ path: f.arquivo, clip: { x: 0, y: 0, width: 1200, height: 630 } });
        await rm(temp);
      }
    } finally {
      await navegador.close();
    }
  }
  for (const d of destinos) await copyFile(d.arquivo, d.destino);
  return { capturadas: faltando.length, total: destinos.length };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const raiz = resolve(args.find((a) => !a.startsWith("--")) ?? RAIZ);
  const r = await gerar(raiz, { rascunhos: args.includes("--rascunhos") });
  console.log(`previas: ${r.total} imagens, ${r.capturadas} capturadas agora`);
}
