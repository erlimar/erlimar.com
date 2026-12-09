/** robots.txt (spec site/seo-e-compartilhamento; na prévia, design D10, bloqueia tudo). */
import type { APIContext } from "astro";
import { caminho } from "../lib/url";
import { PREVIA } from "../config/site";

export function GET(contexto: APIContext) {
  const sitemap = new URL(caminho("/sitemap.xml"), contexto.site).href;
  const corpo = PREVIA ? "User-agent: *\nDisallow: /\n" : `User-agent: *\nAllow: /\n\nSitemap: ${sitemap}\n`;
  return new Response(corpo, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
