/**
 * Adapta o guia da marca (brand/guia/*.md) para a página /marca/ (design D3):
 * reescreve os links relativos para os arquivos servidos em /marca/arquivos/,
 * troca links entre os arquivos do guia por âncoras da própria página,
 * desce um nível os títulos das seções que não são a primeira e declara as
 * dimensões das imagens para não deslocar o texto.
 */
import { readFileSync } from "node:fs";
import { join } from "node:path";
import type { Heading, Html, Image, Link, Root, Text } from "mdast";
import { visit } from "unist-util-visit";
import type { VFile } from "vfile";

const SECOES = ["conceito", "aplicacao", "downloads", "licenca"];

function dimensoesPng(arquivo: string): { width: number; height: number } | undefined {
  try {
    const b = readFileSync(arquivo);
    if (b.toString("ascii", 1, 4) !== "PNG") return undefined;
    return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
  } catch {
    return undefined;
  }
}

export function reescreverUrl(url: string, base = ""): string {
  if (/^[a-z]+:|^#/i.test(url)) return url;
  if (url.startsWith("../dist/")) return `${base}/marca/arquivos/${url.slice("../dist/".length)}`;
  if (url.startsWith("../tokens/")) return `${base}/marca/arquivos/tokens/${url.slice("../tokens/".length)}`;
  if (url.startsWith("img/")) return `${base}/marca/arquivos/guia/${url}`;
  const md = url.match(/^([a-z-]+)\.md(#.*)?$/);
  if (md && SECOES.includes(md[1]!)) return md[2] ?? `#${md[1]}`;
  throw new Error(`Link do guia da marca sem destino no site: ${url}`);
}

export function remarkGuia(opcoes: { base?: string; pastaGuia: string }) {
  const base = (opcoes.base ?? "").replace(/\/+$/, "");
  return (arvore: Root, arquivo: VFile) => {
    const nome = arquivo.path ?? "";
    if (!/[\\/]brand[\\/]guia[\\/]/.test(nome)) return;
    const secao = nome.split(/[\\/]/).pop()!.replace(/\.md$/, "");
    visit(arvore, "link", (no: Link) => {
      no.url = reescreverUrl(no.url, base);
    });
    visit(arvore, "image", (no: Image) => {
      const original = no.url;
      no.url = reescreverUrl(original, base);
      const dim = original.startsWith("img/") ? dimensoesPng(join(opcoes.pastaGuia, original)) : undefined;
      if (dim) {
        // hProperties vira atributos do <img> no HTML (mdast-util-to-hast).
        const dados = (no.data ??= {}) as { hProperties?: Record<string, unknown> };
        dados.hProperties = { ...dados.hProperties, ...dim, loading: "lazy", decoding: "async" };
      }
    });
    // A Newsreader não tem o Λ; ele aparece em Geist, como no letreiro.
    visit(arvore, "text", (no: Text, i, pai) => {
      if (!pai || i === undefined || !no.value.includes("Λ")) return;
      const partes: (Text | Html)[] = no.value
        .split("Λ")
        .flatMap((t, j) => [...(j ? [{ type: "html", value: '<span class="glifo-geist">Λ</span>' } as Html] : []), ...(t ? [{ type: "text", value: t } as Text] : [])]);
      pai.children.splice(i, 1, ...(partes as typeof pai.children));
      return i + partes.length;
    });
    if (secao !== "conceito") {
      visit(arvore, "heading", (h: Heading) => {
        h.depth = Math.min(6, h.depth + 1) as Heading["depth"];
      });
    }
  };
}
