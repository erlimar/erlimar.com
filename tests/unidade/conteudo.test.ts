import { test } from "node:test";
import assert from "node:assert/strict";
import { copiaDoProjeto, fm } from "../apoio/copia.ts";

const ARTIGO = { titulo: "Teste", resumo: "Resumo.", publicado: "2026-12-01", tema: "codigo" };
const PROJETO = { titulo: "P", resumo: "R.", periodo: { inicio: "2020-01-01" }, papel: "autor", situacao: "ativo" };

async function sync(arquivos: Record<string, string>) {
  const c = await copiaDoProjeto(arquivos);
  try {
    return await c.rodar("sync");
  } finally {
    await c.apagar();
  }
}

test("ficha de artigo válida passa", async () => {
  const r = await sync({ "src/content/artigos/ok/index.md": fm(ARTIGO) });
  assert.ok(r.ok, r.saida);
});

test("artigo sem título falha apontando o arquivo e o campo", async () => {
  const { titulo: _, ...semTitulo } = ARTIGO;
  const r = await sync({ "src/content/artigos/sem-titulo/index.md": fm(semTitulo) });
  assert.equal(r.ok, false);
  assert.match(r.saida, /sem-titulo/);
  assert.match(r.saida, /titulo/);
});

test("tema inválido falha e lista os temas válidos", async () => {
  const r = await sync({ "src/content/artigos/tema/index.md": fm({ ...ARTIGO, tema: "frontend" }) });
  assert.equal(r.ok, false);
  assert.match(r.saida, /infra-e-operacao/);
});

test("situação de projeto inválida falha e lista as válidas", async () => {
  const r = await sync({ "src/content/projetos/p/index.md": fm({ ...PROJETO, situacao: "pausado" }) });
  assert.equal(r.ok, false);
  assert.match(r.saida, /src\/content\/projetos\/p|projetos.*p/);
  assert.match(r.saida, /arquivado/);
});

test("projeto relacionado inexistente falha", async () => {
  const r = await copiaDoProjeto({
    "src/content/artigos/a/index.md": fm({ ...ARTIGO, projetos: ["nao-existe"] }),
    "src/content/projetos/p/index.md": fm(PROJETO, "## Do que se tratou\n\nx\n\n## Os desafios\n\nx\n\n## O que aprendi\n\nx"),
  });
  try {
    const s = await r.rodar("build");
    assert.equal(s.ok, false, s.saida);
    assert.match(s.saida, /nao-existe/);
  } finally {
    await r.apagar();
  }
});
