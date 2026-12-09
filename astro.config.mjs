// @ts-check
import { defineConfig } from "astro/config";
import { unified } from "@astrojs/markdown-remark";
import { remarkValidar } from "./src/lib/remark-validar.ts";

export default defineConfig({
  site: "https://erlimar.com",
  output: "static",
  trailingSlash: "always",
  build: {
    format: "directory",
  },
  markdown: {
    processor: unified({ remarkPlugins: [remarkValidar] }),
    shikiConfig: { theme: "css-variables" },
  },
});
