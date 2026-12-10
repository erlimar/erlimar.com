/** Formatação de datas e do tempo de leitura em pt-BR. */
const DATA = new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" });
const MES_ANO = new Intl.DateTimeFormat("pt-BR", { month: "long", year: "numeric", timeZone: "UTC" });

export const dataPorExtenso = (d: Date): string => DATA.format(d);
export const mesAno = (d: Date): string => MES_ANO.format(d);
export const dataIso = (d: Date): string => d.toISOString().slice(0, 10);

/** Minutos de leitura a 200 palavras por minuto, arredondados para cima (design D5). */
export function minutosDeLeitura(markdown: string): number {
  const texto = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/[#>*_`\[\]()-]/g, " ");
  const palavras = texto.split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.ceil(palavras / 200));
}

const SITUACAO: Record<string, string> = { ativo: "Ativo", encerrado: "Encerrado", arquivado: "Arquivado" };
export const nomeSituacao = (s: string): string => SITUACAO[s] ?? s;

/** "desde março de 2019" ou "março de 2019 a junho de 2022". */
export function periodo(inicio: Date, fim?: Date): string {
  return fim ? `${mesAno(inicio)} a ${mesAno(fim)}` : `desde ${mesAno(inicio)}`;
}

/**
 * Rótulo da parte de uma série (spec site/series): "Parte 2" enquanto a
 * série está aberta, "Parte 2 de 5" quando está concluída. É o mesmo texto
 * no artigo, nas listas e na página da série.
 */
export function rotuloDaParte(parte: number, total: number, concluida: boolean): string {
  return concluida ? `Parte ${parte} de ${total}` : `Parte ${parte}`;
}
