/**
 * Lê o feed público do canal no YouTube e prepara os vídeos para o build
 * (design D7 de fundar-site), sem chave de API:
 *
 *   src/assets/videos/videos.json    id, título, data e link de cada vídeo
 *   src/assets/videos/<id>.jpg       miniatura, otimizada depois pelo Astro
 *
 * O último resultado bom fica em node_modules/.cache/videos/. Se o feed
 * falhar, o build usa esse cache e avisa; sem cache, o site sai sem vídeos.
 *
 *   node tools/videos.ts [raiz]
 */
import { copyFile, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import { join, resolve } from "node:path";
import { XMLParser } from "fast-xml-parser";
import { RAIZ } from "./marca.ts";
import { CANAL_YOUTUBE } from "../src/config/site.ts";

export type Video = { id: string; titulo: string; publicado: string; url: string; miniatura: string };
export type Buscar = (url: string) => Promise<Response>;

export const URL_FEED = `https://www.youtube.com/feeds/videos.xml?channel_id=${CANAL_YOUTUBE.id}`;
const LIMITE = 15;
const ID_VALIDO = /^[\w-]{6,20}$/;

const buscarComPrazo: Buscar = (url) => fetch(url, { signal: AbortSignal.timeout(15_000) });

/** Converte o XML Atom do canal na lista de vídeos. Lança erro se o XML não for um feed. */
export function lerFeed(xml: string): Video[] {
  const doc = new XMLParser({ ignoreAttributes: false, attributeNamePrefix: "" }).parse(xml);
  if (!doc?.feed) throw new Error("o XML não é um feed Atom");
  const entradas = [doc.feed.entry ?? []].flat() as Record<string, any>[];
  return entradas
    .map((e) => ({
      id: String(e["yt:videoId"] ?? ""),
      titulo: String(e.title ?? "").replace(/\s+/g, " ").trim(),
      publicado: new Date(e.published).toISOString(),
      url: [e.link].flat().find((l: { rel?: string }) => l?.rel === "alternate")?.href ?? `https://www.youtube.com/watch?v=${e["yt:videoId"]}`,
      miniatura: e["media:group"]?.["media:thumbnail"]?.url ?? `https://i.ytimg.com/vi/${e["yt:videoId"]}/hqdefault.jpg`,
    }))
    .filter((v) => ID_VALIDO.test(v.id) && v.titulo)
    .sort((a, b) => b.publicado.localeCompare(a.publicado))
    .slice(0, LIMITE);
}

async function existe(arquivo: string) {
  return readFile(arquivo).then(() => true, () => false);
}

export type Resultado = { origem: "feed" | "cache" | "nenhuma"; videos: number; aviso?: string };

export async function atualizar(
  raiz = RAIZ,
  opcoes: { buscar?: Buscar; cache?: string; feed?: string } = {},
): Promise<Resultado> {
  const buscar = opcoes.buscar ?? buscarComPrazo;
  const cache = opcoes.cache ?? join(RAIZ, "node_modules/.cache/videos");
  const saida = join(raiz, "src/assets/videos");
  await mkdir(cache, { recursive: true });
  await rm(saida, { recursive: true, force: true });
  await mkdir(saida, { recursive: true });

  let videos: Video[];
  let origem: Resultado["origem"] = "feed";
  let aviso: string | undefined;
  try {
    const r = await buscar(opcoes.feed ?? URL_FEED);
    if (!r.ok) throw new Error(`o feed respondeu ${r.status}`);
    videos = lerFeed(await r.text());
    const baixados: Video[] = [];
    for (const v of videos) {
      const destino = join(cache, `${v.id}.jpg`);
      if (!(await existe(destino))) {
        const m = await buscar(v.miniatura).catch(() => undefined);
        if (!m?.ok) {
          aviso = `videos: miniatura de ${v.id} indisponível; o vídeo fica de fora neste build`;
          continue;
        }
        await writeFile(destino, Buffer.from(await m.arrayBuffer()));
      }
      baixados.push(v);
    }
    videos = baixados;
    await writeFile(join(cache, "videos.json"), JSON.stringify(videos, null, 2));
  } catch (e) {
    const motivo = e instanceof Error ? e.message : String(e);
    const anterior = await readFile(join(cache, "videos.json"), "utf8").catch(() => undefined);
    if (anterior) {
      videos = JSON.parse(anterior) as Video[];
      origem = "cache";
      aviso = `videos: feed indisponível (${motivo}); usando os ${videos.length} vídeos do último build`;
    } else {
      videos = [];
      origem = "nenhuma";
      aviso = `videos: feed indisponível (${motivo}) e sem cache; o site sai sem vídeos`;
    }
  }

  const prontos: Video[] = [];
  for (const v of videos) {
    const miniatura = join(cache, `${v.id}.jpg`);
    if (!(await existe(miniatura))) continue;
    await copyFile(miniatura, join(saida, `${v.id}.jpg`));
    prontos.push(v);
  }
  await writeFile(join(saida, "videos.json"), JSON.stringify(prontos, null, 2));
  return { origem, videos: prontos.length, ...(aviso ? { aviso } : {}) };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const raiz = resolve(process.argv[2] ?? RAIZ);
  const r = await atualizar(raiz);
  if (r.aviso) console.warn(`[aviso] ${r.aviso}`);
  console.log(`videos: ${r.videos} vídeos (${r.origem})`);
}
