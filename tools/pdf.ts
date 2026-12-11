/**
 * PDF de um artigo (spec site/previa-de-rascunhos, design D4 de
 * processo-de-artigos): gera o build de rascunhos, serve-o numa porta livre
 * e imprime /artigos/<slug>/ no Chromium do Playwright, no tema claro, em A4
 * com fundos (tamanho e margens vêm do @page da folha de impressão). Funciona para artigos publicados e em rascunho. O arquivo fica
 * em .rascunhos/pdf/, fora do controle de versão.
 *
 *   node tools/pdf.ts <slug> [--sem-build]
 */
import { existsSync } from "node:fs";
import { mkdir, readdir } from "node:fs/promises";
import type { AddressInfo } from "node:net";
import { join } from "node:path";
import { RAIZ } from "./marca.ts";
import { SITE } from "../src/config/site.ts";
import { PASTA_RASCUNHOS, SITE_RASCUNHOS, construir } from "./rascunhos.ts";
import { servir as servirPasta } from "../tests/apoio/servidor.ts";

export const PASTA_PDF = join(PASTA_RASCUNHOS, "pdf");

const doisDigitos = (n: number) => String(n).padStart(2, "0");

/** Nome do PDF: <slug>-<AAAA-MM-DD-HHMM>.pdf, na hora local. */
export function nomeDoPdf(slug: string, quando: Date): string {
  const data = `${quando.getFullYear()}-${doisDigitos(quando.getMonth() + 1)}-${doisDigitos(quando.getDate())}`;
  return `${slug}-${data}-${doisDigitos(quando.getHours())}${doisDigitos(quando.getMinutes())}.pdf`;
}

/**
 * Caminho livre para o PDF em `pasta`: se já houver um arquivo com o mesmo
 * nome (duas gerações no mesmo minuto), acrescenta -2, -3...
 */
export function caminhoLivre(pasta: string, nome: string, existe: (caminho: string) => boolean = existsSync): string {
  let caminho = join(pasta, nome);
  for (let i = 2; existe(caminho); i++) caminho = join(pasta, nome.replace(/\.pdf$/, `-${i}.pdf`));
  return caminho;
}

/** Slugs dos artigos em src/content/artigos/ (publicados e rascunhos). */
export async function slugsDosArtigos(raiz = RAIZ): Promise<string[]> {
  const pasta = join(raiz, "src/content/artigos");
  const itens = await readdir(pasta, { withFileTypes: true }).catch(() => []);
  return itens.filter((i) => i.isDirectory() && existsSync(join(pasta, i.name, "index.md"))).map((i) => i.name).sort();
}

/** Erro com a lista de slugs quando o slug não corresponde a um artigo. */
export function conferirSlug(slug: string | undefined, slugs: string[]): string {
  if (slug && slugs.includes(slug)) return slug;
  const lista = slugs.length ? slugs.map((s) => `  ${s}`).join("\n") : "  (nenhum artigo)";
  const motivo = slug ? `O artigo "${slug}" não existe.` : "Informe o slug do artigo.";
  throw new Error(`${motivo} Uso: npm run pdf -- <slug> [--sem-build]\nArtigos existentes:\n${lista}`);
}

/** Gera o PDF do artigo e devolve o caminho do arquivo. */
export async function gerarPdf(slug: string, opcoes: { semBuild?: boolean } = {}): Promise<string> {
  conferirSlug(slug, await slugsDosArtigos());
  if (!opcoes.semBuild) await construir();
  if (!existsSync(join(SITE_RASCUNHOS, "artigos", slug, "index.html"))) {
    throw new Error(`O build de rascunhos não tem /artigos/${slug}/. Rode sem --sem-build para gerá-lo de novo.`);
  }
  const servidor = servirPasta(SITE_RASCUNHOS, 0);
  await new Promise<void>((resolve) => (servidor.listening ? resolve() : servidor.once("listening", () => resolve())));
  const porta = (servidor.address() as AddressInfo).port;
  const { chromium } = await import("@playwright/test");
  const navegador = await chromium.launch();
  try {
    const pagina = await navegador.newPage({ colorScheme: "light" });
    await pagina.addInitScript(() => localStorage.setItem("tema", "claro"));
    await pagina.goto(`http://localhost:${porta}/artigos/${slug}/`, { waitUntil: "networkidle" });
    // Links internos apontariam para o servidor temporário: no PDF, levam ao site.
    await pagina.evaluate((site) => {
      for (const a of document.querySelectorAll<HTMLAnchorElement>("a[href]")) {
        if (a.origin === location.origin) a.href = site + a.pathname + a.search + a.hash;
      }
    }, SITE.url);
    // Imagens com loading="lazy" abaixo da dobra não carregariam no PDF.
    await pagina.evaluate(async () => {
      const imagens = [...document.images];
      for (const img of imagens) img.loading = "eager";
      const carregada = (img: HTMLImageElement) =>
        new Promise((r) => {
          img.addEventListener("load", r, { once: true });
          img.addEventListener("error", r, { once: true });
        });
      await Promise.all(imagens.filter((img) => !img.complete).map(carregada));
      await document.fonts.ready;
    });
    await mkdir(PASTA_PDF, { recursive: true });
    const destino = caminhoLivre(PASTA_PDF, nomeDoPdf(slug, new Date()));
    await pagina.pdf({ path: destino, printBackground: true, preferCSSPageSize: true });
    return destino;
  } finally {
    await navegador.close();
    servidor.close();
  }
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const slug = args.find((a) => !a.startsWith("--"));
  try {
    const destino = await gerarPdf(conferirSlug(slug, await slugsDosArtigos()), { semBuild: args.includes("--sem-build") });
    console.log(`\nPDF gerado: ${destino}`);
  } catch (e) {
    console.error((e as Error).message);
    process.exit(1);
  }
}
