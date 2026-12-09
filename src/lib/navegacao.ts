/** Itens da navegação principal (spec site/fundacao, "Layout e navegação comuns"). */
export type Item = { rotulo: string; href: string };

export function itensNavegacao(tem: { artigos: boolean; videos: boolean }): Item[] {
  return [
    ...(tem.artigos ? [{ rotulo: "Artigos", href: "/artigos/" }] : []),
    { rotulo: "Projetos", href: "/projetos/" },
    ...(tem.videos ? [{ rotulo: "Vídeos", href: "/videos/" }] : []),
    { rotulo: "Sobre", href: "/sobre/" },
  ];
}

/** Item ativo: a rota atual é o próprio item ou está dentro dele. */
export function ativo(item: Item, rota: string): boolean {
  return rota === item.href || rota.startsWith(item.href);
}
