// Renderiza páginas HTML das imagens sociais e confere as regras de cada uma.
// Uso: node render.mjs <tarefas.json>  ->  imprime um JSON com os resultados.
// Cada tarefa: {html, png, w, h, regras: {dentro?: [x0,y0,x1,y1], fora?: [[x0,y0,x1,y1]...], og?: {min}}}
import { chromium } from "playwright";
import { readFileSync } from "node:fs";
import { pathToFileURL } from "node:url";

const tarefas = JSON.parse(readFileSync(process.argv[2], "utf8"));
const browser = await chromium.launch();
const saida = [];
const cruza = (a, b) => a.x < b.x1 && a.x1 > b.x && a.y < b.y1 && a.y1 > b.y;
for (const t of tarefas) {
  const page = await browser.newPage({ viewport: { width: t.w, height: t.h }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(t.html).href);
  await page.evaluate(() => document.fonts.ready);
  await page.evaluate(() => window.ajustar && window.ajustar());
  const info = await page.evaluate(() => {
    const r = (el) => { const b = el.getBoundingClientRect(); return { id: el.id || el.className, x: b.left, y: b.top, x1: b.right, y1: b.bottom }; };
    const t = document.getElementById("titulo");
    return {
      essenciais: [...document.querySelectorAll(".essencial")].map(r),
      fontes: [...document.fonts].filter((f) => f.status === "loaded").map((f) => f.family),
      titulo: t && { ...r(t), tamanho: parseFloat(getComputedStyle(t).fontSize), cortado: t.dataset.cortado === "1" },
      marca: document.getElementById("marca") && r(document.getElementById("marca")),
      rodape: document.getElementById("rodape") && r(document.getElementById("rodape")),
    };
  });
  const erros = [];
  if (!info.fontes.length) erros.push("nenhuma fonte carregada");
  const [x0, y0, x1, y1] = t.regras.dentro || [0, 0, t.w, t.h];
  for (const e of info.essenciais) {
    if (e.x < x0 - 0.5 || e.y < y0 - 0.5 || e.x1 > x1 + 0.5 || e.y1 > y1 + 0.5) erros.push(`${e.id} fora da área segura`);
    for (const [a, b, c, d] of t.regras.fora || []) if (cruza(e, { x: a, y: b, x1: c, y1: d })) erros.push(`${e.id} invade zona proibida`);
  }
  if (t.regras.og) {
    if (info.titulo.tamanho < t.regras.og.min - 0.01) erros.push(`título abaixo do mínimo (${info.titulo.tamanho}px)`);
    if (cruza(info.titulo, info.marca)) erros.push("título invade a marca");
    if (cruza(info.titulo, info.rodape)) erros.push("título invade o rodapé");
  }
  await page.screenshot({ path: t.png });
  if (t.zonas) {   // cópia com as zonas desenhadas, para o estudo
    await page.evaluate((z) => {
      for (const [cls, [a, b, c, d]] of z) {
        const el = document.createElement("div");
        el.style.cssText = `position:fixed;left:${a}px;top:${b}px;width:${c - a}px;height:${d - b}px;z-index:9;` +
          (cls === "fora" ? "background:rgba(200,30,30,.28);border:2px solid #c81e1e" : "outline:3px dashed #e0a000;outline-offset:-3px");
        document.body.appendChild(el);
      }
    }, t.zonas);
    await page.screenshot({ path: t.zonas_png });
  }
  saida.push({ png: t.png, erros, titulo: info.titulo && { tamanho: info.titulo.tamanho, cortado: info.titulo.cortado } });
  await page.close();
}
await browser.close();
console.log(JSON.stringify(saida));
