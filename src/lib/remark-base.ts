/**
 * Aplica o prefixo do site (SITE_BASE, design D10) aos links e imagens
 * internos escritos no Markdown, como `[sobre](/sobre/)`. Sem prefixo,
 * nada muda.
 */
import type { Definition, Image, Link, Root } from "mdast";
import { visit } from "unist-util-visit";

export function remarkBase(opcoes: { base?: string }) {
  const base = (opcoes.base ?? "").replace(/\/+$/, "");
  return (arvore: Root) => {
    if (!base) return;
    visit(arvore, ["link", "image", "definition"], (no) => {
      const n = no as Link | Image | Definition;
      if (n.url.startsWith("/") && !n.url.startsWith("//") && !n.url.startsWith(`${base}/`)) n.url = `${base}${n.url}`;
    });
  };
}
