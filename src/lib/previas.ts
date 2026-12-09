/**
 * Imagens geradas por tools/previas.ts em src/assets/previas/ (design D6).
 * Ficam como imports do Vite para passarem pela otimização de imagens.
 */
import type { ImageMetadata } from "astro";

export type ImagemTemas = { claro: ImageMetadata; escuro: ImageMetadata };

const arquivos = import.meta.glob<{ default: ImageMetadata }>("../assets/previas/*/*.png", { eager: true });

export function previa(tipo: "artigos" | "projetos", slug: string): ImagemTemas | undefined {
  const claro = arquivos[`../assets/previas/${tipo}/${slug}-claro.png`]?.default;
  const escuro = arquivos[`../assets/previas/${tipo}/${slug}-escuro.png`]?.default;
  return claro && escuro ? { claro, escuro } : undefined;
}

/** Banner do projeto: o próprio ou o gerado nos dois temas. */
export function bannerDoProjeto(p: { id: string; data: { banner?: ImageMetadata | undefined } }): ImageMetadata | ImagemTemas | undefined {
  return p.data.banner ?? previa("projetos", p.id);
}

/** Card do projeto: o próprio, o banner próprio ou o gerado. */
export function cardDoProjeto(p: { id: string; data: { card?: ImageMetadata | undefined; banner?: ImageMetadata | undefined } }): ImageMetadata | ImagemTemas | undefined {
  return p.data.card ?? bannerDoProjeto(p);
}

export function temTemas(img: ImageMetadata | ImagemTemas): img is ImagemTemas {
  return "claro" in img && "escuro" in img;
}
