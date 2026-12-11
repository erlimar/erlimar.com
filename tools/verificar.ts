/**
 * Verificações sobre o site gerado em dist/ (design D11 de fundar-site).
 *
 *   node tools/verificar.ts [pasta]            roda todas
 *   node tools/verificar.ts [pasta] --so a,b   roda só as verificações a e b
 *
 * Cada verificação devolve uma lista de problemas. Problemas de verificações
 * em modo "aviso" são mostrados, mas não fazem o comando falhar.
 */
import { existsSync } from "node:fs";
import { readFile, readdir, stat } from "node:fs/promises";
import { parse as lerYaml } from "yaml";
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

/** Prefixo do site na prévia (design D10). */
export const BASE = (process.env.SITE_BASE ?? "").replace(/\/+$/, "");

function atributos(html: string, nome: string): string[] {
  return [...html.matchAll(new RegExp(`\\s${nome}="([^"]*)"`, "gi"))].map((m) => decodificar(m[1]!));
}

function urlsDeRecursos(html: string): string[] {
  const urls: string[] = [];
  for (const m of html.matchAll(/<(script|img|source|iframe|video|audio|embed|track)\b[^>]*>/gi)) {
    const tag = m[0];
    urls.push(...atributos(tag, "src"));
    for (const s of atributos(tag, "srcset")) urls.push(...s.split(",").map((x) => x.trim().split(/\s+/)[0]!).filter(Boolean));
  }
  for (const m of html.matchAll(/<link\b[^>]*>/gi)) {
    const rel = atributos(m[0], "rel")[0] ?? "";
    if (/\b(stylesheet|icon|apple-touch-icon|manifest|preload|modulepreload|prefetch)\b/i.test(rel)) urls.push(...atributos(m[0], "href"));
  }
  for (const m of html.matchAll(/url\(\s*["']?([^"')]+)["']?\s*\)/gi)) urls.push(m[1]!);
  return urls;
}

