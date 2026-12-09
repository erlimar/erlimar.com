import { test } from "node:test";
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { RAIZ } from "../../tools/marca.ts";
import { ESC } from "../../src/config/site.ts";

const guia = await readFile(join(RAIZ, "brand/guia/esc.md"), "utf8");

test("os textos do esc no site são os de brand/guia/esc.md", () => {
  assert.ok(guia.includes("`" + ESC.nota + "`"), "nota");
  assert.ok(guia.includes("Título: `" + ESC.titulo404 + "`"), "título da 404");
  assert.ok(guia.includes("Instrução: `" + ESC.instrucao404 + "`"), "instrução da 404");
  assert.ok(guia.includes("Link: `" + ESC.link404 + "`"), "link da 404");
  const bloco = guia.split("```")[1]!.trim().split("\n");
  assert.deepEqual(bloco, [...ESC.console]);
  assert.ok(guia.includes("depois de 4 segundos") && ESC.duracaoNotaMs === 4000, "duração");
});
