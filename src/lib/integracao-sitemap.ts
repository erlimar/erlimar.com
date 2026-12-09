/**
 * Gera /sitemap.xml no fim do build (spec site/seo-e-compartilhamento).
 * A integração oficial publica sitemap-index.xml; a spec pede /sitemap.xml
 * e o site cabe com folga num arquivo só (design D10).
 */
import { writeFile } from "node:fs/promises";
import type { AstroIntegration } from "astro";

/** Páginas que não entram no sitemap. Rascunhos nem chegam a ser gerados. */
export const FORA_DO_SITEMAP = ["404/", "links/"];

export function sitemap(): AstroIntegration {
  let site = "https://erlimar.com";
  let base = "";
  return {
    name: "erlimar-sitemap",
    hooks: {
      "astro:config:done": ({ config }) => {
        site = (config.site ?? site).replace(/\/+$/, "");
        base = config.base.replace(/\/+$/, "");
      },
      "astro:build:done": async ({ dir, pages }) => {
        const urls = pages
          .map((p) => p.pathname)
          .filter((p) => !FORA_DO_SITEMAP.includes(p) && p !== "404")
          .map((p) => `${site}${base}/${p}`)
          .sort();
        const xml =
          '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
          urls.map((u) => `  <url><loc>${u}</loc></url>`).join("\n") +
          "\n</urlset>\n";
        await writeFile(new URL("sitemap.xml", dir), xml);
      },
    },
  };
}
