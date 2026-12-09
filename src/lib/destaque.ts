/** O conteúdo mais recente entre artigos e vídeos, para /links/ (spec site/paginas). */
export type ItemDestaque = { tipo: "artigo" | "video"; titulo: string; url: string; data: Date };

export function maisRecente(itens: ItemDestaque[]): ItemDestaque | undefined {
  return [...itens].sort((a, b) => b.data.getTime() - a.data.getTime())[0];
}
