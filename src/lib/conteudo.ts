/**
 * Acesso ao conteúdo publicado (design D5). Todas as listas, o RSS, o
 * sitemap e o destaque de /links/ passam por aqui, para que os rascunhos
 * nunca vazem em produção.
 */
import { getCollection, getEntry, type CollectionEntry } from "astro:content";

export type Artigo = CollectionEntry<"artigos">;
export type Projeto = CollectionEntry<"projetos">;

/** Rascunhos aparecem só no servidor de desenvolvimento. */
const mostrarRascunhos = import.meta.env.DEV;

let cacheArtigos: Promise<Artigo[]> | undefined;

async function carregarArtigos(): Promise<Artigo[]> {
  const artigos = await getCollection("artigos", (a) => mostrarRascunhos || !a.data.rascunho);
  for (const a of artigos) {
    for (const ref of a.data.projetos) {
      if (!(await getEntry(ref))) {
        throw new Error(`Artigo "${a.id}": o projeto relacionado "${ref.id}" não existe em src/content/projetos/.`);
      }
    }
  }
  return artigos.sort((x, y) => y.data.publicado.getTime() - x.data.publicado.getTime());
}

/** Artigos publicados, do mais recente para o mais antigo. */
export function artigosPublicados(): Promise<Artigo[]> {
  cacheArtigos ??= carregarArtigos();
  return cacheArtigos;
}

/**
 * Projetos na ordem da lista (spec site/projetos): primeiro os que têm
 * `ordem`, em ordem crescente; depois os demais, do mais recente ao mais antigo.
 */
export async function projetosOrdenados(): Promise<Projeto[]> {
  const projetos = await getCollection("projetos");
  return projetos.sort((a, b) => {
    const oa = a.data.ordem ?? Infinity;
    const ob = b.data.ordem ?? Infinity;
    if (oa !== ob) return oa - ob;
    return b.data.periodo.inicio.getTime() - a.data.periodo.inicio.getTime();
  });
}

/** Endereço da página de um projeto: a página própria ou /projetos/<id>/. */
export function paginaDoProjeto(p: Projeto): string {
  return p.data.pagina ?? `/projetos/${p.id}/`;
}

/** Artigos publicados que declaram o projeto como relacionado. */
export async function artigosDoProjeto(p: Projeto): Promise<Artigo[]> {
  return (await artigosPublicados()).filter((a) => a.data.projetos.some((r) => r.id === p.id));
}
