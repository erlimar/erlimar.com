// Renderiza o favicon.svg no Chromium com o esquema claro e o escuro, sobre barras de
// aba típicas, e confere a cor aplicada e o contraste (mínimo 3:1, objeto gráfico).
// Uso: node verificar_favicon.mjs <favicon.svg> <cor-claro> <cor-escuro>
import { chromium } from "playwright";
import { readFileSync } from "node:fs";

const [arq, corClaro, corEscuro] = process.argv.slice(2);
const svg = readFileSync(arq, "utf8");
const abas = { light: "#dee1e6", dark: "#35363a" };   // barras de aba do Chrome
const hex = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16));
const lum = (c) => {
  const [r, g, b] = c.map((v) => { v /= 255; return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; });
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
};
const contraste = (a, b) => { const [x, y] = [lum(a), lum(b)].sort((p, q) => q - p); return (x + 0.05) / (y + 0.05); };

const browser = await chromium.launch();
let falhou = false;
for (const [esquema, esperado] of [["light", corClaro], ["dark", corEscuro]]) {
  const page = await browser.newPage({ colorScheme: esquema });
  await page.setContent(`<body style="margin:0;background:${abas[esquema]}"><img id="i" width="128" height="128"
    src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}"></body>`);
  await page.waitForFunction(() => document.getElementById("i").complete);
  const cor = await page.evaluate(() => {
    const img = document.getElementById("i"), c = document.createElement("canvas");
    c.width = c.height = 128; const g = c.getContext("2d"); g.drawImage(img, 0, 0);
    const d = g.getImageData(0, 0, 128, 128).data, conta = {};
    for (let i = 0; i < d.length; i += 4) if (d[i + 3] === 255) { const k = `${d[i]},${d[i + 1]},${d[i + 2]}`; conta[k] = (conta[k] || 0) + 1; }
    return Object.entries(conta).sort((a, b) => b[1] - a[1])[0][0].split(",").map(Number);
  });
  const ok = cor.every((v, i) => Math.abs(v - hex(esperado)[i]) <= 2);
  const k = contraste(cor, hex(abas[esquema]));
  console.log(`${esquema}: cor rgb(${cor}) ${ok ? "=" : "!="} ${esperado}; contraste com a aba ${k.toFixed(2)}:1`);
  if (!ok || k < 3) falhou = true;
  await page.close();
}
await browser.close();
process.exit(falhou ? 1 : 0);
