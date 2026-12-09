/** Feed RSS dos artigos publicados; só existe quando há artigo (spec site/artigos). */
import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { artigosPublicados } from "../lib/conteudo";
import { SITE, tema } from "../config/site";
import { caminho } from "../lib/url";

export async function getStaticPaths() {
  return (await artigosPublicados()).length ? [{ params: { feed: "rss" } }] : [];
}

export async function GET(contexto: APIContext) {
  const artigos = await artigosPublicados();
  return rss({
    title: SITE.nome,
    description: `Artigos de ${SITE.nome}. ${SITE.rotulo}.`,
    site: contexto.site!,
    customData: "<language>pt-BR</language>",
    items: artigos.map((a) => ({
      title: a.data.titulo,
      link: caminho(`/artigos/${a.id}/`),
      pubDate: a.data.publicado,
      description: a.data.resumo,
      categories: [tema(a.data.tema).nome],
    })),
  });
}
