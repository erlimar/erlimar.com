/**
 * Validações de conteúdo feitas sobre o Markdown (design D5): toda imagem
 * tem texto alternativo, e todo projeto sem página própria tem as três
 * seções do depoimento. Qualquer falha interrompe o build.
 */
import type { Heading, Image, Root } from "mdast";
import { toString } from "mdast-util-to-string";
import { visit } from "unist-util-visit";
import type { VFile } from "vfile";

export const SECOES_PROJETO = ["Do que se tratou", "Os desafios", "O que aprendi"] as const;

type DadosAstro = { astro?: { frontmatter?: Record<string, unknown> } };

export function remarkValidar() {
  return (arvore: Root, arquivo: VFile) => {
    const nome = arquivo.path ?? arquivo.history[0] ?? "(arquivo desconhecido)";
    visit(arvore, "image", (no: Image) => {
      if (!no.alt?.trim()) arquivo.fail(`${nome}: a imagem "${no.url}" não tem texto alternativo.`, no);
    });
    visit(arvore, "html", (no) => {
      if (/<img\b/i.test(no.value) && !/\balt="[^"]+"/i.test(no.value)) {
        arquivo.fail(`${nome}: uma tag <img> não tem texto alternativo.`, no);
      }
    });
    if (/[\\/]content[\\/]projetos[\\/]/.test(nome)) {
      const frontmatter = (arquivo.data as DadosAstro).astro?.frontmatter ?? {};
      if (!frontmatter["pagina"]) {
        const secoes: string[] = [];
        visit(arvore, "heading", (h: Heading) => {
          if (h.depth === 2) secoes.push(toString(h).trim());
        });
        const faltam = SECOES_PROJETO.filter((s) => !secoes.includes(s));
        if (faltam.length) arquivo.fail(`${nome}: o depoimento do projeto não tem a(s) seção(ões) ${faltam.map((f) => `"## ${f}"`).join(", ")}.`);
      }
    }
  };
}
