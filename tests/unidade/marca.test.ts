import { test } from "node:test";
import assert from "node:assert/strict";
import { cp, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { RAIZ, gerarTokensCss, lerTokens, tokens } from "../../tools/marca.ts";

test("o CSS gerado tem as cores dos dois temas e as famílias dos tokens", async () => {
  const t = await lerTokens();
  const css = gerarTokensCss(t);
  assert.match(css, new RegExp(`--cor-destaque: ${t.cores.claro["destaque"]};`));
  assert.match(css, new RegExp(`--cor-destaque: ${t.cores.escuro["destaque"]};`));
  assert.match(css, /--fonte-titulos: "Geist"/);
  assert.match(css, /--fonte-texto: "Newsreader"/);
  assert.match(css, /--fonte-codigo: "Geist Mono"/);
  assert.match(css, /prefers-color-scheme: dark/);
});

test("mudar um token muda o CSS gerado, sem editar o site", async () => {
  const tmp = await mkdtemp(join(tmpdir(), "tokens-"));
  try {
    await cp(join(RAIZ, "brand/tokens"), join(tmp, "brand/tokens"), { recursive: true });
    const arquivo = join(tmp, "brand/tokens/tokens.json");
    const dados = JSON.parse(await readFile(arquivo, "utf8"));
    const antes = await readFile(await tokens(tmp), "utf8");
    dados.cores.claro.destaque = "#123456";
    await writeFile(arquivo, JSON.stringify(dados));
    const depois = await readFile(await tokens(tmp), "utf8");
    assert.notEqual(antes, depois);
    assert.match(depois, /--cor-destaque: #123456;/);
  } finally {
    await rm(tmp, { recursive: true, force: true });
  }
});
