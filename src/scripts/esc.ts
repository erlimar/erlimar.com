/**
 * Os detalhes do "esc" no navegador (spec site/detalhes-esc, design D9):
 * a nota da tecla Esc, o Esc da página 404 e a assinatura no console.
 */
import { ESC } from "../config/site";
import tokens from "../../brand/tokens/tokens.json";

const raiz = document.documentElement;
const regiao = document.querySelector<HTMLElement>("[data-nota-esc]");
let temporizador: number | undefined;

function esconder(): void {
  if (!regiao) return;
  window.clearTimeout(temporizador);
  regiao.classList.remove("visivel");
  regiao.textContent = "";
}

function mostrar(): void {
  if (!regiao) return;
  regiao.innerHTML = "";
  const letras = document.createElement("span");
  letras.className = "nota-esc__letras";
  letras.textContent = "e·s·c";
  regiao.append(letras, ESC.nota.slice("e·s·c".length));
  regiao.classList.add("visivel");
  temporizador = window.setTimeout(esconder, ESC.duracaoNotaMs);
}

function editavel(el: Element | null): boolean {
  return !!el && (el.matches("input, textarea, select") || (el as HTMLElement).isContentEditable);
}

document.addEventListener("keydown", (e) => {
  if (e.key !== "Escape" || e.defaultPrevented) return;
  if (editavel(document.activeElement)) return;
  if (raiz.dataset["camadaAberta"]) return;
  if (document.body.dataset["pagina"] === "404") {
    const inicio = document.querySelector<HTMLAnchorElement>("[data-voltar-inicio]");
    if (inicio) window.location.assign(inicio.href);
    return;
  }
  if (regiao?.classList.contains("visivel")) esconder();
  else mostrar();
});

document.addEventListener("click", () => {
  if (regiao?.classList.contains("visivel")) esconder();
});

const [linha1, linha2] = ESC.console;
console.log(`%c${linha1}%c\n${linha2}`, `color:${tokens.cores.claro.destaque};font-weight:bold`, "");
