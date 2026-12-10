/** Dados de SEO e compartilhamento (spec site/seo-e-compartilhamento, design D10). */
import type { ImageMetadata } from "astro";
import { getImage } from "astro:assets";
import { CANAIS, SITE } from "../config/site";
import { caminho } from "./url";
import { previa } from "./previas";

export type ImagemPrevia = { url: string; alt: string };

export const PREVIA_PADRAO: ImagemPrevia = {
  url: caminho("/marca/arquivos/social/og-padrao-claro.png"),
  alt: `${SITE.nome} · ${SITE.rotulo}`,
};

/** Uma imagem própria recortada em 1200×630 para o Open Graph. */
export async function previaDeImagem(imagem: ImageMetadata, alt: string): Promise<ImagemPrevia> {
  const r = await getImage({ src: imagem, width: 1200, height: 630, fit: "cover", format: "jpg" });
  return { url: r.src, alt };
}

/** A prévia de um artigo: a imagem própria, a gerada ou a padrão. */
export async function previaDoArtigo(a: { id: string; data: { titulo: string; imagem?: ImageMetadata | undefined } }): Promise<ImagemPrevia> {
  if (a.data.imagem) return previaDeImagem(a.data.imagem, a.data.titulo);
  const gerada = previa("artigos", a.id);
  return gerada ? { url: gerada.claro.src, alt: a.data.titulo } : PREVIA_PADRAO;
}

/** A prévia de um projeto: o banner, próprio ou gerado. */
export async function previaDoProjeto(p: { id: string; data: { titulo: string; banner?: ImageMetadata | undefined } }): Promise<ImagemPrevia> {
  if (p.data.banner) return previaDeImagem(p.data.banner, p.data.titulo);
  const gerada = previa("projetos", p.id);
  return gerada ? { url: gerada.claro.src, alt: p.data.titulo } : PREVIA_PADRAO;
}

export function pessoa(): Record<string, unknown> {
  return {
    "@type": "Person",
    "@id": `${SITE.url}/#pessoa`,
    name: SITE.nome,
    url: `${SITE.url}/`,
    jobTitle: "Fundador",
    worksFor: { "@type": "Organization", name: "Hibex Solutions", url: "https://hibex.co" },
    sameAs: CANAIS.map((c) => c.url),
  };
}

export function postagem(a: { titulo: string; resumo: string; publicado: Date; atualizado?: Date | undefined; url: string; imagem: string; serie?: { nome: string; url: string } | undefined }): Record<string, unknown> {
  return {
    "@type": "BlogPosting",
    headline: a.titulo,
    description: a.resumo,
    datePublished: a.publicado.toISOString(),
    dateModified: (a.atualizado ?? a.publicado).toISOString(),
    url: a.url,
    mainEntityOfPage: a.url,
    image: a.imagem,
    inLanguage: SITE.idioma,
    author: { "@type": "Person", "@id": `${SITE.url}/#pessoa`, name: SITE.nome, url: `${SITE.url}/` },
    ...(a.serie && { isPartOf: { "@type": "CreativeWorkSeries", name: a.serie.nome, url: a.serie.url } }),
  };
}

/** Página de uma série (spec site/seo-e-compartilhamento, design D6 de apresentar-series). */
export function colecao(c: { nome: string; descricao: string; url: string }): Record<string, unknown> {
  return {
    "@type": "CollectionPage",
    name: c.nome,
    description: c.descricao,
    url: c.url,
    inLanguage: SITE.idioma,
    author: { "@type": "Person", "@id": `${SITE.url}/#pessoa`, name: SITE.nome, url: `${SITE.url}/` },
  };
}
