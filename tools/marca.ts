/**
 * Lê a marca em brand/ e gera, em pastas ignoradas pelo git, o que o site
 * consome no build (design D3 de fundar-site). Nunca escreve em brand/.
 *
 *   node tools/marca.ts            gera tudo
 *   node tools/marca.ts tokens     só o CSS dos tokens (e assim por diante)
 */
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import subsetFont from "subset-font";

export const RAIZ = resolve(dirname(fileURLToPath(import.meta.url)), "..");

type Cores = Record<string, string>;
type Familia = { familia: string; arquivo: string; italico?: string; fallback: string };
export type Tokens = {
  cores: { claro: Cores; escuro: Cores };
  tipografia: { titulos: Familia; texto: Familia; codigo: Familia };
};

/** Intervalos Unicode mantidos no recorte das fontes. */
export const INTERVALOS: readonly [number, number][] = [
  [0x0020, 0x007e], // latim básico
  [0x00a0, 0x00ff], // latim-1 (acentos do pt-BR, ·, «, »)
  [0x0100, 0x017f], // latim estendido A
  [0x2010, 0x2027], // traços, aspas curvas, reticências, marcadores
  [0x2030, 0x203a], // por mil, aspas simples angulares
  [0x039b, 0x039b], // Λ, citado no conceito da marca (só Geist e Geist Mono o têm)
  [0x20ac, 0x20ac], // euro
  [0x2122, 0x2122], // marca registrada
  [0x2190, 0x2193], // setas
  [0x2212, 0x2212], // sinal de menos
];

export function noRecorte(codigo: number): boolean {
  return INTERVALOS.some(([a, b]) => codigo >= a && codigo <= b);
}

const PAPEIS = { titulos: "titulos", texto: "texto", codigo: "codigo" } as const;

function variaveis(cores: Cores): string {
  return Object.entries(cores)
    .map(([nome, valor]) => `  --cor-${nome}: ${valor};`)
    .join("\n");
}

function nomeWoff2(arquivoTtf: string): string {
  const base = arquivoTtf.split("/").pop()!.replace(/\.ttf$/, "");
  return base.replace(/\[.*\]/, "").toLowerCase() + ".woff2";
}

function fontFace(familia: string, arquivo: string, estilo: "normal" | "italic"): string {
  return [
    "@font-face {",
    `  font-family: "${familia}";`,
    `  src: url("./fontes/${nomeWoff2(arquivo)}") format("woff2");`,
    `  font-style: ${estilo};`,
    "  font-weight: 100 900;",
    "  font-display: swap;",
    "}",
  ].join("\n");
}

/** Gera o CSS das variáveis de cor, das famílias e das @font-face. */
export function gerarTokensCss(tokens: Tokens): string {
  const { claro, escuro } = tokens.cores;
  const tipo = tokens.tipografia;
  const faces: string[] = [];
  const familias: string[] = [];
  for (const [papel, f] of Object.entries(tipo) as [keyof typeof PAPEIS, Familia][]) {
    faces.push(fontFace(f.familia, f.arquivo, "normal"));
    if (f.italico) faces.push(fontFace(f.familia, f.italico, "italic"));
    familias.push(`  --fonte-${PAPEIS[papel]}: "${f.familia}", ${f.fallback};`);
  }
  return [
    "/* Gerado por tools/marca.ts a partir de brand/tokens/tokens.json. Não edite. */",
    "",
    ...faces,
    "",
    ":root {",
    ...familias,
    "}",
    "",
    ':root, :root[data-tema="claro"] {',
    "  color-scheme: light;",
    variaveis(claro),
    "}",
    "",
    "@media (prefers-color-scheme: dark) {",
    "  :root:not([data-tema]) {",
    "    color-scheme: dark;",
    variaveis(escuro).replace(/^/gm, "  "),
    "  }",
    "}",
    "",
    ':root[data-tema="escuro"] {',
    "  color-scheme: dark;",
    variaveis(escuro),
    "}",
    "",
  ].join("\n");
}

export async function lerTokens(raiz = RAIZ): Promise<Tokens> {
  return JSON.parse(await readFile(join(raiz, "brand/tokens/tokens.json"), "utf8"));
}

export async function tokens(raiz = RAIZ): Promise<string> {
  const css = gerarTokensCss(await lerTokens(raiz));
  const destino = join(raiz, "src/styles/tokens.css");
  await mkdir(dirname(destino), { recursive: true });
  await writeFile(destino, css);
  return destino;
}

function textoDoRecorte(): string {
  let s = "";
  for (const [a, b] of INTERVALOS) for (let c = a; c <= b; c++) s += String.fromCodePoint(c);
  return s;
}

export async function fontes(raiz = RAIZ): Promise<string[]> {
  const t = await lerTokens(raiz);
  const destino = join(raiz, "src/styles/fontes");
  await mkdir(destino, { recursive: true });
  const texto = textoDoRecorte();
  const arquivos = Object.values(t.tipografia).flatMap((f) => (f.italico ? [f.arquivo, f.italico] : [f.arquivo]));
  const feitos: string[] = [];
  for (const arquivo of arquivos) {
    const ttf = await readFile(join(raiz, "brand", arquivo));
    const woff2 = await subsetFont(ttf, texto, { targetFormat: "woff2" });
    const saida = join(destino, nomeWoff2(arquivo));
    await writeFile(saida, woff2);
    feitos.push(saida);
  }
  return feitos;
}

/** Copia ícones para a raiz do site e os arquivos de download para /marca/arquivos/. */
export async function copias(raiz = RAIZ): Promise<void> {
  const publico = join(raiz, "public");
  await mkdir(publico, { recursive: true });
  const icones = join(raiz, "brand/dist/icons");
  for (const nome of await readdir(icones)) await cp(join(icones, nome), join(publico, nome));
  const arquivos = join(publico, "marca/arquivos");
  await rm(arquivos, { recursive: true, force: true });
  for (const pasta of ["dist/logo", "dist/print", "dist/social", "dist/icons", "tokens", "guia/img"]) {
    // og-modelo.html é entrada de tools/previas, não um download.
    await cp(join(raiz, "brand", pasta), join(arquivos, pasta.replace(/^dist\//, "")), {
      recursive: true,
      filter: (origem) => !origem.endsWith(".html"),
    });
  }
}

const ETAPAS = { tokens, fontes, copias } as const;

if (import.meta.url === `file://${process.argv[1]}`) {
  const pedidas = process.argv.slice(2) as (keyof typeof ETAPAS)[];
  const etapas = pedidas.length ? pedidas : (Object.keys(ETAPAS) as (keyof typeof ETAPAS)[]);
  for (const e of etapas) {
    if (!(e in ETAPAS)) throw new Error(`Etapa desconhecida: ${e}`);
    await ETAPAS[e]();
    console.log(`marca: ${e} ok`);
  }
}
