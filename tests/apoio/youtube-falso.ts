/** Um YouTube simulado para os testes: o feed de tests/fixtures/videos e miniaturas geradas. */
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";
import { RAIZ } from "../../tools/marca.ts";
import type { Buscar } from "../../tools/videos.ts";

export const FEED_VAZIO = '<?xml version="1.0"?><feed xmlns="http://www.w3.org/2005/Atom"><title>Vazio</title></feed>';

/** Miniatura 480×360 com faixas pretas em cima e embaixo, como as do YouTube. */
export async function miniatura(): Promise<Buffer> {
  return sharp({ create: { width: 480, height: 360, channels: 3, background: "#000" } })
    .composite([{ input: { create: { width: 480, height: 270, channels: 3, background: "#0b6e66" } }, top: 45, left: 0 }])
    .jpeg()
    .toBuffer();
}

export function youtubeFalso(opcoes: { feed?: string; fora?: boolean } = {}): Buscar & { pedidos: string[] } {
  const pedidos: string[] = [];
  const buscar = async (url: string) => {
    pedidos.push(url);
    if (opcoes.fora) throw new TypeError("fetch failed");
    if (url.includes("/feeds/")) {
      const xml = opcoes.feed ?? (await readFile(join(RAIZ, "tests/fixtures/videos/feed.xml"), "utf8"));
      return new Response(xml, { headers: { "content-type": "application/atom+xml" } });
    }
    if (url.includes("ytimg.com")) return new Response(new Uint8Array(await miniatura()), { headers: { "content-type": "image/jpeg" } });
    return new Response("", { status: 404 });
  };
  return Object.assign(buscar, { pedidos });
}
