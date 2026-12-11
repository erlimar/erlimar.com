/**
 * Constrói o "site de teste": uma cópia do projeto com o conteúdo real mais
 * o conteúdo de tests/fixtures, gerada em tests/.site-teste/, e a serve como
 * o GitHub Pages faria. Usado pelos testes de navegador.
 *
 *   node tests/apoio/site-de-teste.ts <porta> [--base /prefixo] [--rascunhos]
 */
import { execFile } from "node:child_process";
import { cp, mkdir, rm, symlink } from "node:fs/promises";
import { join } from "node:path";
import { promisify } from "node:util";
import { RAIZ } from "../../tools/marca.ts";
import { servir } from "./servidor.ts";
import { gerar as gerarPrevias } from "../../tools/previas.ts";
import { atualizar as atualizarVideos } from "../../tools/videos.ts";
import { youtubeFalso } from "./youtube-falso.ts";

const exec = promisify(execFile);
export const PASTA_PADRAO = join(RAIZ, "tests/.site-teste");
/** Build de rascunhos dos testes de navegador (faixa "RASCUNHO"). */
export const PASTA_RASCUNHOS = join(RAIZ, "tests/.site-teste-rascunhos");

export async function construir(env: Record<string, string> = {}, PASTA = PASTA_PADRAO) {
  await rm(PASTA, { recursive: true, force: true });
  await mkdir(PASTA, { recursive: true });
  for (const f of ["astro.config.mjs", "tsconfig.json", "package.json"]) await cp(join(RAIZ, f), join(PASTA, f));
  // Os artigos e as séries reais ficam de fora: os testes contam com só os
  // de tests/fixtures (ordem, anterior/seguinte, temas, partes das séries).
  const reais = ["src/content/artigos", "src/content/series"].map((p) => join(RAIZ, p));
  await cp(join(RAIZ, "src"), join(PASTA, "src"), {
    recursive: true,
    filter: (origem) => !reais.some((r) => origem.startsWith(r)),
  });
  await cp(join(RAIZ, "public"), join(PASTA, "public"), { recursive: true });
  await cp(join(RAIZ, "tests/fixtures/content"), join(PASTA, "src/content"), { recursive: true });
  await symlink(join(RAIZ, "node_modules"), join(PASTA, "node_modules"));
  await symlink(join(RAIZ, "brand"), join(PASTA, "brand"));
  await gerarPrevias(PASTA, { rascunhos: env.SITE_RASCUNHOS === "1" });
  await atualizarVideos(PASTA, { cache: join(PASTA, ".cache-videos"), buscar: youtubeFalso() });
  await exec("npx", ["astro", "build"], { cwd: PASTA, env: { ...process.env, SITE_BASE: "", SITE_PREVIA: "", SITE_RASCUNHOS: "", ...env }, maxBuffer: 64 * 1024 * 1024 });
  return join(PASTA, env.SITE_RASCUNHOS === "1" ? ".rascunhos/site" : "dist");
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const porta = Number(process.argv[2] ?? 4322);
  const i = process.argv.indexOf("--base");
  const base = i > 0 ? process.argv[i + 1]! : "";
  await exec("node", [join(RAIZ, "tools/marca.ts")]);
  const rascunhos = process.argv.includes("--rascunhos");
  const dist = rascunhos
    ? await construir({ SITE_RASCUNHOS: "1", SITE_PREVIA: "1" }, PASTA_RASCUNHOS)
    : await construir(base ? { SITE_BASE: base } : {});
  servir(dist, porta, base);
  console.log(`site de teste${rascunhos ? " (rascunhos)" : ""} em http://localhost:${porta}${base}/`);
}
