/**
 * Monta caminhos internos respeitando o prefixo do site (`base` do Astro),
 * usado na prévia do GitHub Pages (design D10). Todo link interno passa aqui.
 */
const BASE = import.meta.env.BASE_URL.replace(/\/+$/, "");

export function caminho(destino: string): string {
  if (/^[a-z]+:/i.test(destino) || destino.startsWith("#")) return destino;
  const limpo = destino.startsWith("/") ? destino : `/${destino}`;
  return `${BASE}${limpo}`;
}

/** Caminho atual sem o prefixo, para comparar com rotas do site. */
export function semBase(pathname: string): string {
  return BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || "/" : pathname;
}
