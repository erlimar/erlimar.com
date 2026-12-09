// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import { remarkValidar } from "./src/lib/remark-validar.ts";
import { remarkGuia } from "./src/lib/remark-guia.ts";
import { remarkBase } from "./src/lib/remark-base.ts";
import { fileURLToPath } from "node:url";
import { sitemap } from "./src/lib/integracao-sitemap.ts";

const base = process.env.SITE_BASE ?? "";
const pastaGuia = fileURLToPath(new URL("./brand/guia/", import.meta.url));

export default defineConfig({
  site: "https://erlimar.com",
  // Prévia no GitHub Pages: SITE_BASE=/erlimar.com (design D10).
  base: base || "/",
  output: "static",
  // Cache por cópia do projeto: as cópias de teste usam node_modules por link
  // simbólico e não podem dividir o cache de conteúdo com o repositório.
  cacheDir: "./.astro/cache",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  integrations: [sitemap()],
  markdown: {
    processor: unified({ remarkPlugins: [remarkValidar, [remarkGuia, { base, pastaGuia }], [remarkBase, { base }]] }),
    shikiConfig: { theme: "css-variables" },
  },
});
