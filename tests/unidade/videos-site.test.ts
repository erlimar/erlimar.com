import assert from "node:assert/strict";
import { readFile, rm } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";
import { copiaDoProjeto } from "../apoio/copia.ts";

test("sem vídeos, /videos/ mostra só o link do canal, e nem a navegação nem a home mostram vídeos", async () => {
  const copia = await copiaDoProjeto({ "src/assets/videos/videos.json": "[]" }, true);
  try {
    await rm(join(copia.pasta, "src/assets/videos"), { recursive: true, force: true });
    const r = await copia.rodar("build");
    assert.ok(r.ok, r.saida);
    const videos = await readFile(join(copia.pasta, "dist/videos/index.html"), "utf8");
    assert.match(videos, /youtube\.com\/@erlimar/);
    assert.doesNotMatch(videos, /<article class="video"/);
    const home = await readFile(join(copia.pasta, "dist/index.html"), "utf8");
    assert.doesNotMatch(home, /href="\/videos\/"/);
    assert.doesNotMatch(home, /aria-labelledby="video-titulo"/);
  } finally {
    await copia.apagar();
  }
});
