import { test } from "node:test";
import assert from "node:assert/strict";
import { rotuloDaParte } from "../../src/lib/formato.ts";

test("série aberta mostra só o número da parte", () => {
  assert.equal(rotuloDaParte(2, 5, false), "Parte 2");
});

test("série concluída mostra a parte e o total", () => {
  assert.equal(rotuloDaParte(2, 5, true), "Parte 2 de 5");
});
