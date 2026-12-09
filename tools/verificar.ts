/**
 * Verificações sobre o site gerado em dist/ (design D11 de fundar-site).
 *
 *   node tools/verificar.ts [pasta]            roda todas
 *   node tools/verificar.ts [pasta] --so a,b   roda só as verificações a e b
 *
 * Cada verificação devolve uma lista de problemas. Problemas de verificações
 * em modo "aviso" são mostrados, mas não fazem o comando falhar.
 */
import { readFile, readdir } from "node:fs/promises";
import { join, relative, resolve } from "node:path";
import { RAIZ, noRecorte } from "./marca.ts";

export type Pagina = { arquivo: string; caminho: string; html: string };
export type Verificacao = {
  nome: string;
  descricao: string;
  aviso?: boolean;
  rodar: (paginas: Pagina[], pasta: string) => Promise<string[]> | string[];
};

export async function listarArquivos(pasta: string, ext: string): Promise<string[]> {
  const saida: string[] = [];
  for (const item of await readdir(pasta, { withFileTypes: true, recursive: true })) {
    if (item.isFile() && item.name.endsWith(ext)) saida.push(join(item.parentPath, item.name));
  }
  return saida.sort();
}

export async function lerPaginas(pasta: string): Promise<Pagina[]> {
  const paginas: Pagina[] = [];
  for (const arquivo of await listarArquivos(pasta, ".html")) {
    const rel = relative(pasta, arquivo).replaceAll("\\", "/");
    const caminho = "/" + rel.replace(/index\.html$/, "").replace(/\.html$/, "");
    paginas.push({ arquivo: rel, caminho, html: await readFile(arquivo, "utf8") });
  }
  return paginas;
}

const NOMEADAS: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'", nbsp: " " };

export function decodificar(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e: string) => {
    if (e[0] === "#") return String.fromCodePoint(e[1] === "x" || e[1] === "X" ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10));
    return NOMEADAS[e.toLowerCase()] ?? m;
  });
}

/** Texto visível de uma página: sem scripts, estilos, SVG nem marcação. */
export function textoVisivel(html: string): string {
  const corpo = html
    .replace(/<script\b[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[\s\S]*?<\/style>/gi, " ")
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, " ")
    .replace(/<!--[\s\S]*?-->/g, " ");
  const atributos = [...corpo.matchAll(/\s(?:alt|title|aria-label|placeholder)="([^"]*)"/gi)].map((m) => m[1]);
  const texto = corpo.replace(/<[^>]+>/g, " ");
  return decodificar([texto, ...atributos].join(" "));
}

export const caracteres: Verificacao = {
  nome: "caracteres",
  descricao: "todo caractere visível está dentro do recorte das fontes",
  rodar(paginas) {
    const problemas: string[] = [];
    for (const p of paginas) {
      const fora = new Set<string>();
      for (const ch of textoVisivel(p.html)) {
        const c = ch.codePointAt(0)!;
        if (c < 0x20 || noRecorte(c)) continue;
        fora.add(`${ch} (U+${c.toString(16).toUpperCase().padStart(4, "0")})`);
      }
      if (fora.size) problemas.push(`${p.arquivo}: fora do recorte das fontes: ${[...fora].join(", ")}`);
    }
    return problemas;
  },
};

export const VERIFICACOES: Verificacao[] = [caracteres];

export async function verificar(pasta: string, so?: string[]): Promise<{ erros: number; avisos: number }> {
  const paginas = await lerPaginas(pasta);
  let erros = 0;
  let avisos = 0;
  for (const v of VERIFICACOES) {
    if (so && !so.includes(v.nome)) continue;
    const problemas = await v.rodar(paginas, pasta);
    const marca = problemas.length === 0 ? "ok" : v.aviso ? "AVISO" : "FALHOU";
    console.log(`${marca.padEnd(6)} ${v.nome}: ${v.descricao}`);
    for (const pr of problemas) console.log(`       - ${pr}`);
    if (problemas.length) v.aviso ? (avisos += problemas.length) : (erros += problemas.length);
  }
  return { erros, avisos };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const args = process.argv.slice(2);
  const i = args.indexOf("--so");
  const so = i >= 0 ? args[i + 1]?.split(",") : undefined;
  const pasta = resolve(args.find((a, j) => !a.startsWith("--") && j !== i + 1) ?? join(RAIZ, "dist"));
  const { erros, avisos } = await verificar(pasta, so);
  console.log(`\n${erros} problema(s), ${avisos} aviso(s)`);
  if (erros) process.exit(1);
}
