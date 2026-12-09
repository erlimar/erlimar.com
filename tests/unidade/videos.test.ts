import assert from "node:assert/strict";
import { mkdtemp, readFile, readdir, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { test } from "node:test";
import { FEED_VAZIO, youtubeFalso } from "../apoio/youtube-falso.ts";
import { atualizar, lerFeed, type Video } from "../../tools/videos.ts";

async function ambiente() {
  const raiz = await mkdtemp(join(tmpdir(), "videos-"));
  const cache = join(raiz, "cache");
  const lista = async () => JSON.parse(await readFile(join(raiz, "src/assets/videos/videos.json"), "utf8")) as Video[];
  return { raiz, cache, lista, apagar: () => rm(raiz, { recursive: true, force: true }) };
}

test("feed válido: vídeos do mais recente ao mais antigo, com miniaturas locais", async () => {
  const a = await ambiente();
  try {
    const r = await atualizar(a.raiz, { cache: a.cache, buscar: youtubeFalso() });
    assert.deepEqual(r, { origem: "feed", videos: 2 });
    const lista = await a.lista();
    assert.deepEqual(lista.map((v) => v.id), ["video-novo1", "video-antigo"]);
    assert.equal(lista[0]!.titulo, "Vídeo de teste mais recente");
    assert.equal(lista[0]!.url, "https://www.youtube.com/watch?v=video-novo1");
    const arquivos = (await readdir(join(a.raiz, "src/assets/videos"))).sort();
    assert.deepEqual(arquivos, ["video-antigo.jpg", "video-novo1.jpg", "videos.json"]);
  } finally {
    await a.apagar();
  }
});

test("feed fora do ar com cache: usa os últimos vídeos e avisa", async () => {
  const a = await ambiente();
  try {
    await atualizar(a.raiz, { cache: a.cache, buscar: youtubeFalso() });
    const r = await atualizar(a.raiz, { cache: a.cache, buscar: youtubeFalso({ fora: true }) });
    assert.equal(r.origem, "cache");
    assert.equal(r.videos, 2);
    assert.match(r.aviso ?? "", /feed indisponível.*último build/);
    assert.equal((await a.lista()).length, 2);
  } finally {
    await a.apagar();
  }
});

test("feed fora do ar sem cache: site sem vídeos, sem falhar", async () => {
  const a = await ambiente();
  try {
    const r = await atualizar(a.raiz, { cache: a.cache, buscar: youtubeFalso({ fora: true }) });
    assert.equal(r.origem, "nenhuma");
    assert.match(r.aviso ?? "", /sem cache/);
    assert.deepEqual(await a.lista(), []);
  } finally {
    await a.apagar();
  }
});

test("feed inválido conta como fora do ar", async () => {
  const a = await ambiente();
  try {
    const r = await atualizar(a.raiz, { cache: a.cache, buscar: youtubeFalso({ feed: "<html>erro</html>" }) });
    assert.equal(r.origem, "nenhuma");
  } finally {
    await a.apagar();
  }
});

test("canal sem vídeos: lista vazia", async () => {
  const a = await ambiente();
  try {
    const r = await atualizar(a.raiz, { cache: a.cache, buscar: youtubeFalso({ feed: FEED_VAZIO }) });
    assert.deepEqual(r, { origem: "feed", videos: 0 });
    assert.deepEqual(await a.lista(), []);
  } finally {
    await a.apagar();
  }
});

test("o feed traz no máximo 15 vídeos", () => {
  const entradas = Array.from({ length: 20 }, (_, i) =>
    `<entry><yt:videoId>video${String(i).padStart(4, "0")}</yt:videoId><title>V${i}</title><published>2026-01-${String(i + 1).padStart(2, "0")}T00:00:00Z</published></entry>`,
  ).join("");
  const xml = `<feed xmlns="http://www.w3.org/2005/Atom" xmlns:yt="http://www.youtube.com/xml/schemas/2015">${entradas}</feed>`;
  const v = lerFeed(xml);
  assert.equal(v.length, 15);
  assert.equal(v[0]!.titulo, "V19");
});