/** Links e recursos internos existem, e as âncoras apontam para ids da página de destino. */
export const verificacaoDeLinks = (BASE: string): Verificacao => ({
  nome: "links",
  descricao: "nenhum link, recurso ou âncora interna quebrados",
  async rodar(paginas, pasta) {
    const ids = new Map(paginas.map((p) => [p.caminho, new Set(atributos(p.html, "id"))]));
    const existe = new Map<string, boolean>();
    const problemas: string[] = [];
    const checar = async (caminho: string) => {
      if (!existe.has(caminho)) {
        const alvo = join(pasta, decodeURIComponent(caminho));
        const info = await stat(alvo).catch(() => undefined);
        const ok = !!info && (info.isFile() || (await stat(join(alvo, "index.html")).then(() => true, () => false)));
        existe.set(caminho, ok);
      }
      return existe.get(caminho)!;
    };
    for (const p of paginas) {
      const urls = [...atributos(p.html, "href"), ...urlsDeRecursos(p.html)];
      for (const url of new Set(urls)) {
        if (/^[a-z][a-z0-9+.-]*:|^\/\//i.test(url) || url === "") continue;
        const [semHash, ancora] = url.split("#") as [string, string | undefined];
        const semBusca = semHash.split("?")[0]!;
        if (semBusca === "") {
          if (ancora && !ids.get(p.caminho)!.has(decodeURIComponent(ancora))) problemas.push(`${p.arquivo}: âncora inexistente: ${url}`);
          continue;
        }
        let alvo: string;
        if (semBusca.startsWith("/")) {
          if (BASE && !semBusca.startsWith(`${BASE}/`)) {
            problemas.push(`${p.arquivo}: link sem o prefixo ${BASE}: ${url}`);
            continue;
          }
          alvo = semBusca.slice(BASE.length);
        } else alvo = new URL(semBusca, `http://x${p.caminho}`).pathname;
        if (!(await checar(alvo))) {
          problemas.push(`${p.arquivo}: link quebrado: ${url}`);
          continue;
        }
        if (ancora) {
          const destino = ids.get(alvo.endsWith("/") || alvo.includes(".") ? alvo : `${alvo}/`);
          if (destino && !destino.has(decodeURIComponent(ancora))) problemas.push(`${p.arquivo}: âncora inexistente: ${url}`);
        }
      }
    }
    return problemas;
  },
});

export const links = verificacaoDeLinks(BASE);

const EMAIL = /[\w.+-]+@[\w-]+(\.[\w-]+)*\.[a-z]{2,}/i;
const TELEFONE = /(\+\d{2}\s?)?\(\d{2}\)\s?\d{4,5}[-\s]?\d{4}|\+\d{2}\s?\d{2}\s?\d{4,5}[-\s]?\d{4}/; // exige DDD entre parênteses ou +55: "2019-2022" é período, não telefone

/** O autor não publica e-mail nem telefone (spec site/paginas). */
export const contato: Verificacao = {
  nome: "contato",
  descricao: "nenhum e-mail, telefone, mailto: ou tel:",
  rodar(paginas) {
    const problemas: string[] = [];
    for (const p of paginas) {
      const hrefs = atributos(p.html, "href");
      for (const h of hrefs) if (/^(mailto|tel):/i.test(h)) problemas.push(`${p.arquivo}: link ${h}`);
      const texto = [textoVisivel(p.html), ...hrefs.filter((h) => !/^https?:/i.test(h)), ...atributos(p.html, "content")].join(" ");
      const email = texto.match(EMAIL);
      if (email) problemas.push(`${p.arquivo}: endereço de e-mail: ${email[0]}`);
      const tel = textoVisivel(p.html).match(TELEFONE);
      if (tel) problemas.push(`${p.arquivo}: número de telefone: ${tel[0]}`);
    }
    return problemas;
  },
};

/** Textos provisórios: bloqueiam a publicação (spec site/conteudo-de-estreia). */
/** "TODO" só em maiúsculas: "todo" é palavra do português. */
const PROVISORIO = [/\bTODO\b/, /\b(lorem|em breve)\b/i];

export const provisorio: Verificacao = {
  nome: "provisorio",
  descricao: 'nenhum texto provisório ("TODO", "lorem", "em breve")',
  rodar(paginas) {
    const problemas: string[] = [];
    for (const p of paginas) {
      const texto = [textoVisivel(p.html), ...atributos(p.html, "content")].join(" ");
      const m = PROVISORIO.map((r) => texto.match(r)).find(Boolean);
      if (m) problemas.push(`${p.arquivo}: texto provisório: "${m[0]}"`);
    }
    return problemas;
  },
};

/** Nenhum recurso carregado de outro domínio (spec site/fundacao e site/videos). */
export const externos: Verificacao = {
  nome: "externos",
  descricao: "nenhum script, estilo, imagem, fonte ou quadro carregado de fora",
  rodar(paginas) {
    const problemas: string[] = [];
    for (const p of paginas) {
      for (const url of urlsDeRecursos(p.html)) {
        if (/^(https?:)?\/\//i.test(url)) problemas.push(`${p.arquivo}: recurso externo: ${url}`);
      }
    }
    return problemas;
  },
};

function titulo(html: string): string {
  return decodificar(html.match(/<title>([^<]*)<\/title>/i)?.[1] ?? "").trim();
}
function descricao(html: string): string {
  return decodificar(html.match(/<meta name="description" content="([^"]*)"/i)?.[1] ?? "").trim();
}

/** Cada página tem título e descrição próprios (spec site/seo-e-compartilhamento). */
export const titulos: Verificacao = {
  nome: "titulos",
  descricao: "títulos e descrições presentes e únicos",
  rodar(paginas) {
    const problemas: string[] = [];
    for (const [nome, ler] of [["título", titulo], ["descrição", descricao]] as const) {
      const vistos = new Map<string, string>();
      for (const p of paginas) {
        const valor = ler(p.html);
        if (!valor) problemas.push(`${p.arquivo}: sem ${nome}`);
        else if (vistos.has(valor)) problemas.push(`${p.arquivo}: ${nome} repetido de ${vistos.get(valor)}: "${valor}"`);
        else vistos.set(valor, p.arquivo);
      }
    }
    return problemas;
  },
};

/** As páginas que o site pode ter (spec site/paginas). Qualquer outra é erro. */
export const MAPA: RegExp[] = [
  /^\/$/,
  /^\/404$/,
  /^\/(sobre|hibex|agora|licencas|links|marca|projetos|videos|artigos)\/$/,
  /^\/artigos\/[a-z0-9-]+\/$/,
  /^\/temas\/[a-z0-9-]+\/$/,
  /^\/series\/[a-z0-9-]+\/$/,
  /^\/projetos\/[a-z0-9-]+\/$/,
];

export const mapa: Verificacao = {
  nome: "mapa",
  descricao: "nenhuma página fora do mapa do site",
  rodar(paginas) {
    return paginas.filter((p) => !MAPA.some((r) => r.test(p.caminho))).map((p) => `${p.arquivo}: página fora do mapa (${p.caminho})`);
  },
};

/** Lê o campo `rascunho` da ficha de um artigo. */
function ehRascunho(markdown: string): boolean {
  const ficha = /^---\r?\n([\s\S]*?)\r?\n---/.exec(markdown)?.[1];
  return ficha ? (lerYaml(ficha) as { rascunho?: unknown } | null)?.rascunho === true : false;
}

/**
 * Todo artigo publicado tem spec (spec conteudo/processo-editorial, design D5
 * de processo-de-artigos). Confere a fonte, e não o HTML: para cada
 * src/content/artigos/<slug>/index.md sem `rascunho: true`, exige
 * openspec/specs/conteudo/artigos/<slug>/spec.md ou a mesma spec numa change
 * ativa (fora de archive/), que é o caso no momento da publicação.
 */
export const verificacaoDeSpecs = (raiz: string): Verificacao => ({
  nome: "specs",
  descricao: "todo artigo publicado tem spec em openspec/",
  async rodar() {
    const pastaArtigos = join(raiz, "src/content/artigos");
    const pastaChanges = join(raiz, "openspec/changes");
    const changes = (await readdir(pastaChanges, { withFileTypes: true }).catch(() => []))
      .filter((i) => i.isDirectory() && i.name !== "archive")
      .map((i) => join(pastaChanges, i.name));
    const problemas: string[] = [];
    for (const item of await readdir(pastaArtigos, { withFileTypes: true }).catch(() => [])) {
      const ficha = join(pastaArtigos, item.name, "index.md");
      if (!item.isDirectory() || !existsSync(ficha) || ehRascunho(await readFile(ficha, "utf8"))) continue;
      const rel = join("specs/conteudo/artigos", item.name, "spec.md");
      if ([join(raiz, "openspec"), ...changes].some((base) => existsSync(join(base, rel)))) continue;
      problemas.push(
        `src/content/artigos/${item.name}/index.md: artigo publicado sem spec. Crie openspec/specs/conteudo/artigos/${item.name}/spec.md ` +
          `numa change com o schema artigo (docs/artigos.md) ou volte a marcá-lo com rascunho: true.`,
      );
    }
    return problemas.sort();
  },
});

export const specs = verificacaoDeSpecs(RAIZ);

export const VERIFICACOES: Verificacao[] = [caracteres, links, contato, provisorio, externos, titulos, mapa, specs];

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
  const pasta = resolve(args.find((a, j) => !a.startsWith("--") && !(i >= 0 && j === i + 1)) ?? join(RAIZ, "dist"));
  const { erros, avisos } = await verificar(pasta, so);
  console.log(`\n${erros} problema(s), ${avisos} aviso(s)`);
  if (erros) process.exit(1);
}
