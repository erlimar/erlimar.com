import { test } from "node:test";
import assert from "node:assert/strict";
import remarkParse from "remark-parse";
import { unified } from "unified";
import { VFile } from "vfile";
import { remarkValidar } from "../../src/lib/remark-validar.ts";
import { copiaDoProjeto, fm } from "../apoio/copia.ts";

function validar(md: string, path: string, frontmatter: Record<string, unknown> = {}) {
  const arquivo = new VFile({ path, value: md, data: { astro: { frontmatter } } });
  const proc = unified().use(remarkParse).use(remarkValidar);
  return () => proc.runSync(proc.parse(arquivo), arquivo);
}

const DEPOIMENTO = "## Do que se tratou\n\nx\n\n## Os desafios\n\nx\n\n## O que aprendi\n\nx\n";

test("imagem com texto alternativo passa", () => {
  assert.doesNotThrow(validar("![Um diagrama](./a.png)", "src/content/artigos/a/index.md"));
});

test("imagem sem texto alternativo falha apontando o arquivo e a imagem", () => {
  assert.throws(validar("![](./grafico.png)", "src/content/artigos/a/index.md"), /artigos\/a\/index\.md.*grafico\.png/);
});

test("tag <img> sem alt falha", () => {
  assert.throws(validar('<img src="x.png">', "src/content/artigos/a/index.md"), /texto alternativo/);
});

test("projeto com as três seções passa", () => {
  assert.doesNotThrow(validar(DEPOIMENTO, "src/content/projetos/p/index.md"));
});

test("projeto sem uma seção falha e aponta a seção", () => {
  assert.throws(validar("## Do que se tratou\n\nx\n\n## O que aprendi\n\nx\n", "src/content/projetos/p/index.md"), /"## Os desafios"/);
});

test("projeto com página própria não exige as seções", () => {
  assert.doesNotThrow(validar("Texto livre.", "src/content/projetos/hibex/index.md", { pagina: "/hibex/" }));
});

test("no build, um projeto sem seção do depoimento falha", async () => {
  const c = await copiaDoProjeto({
    "src/content/projetos/p/index.md": fm(
      { titulo: "P", resumo: "R.", periodo: { inicio: "2020-01-01" }, papel: "autor", situacao: "ativo" },
      "## Do que se tratou\n\nx",
    ),
    "src/pages/teste-projeto.astro": '---\nimport { getEntry, render } from "astro:content";\nconst p = await getEntry("projetos", "p");\nconst { Content } = await render(p!);\n---\n<Content />\n',
  });
  try {
    const r = await c.rodar("build");
    assert.equal(r.ok, false, r.saida);
    assert.match(r.saida, /Os desafios/);
  } finally {
    await c.apagar();
  }
});

test("o prefixo da prévia vale para links e imagens internos do Markdown", async () => {
  const { remarkBase } = await import("../../src/lib/remark-base.ts");
  const { unified } = await import("unified");
  const { default: remarkParse } = await import("remark-parse");
  const arvore = unified().use(remarkParse).parse("[a](/sobre/) [b](https://x.com/) [c](#x) ![d](/img.png) [e](/erlimar.com/ja/)");
  await unified().use(remarkBase, { base: "/erlimar.com" }).run(arvore);
  const urls: string[] = [];
  const { visit } = await import("unist-util-visit");
  visit(arvore, ["link", "image"], (n) => void urls.push((n as { url: string }).url));
  assert.deepEqual(urls, ["/erlimar.com/sobre/", "https://x.com/", "#x", "/erlimar.com/img.png", "/erlimar.com/ja/"]);
});
