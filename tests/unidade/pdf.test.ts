/** Comando de PDF do artigo (spec site/previa-de-rascunhos, design D4 de processo-de-artigos). */
import assert from "node:assert/strict";
import { mkdtemp, mkdir, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { caminhoLivre, conferirSlug, nomeDoPdf, slugsDosArtigos } from "../../tools/pdf.ts";

test("o nome do PDF tem o slug, a data e a hora local com minutos", () => {
  assert.equal(nomeDoPdf("meu-artigo", new Date(2026, 11, 5, 9, 7)), "meu-artigo-2026-12-05-0907.pdf");
  assert.equal(nomeDoPdf("meu-artigo", new Date(2026, 0, 31, 23, 59)), "meu-artigo-2026-01-31-2359.pdf");
});

test("duas gerações no mesmo minuto não se sobrescrevem", () => {
  const existentes = new Set(["/p/a-2026-12-05-0907.pdf", "/p/a-2026-12-05-0907-2.pdf"]);
  assert.equal(caminhoLivre("/p", "a-2026-12-05-0907.pdf", (c) => existentes.has(c)), "/p/a-2026-12-05-0907-3.pdf");
  assert.equal(caminhoLivre("/p", "b-2026-12-05-0907.pdf", (c) => existentes.has(c)), "/p/b-2026-12-05-0907.pdf");
});

test("slug inexistente termina com erro e lista os slugs existentes", () => {
  assert.equal(conferirSlug("um", ["dois", "um"]), "um");
  assert.throws(() => conferirSlug("tres", ["dois", "um"]), (e: Error) => /"tres" não existe/.test(e.message) && /\n  dois\n  um$/.test(e.message));
  assert.throws(() => conferirSlug(undefined, ["um"]), /Informe o slug/);
});

test("os slugs são as pastas de artigo com index.md, publicados e rascunhos", async () => {
  const raiz = await mkdtemp(join(tmpdir(), "erlimar-pdf-"));
  try {
    for (const s of ["b-publicado", "a-rascunho"]) {
      await mkdir(join(raiz, "src/content/artigos", s), { recursive: true });
      await writeFile(join(raiz, "src/content/artigos", s, "index.md"), "---\n---\n");
    }
    await mkdir(join(raiz, "src/content/artigos/sem-index"), { recursive: true });
    assert.deepEqual(await slugsDosArtigos(raiz), ["a-rascunho", "b-publicado"]);
  } finally {
    await rm(raiz, { recursive: true, force: true });
  }
});
