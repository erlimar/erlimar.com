import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { test } from "node:test";
import { compararVersoes, conferir, formatar, lerPapel, type Detectar } from "../../tools/ambiente.ts";
import { REQUISITOS, pacotesApt } from "../../tools/ambiente/requisitos.ts";
import { RAIZ } from "../../tools/marca.ts";

/** Detecção simulada: tudo presente, exceto os ids em `faltando`. */
function simulado(faltando: string[] = [], problemas: Record<string, string> = {}): Detectar {
  return async (r) => {
    if (faltando.includes(r.id)) return { presente: false };
    if (problemas[r.id]) return { presente: true, versao: "0.1", problema: problemas[r.id]! };
    return { presente: true };
  };
}

test("ambiente completo: sem erro e resumo com os três papéis prontos", async () => {
  const rel = await conferir({ detectar: simulado() });
  assert.equal(rel.erro, false);
  assert.deepEqual(rel.papeis, ["site", "marca", "agente"]);
  assert.ok(rel.linhas.every((l) => l.nivel === "ok"));
  const texto = formatar(rel);
  assert.match(texto, /Resumo por papel/);
  for (const p of ["site", "marca", "agente"]) assert.match(texto, new RegExp(`${p}\\s+pronto`));
});

test("falta item obrigatório: erro, com papel e comando de instalação", async () => {
  const rel = await conferir({ detectar: simulado(["poppler-utils"]) });
  assert.equal(rel.erro, true);
  assert.deepEqual(rel.faltas.agente, ["poppler-utils"]);
  assert.deepEqual(rel.faltas.site, []);
  const texto = formatar(rel);
  assert.match(texto, /FALTA\s+poppler-utils\s+\[agente\]/);
  assert.match(texto, /instale: sudo apt install poppler-utils/);
  assert.match(texto, /agente\s+falta: poppler-utils/);
});

test("versão inadequada conta como falta", async () => {
  const rel = await conferir({ detectar: simulado([], { python: "precisa da versão 3.11 ou maior" }), papel: "marca" });
  assert.equal(rel.erro, true);
  assert.deepEqual(rel.faltas.marca, ["Python 3.11+"]);
  assert.match(formatar(rel), /precisa da versão 3.11 ou maior/);
});

test("falta item de outro papel: só aviso", async () => {
  const rel = await conferir({ papel: "site", detectar: simulado(["imagemagick", "poppler-utils"]) });
  assert.equal(rel.erro, false);
  assert.deepEqual(rel.papeis, ["site"]);
  const avisos = rel.linhas.filter((l) => l.nivel === "aviso").map((l) => l.requisito.id);
  assert.deepEqual(avisos, ["imagemagick", "poppler-utils"]);
  const texto = formatar(rel);
  assert.match(texto, /aviso\s+ImageMagick 7\s+\[marca; agente, outro papel\]/);
  assert.match(texto, /site\s+pronto/);
});

test("item recomendado ausente: aviso, sem erro", async () => {
  const rel = await conferir({ papel: "agente", detectar: simulado(["claude"]) });
  assert.equal(rel.erro, false);
  assert.equal(rel.linhas.find((l) => l.requisito.id === "claude")?.nivel, "aviso");
});

test("lerPapel aceita as duas formas e recusa papel desconhecido", () => {
  assert.equal(lerPapel([]), undefined);
  assert.equal(lerPapel(["--papel", "marca"]), "marca");
  assert.equal(lerPapel(["--papel=agente"]), "agente");
  assert.throws(() => lerPapel(["--papel", "blog"]), /papel desconhecido/);
});

test("compararVersoes", () => {
  assert.ok(compararVersoes("3.14.8", "3.11") > 0);
  assert.ok(compararVersoes("3.10", "3.11") < 0);
  assert.equal(compararVersoes("7.0.0", "7"), 0);
});

test("cada requisito tem id único e ao menos um papel", () => {
  const ids = REQUISITOS.map((r) => r.id);
  assert.equal(new Set(ids).size, ids.length);
  for (const r of REQUISITOS) assert.ok(Object.keys(r.papeis).length > 0, r.id);
});

test("os pacotes apt do script de preparo batem com os da lista", async () => {
  const script = await readFile(join(RAIZ, "tools/preparar-maquina.sh"), "utf8");
  const bloco = /^APT_PACOTES=\(\n([\s\S]*?)^\)/m.exec(script)?.[1];
  assert.ok(bloco, "APT_PACOTES não encontrado no script");
  const doScript = bloco.split("\n").map((l) => l.trim()).filter(Boolean);
  assert.deepEqual([...doScript].sort(), pacotesApt().sort());
});

test("o script de preparo não tem erro de sintaxe (bash -n)", () => {
  execFileSync("bash", ["-n", join(RAIZ, "tools/preparar-maquina.sh")]);
});

test("todo item da lista aparece em docs/maquina.md", async () => {
  const doc = await readFile(join(RAIZ, "docs/maquina.md"), "utf8");
  const ausentes = REQUISITOS.filter((r) => !doc.includes(r.nome)).map((r) => r.nome);
  assert.deepEqual(ausentes, []);
});

test("o script carrega o nvm sem set -e e com --no-use (máquina sem Node)", async () => {
  const script = await readFile(join(RAIZ, "tools/preparar-maquina.sh"), "utf8");
  const desliga = script.indexOf("set +eu");
  const carrega = script.indexOf('. "$NVM_DIR/nvm.sh" --no-use');
  const religa = script.indexOf("set -eu", carrega);
  assert.ok(desliga >= 0 && carrega > desliga && religa > carrega, "o nvm.sh deve ser carregado entre set +eu e set -eu, com --no-use");
});
