/** Os vídeos preparados por tools/videos.ts (design D7). */
import type { ImageMetadata } from "astro";
import type { Video as VideoDoFeed } from "../../tools/videos";

export type Video = Omit<VideoDoFeed, "publicado" | "miniatura"> & { publicado: Date; miniatura: ImageMetadata };

const listas = import.meta.glob<{ default: VideoDoFeed[] }>("../assets/videos/videos.json", { eager: true });
const miniaturas = import.meta.glob<{ default: ImageMetadata }>("../assets/videos/*.jpg", { eager: true });

/** Do mais recente ao mais antigo; vazio se o build não tiver vídeos. */
export function videos(): Video[] {
  const lista = Object.values(listas)[0]?.default ?? [];
  return lista.flatMap((v) => {
    const miniatura = miniaturas[`../assets/videos/${v.id}.jpg`]?.default;
    return miniatura ? [{ ...v, publicado: new Date(v.publicado), miniatura }] : [];
  });
}
