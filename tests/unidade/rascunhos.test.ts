/**
 * Build de rascunhos (spec site/previa-de-rascunhos, design D3 de
 * processo-de-artigos): o rascunho de fixture tem página no build de
 * rascunhos e nada dele aparece no build de publicação, gerado em seguida
 * na mesma cópia.
 */
import assert from "node:assert/strict";
import { execFile } from "node:child_process";
import { readFile, readdir, stat } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { before, test } from "node:test";
import { RAIZ } from "../../tools/marca.ts";
import { construir } from "../apoio/site-de-teste.ts";

const exec = promisify(execFile);
const PASTA = join(RAIZ, "tests/.site-rascunhos");
let rascunhos = "";
let dist = "";

async function arquivos(pasta: string): Promise<string[]> {
  return (await readdir(pasta, { recursive: true, withFileTypes: true }))
    .filter((i) => i.isFile())
    .map((i) => join(i.parentPath, i.name));
}

before(async () => {
  rascunhos = await construir({ SITE_RASCUNHOS: "1", SITE_PREVIA: "1" }, PASTA);
  await exec("npx", ["astro", "build"], {
    cwd: PASTA,
    env: { ...process.env, SITE_BASE: "", SITE_PREVIA: "", SITE_RASCUNHOS: "" },
    maxBuffer: 64 * 1024 * 1024,
  });
  dist = join(PASTA, "dist");
});

test("o build de rascunhos gera em .rascunhos/site/, com a página e o link do rascunho", async () => {
  assert.equal(rascunhos, join(PASTA, ".rascunhos/site"));
  const pagina = await readFile(join(rascunhos, "artigos/teste-rascunho/index.html"), "utf8");
  assert.match(pagina, /Rascunho secreto de teste/);
  assert.match(await readFile(join(rascunhos, "artigos/index.html"), "utf8"), /\/artigos\/teste-rascunho\//);
});

test("o build de publicação não tem página, link, feed nem sitemap do rascunho", async () => {
  await assert.rejects(stat(join(dist, "artigos/teste-rascunho")));
  const vazados: string[] = [];
  for (const arquivo of await arquivos(dist)) {
    if (!/\.(html|xml|txt|json)$/.test(arquivo)) continue;
    if (/teste-rascunho|Rascunho secreto/.test(await readFile(arquivo, "utf8"))) vazados.push(arquivo);
  }
  assert.deepEqual(vazados, []);
});

test("as duas saídas são pastas distintas", async () => {
  assert.ok((await arquivos(dist)).every((f) => !f.startsWith(rascunhos)));
  assert.ok((await stat(join(dist, "index.html"))).isFile());
});

test("todas as páginas do build de rascunhos têm noindex e o robots.txt bloqueia tudo", async () => {
  const sem: string[] = [];
  for (const arquivo of await arquivos(rascunhos)) {
    if (arquivo.endsWith(".html") && !(await readFile(arquivo, "utf8")).includes('<meta name="robots" content="noindex">')) sem.push(arquivo);
  }
  assert.deepEqual(sem, []);
  assert.equal(await readFile(join(rascunhos, "robots.txt"), "utf8"), "User-agent: *\nDisallow: /\n");
});
