/**
 * Modo de prévia (design D10): o site com prefixo /erlimar.com, como em
 * erlimar.github.io/erlimar.com/, não pode ter links quebrados nem ser indexado.
 */
import assert from "node:assert/strict";
import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { before, test } from "node:test";
import { RAIZ } from "../../tools/marca.ts";
import { construir } from "../apoio/site-de-teste.ts";

const BASE = "/erlimar.com";
let dist = "";
const paginas: { arquivo: string; html: string }[] = [];

before(async () => {
  dist = await construir({ SITE_BASE: BASE, SITE_PREVIA: "1" }, join(RAIZ, "tests/.site-previa"));
  for (const item of await readdir(dist, { recursive: true, withFileTypes: true })) {
    if (item.isFile() && item.name.endsWith(".html")) {
      const arquivo = join(item.parentPath, item.name);
      paginas.push({ arquivo, html: await readFile(arquivo, "utf8") });
    }
  }
});

async function existe(caminho: string): Promise<boolean> {
  const alvo = join(dist, decodeURIComponent(caminho.slice(BASE.length)));
  const info = await stat(alvo).catch(() => undefined);
  if (!info) return false;
  return info.isFile() || (await stat(join(alvo, "index.html")).then(() => true, () => false));
}

test("todas as páginas da prévia têm noindex", () => {
  assert.ok(paginas.length > 15);
  const sem = paginas.filter((p) => !p.html.includes('<meta name="robots" content="noindex">')).map((p) => p.arquivo);
  assert.deepEqual(sem, []);
});

test("o robots.txt da prévia bloqueia tudo", async () => {
  assert.equal(await readFile(join(dist, "robots.txt"), "utf8"), "User-agent: *\nDisallow: /\n");
});

test("com o prefixo ligado, nenhum link ou recurso interno ignora o prefixo nem está quebrado", async () => {
  const problemas: string[] = [];
  for (const { arquivo, html } of paginas) {
    const urls = [...html.matchAll(/\s(?:href|src)="([^"]+)"/g)].map((m) => m[1]!);
    for (const s of html.matchAll(/\ssrcset="([^"]+)"/g)) urls.push(...s[1]!.split(",").map((x) => x.trim().split(/\s+/)[0]!));
    for (const url of urls) {
      if (!url.startsWith("/") || url.startsWith("//")) continue;
      const caminho = url.split("#")[0]!.split("?")[0]!;
      if (!caminho.startsWith(`${BASE}/`)) problemas.push(`${arquivo}: sem prefixo ${url}`);
      else if (!(await existe(caminho))) problemas.push(`${arquivo}: quebrado ${url}`);
    }
  }
  assert.deepEqual(problemas, []);
});

test("a URL canônica continua em erlimar.com, sem o prefixo", async () => {
  const sobre = await readFile(join(dist, "sobre/index.html"), "utf8");
  assert.match(sobre, /<link rel="canonical" href="https:\/\/erlimar\.com\/sobre\/">/);
});
