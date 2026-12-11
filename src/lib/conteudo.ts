/**
 * Acesso ao conteúdo publicado (design D5). Todas as listas, o RSS, o
 * sitemap e o destaque de /links/ passam por aqui, para que os rascunhos
 * nunca vazem em produção.
 */
import { getCollection, getEntry, type CollectionEntry } from "astro:content";
import { rotuloDaParte } from "./formato";

export type Artigo = CollectionEntry<"artigos">;
export type Projeto = CollectionEntry<"projetos">;
export type Serie = CollectionEntry<"series">;

/**
 * Rascunhos aparecem no servidor de desenvolvimento e no build de rascunhos
 * (SITE_RASCUNHOS=1, design D3 de processo-de-artigos), que gera em
 * .rascunhos/site/ e nunca é publicado. Este é o único lugar da decisão.
 */
export const mostrarRascunhos =
  import.meta.env.DEV || (typeof process !== "undefined" && process.env.SITE_RASCUNHOS === "1");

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
  await validarSeries(artigos);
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

/**
 * Valida as séries dos artigos carregados (design D3 de apresentar-series):
 * a série precisa existir, e duas partes da mesma série não podem ter o
 * mesmo número. Considera os artigos carregados: no build, só os publicados;
 * no servidor de desenvolvimento e no build de rascunhos, também os rascunhos.
 */
async function validarSeries(artigos: Artigo[]): Promise<void> {
  const partes = new Map<string, Artigo>();
  for (const a of artigos) {
    const s = a.data.serie;
    if (!s) continue;
    if (!(await getEntry(s.id))) {
      throw new Error(`Artigo "${a.id}": a série "${s.id.id}" não existe em src/content/series/.`);
    }
    const chave = `${s.id.id}#${s.parte}`;
    const outro = partes.get(chave);
    if (outro) {
      throw new Error(`Artigos "${outro.id}" e "${a.id}": os dois são a parte ${s.parte} da série "${s.id.id}".`);
    }
    partes.set(chave, a);
  }
}

/** Uma série com as suas partes publicadas, em ordem de parte. */
export type SerieComPartes = { serie: Serie; partes: Artigo[] };

/** Partes publicadas de uma série, em ordem de parte. */
export async function partesDaSerie(id: string): Promise<Artigo[]> {
  return (await artigosPublicados())
    .filter((a) => a.data.serie?.id.id === id)
    .sort((x, y) => x.data.serie!.parte - y.data.serie!.parte);
}

/** Séries com ao menos uma parte publicada (as que têm página). */
export async function seriesPublicadas(): Promise<SerieComPartes[]> {
  const lista: SerieComPartes[] = [];
  for (const serie of await getCollection("series")) {
    const partes = await partesDaSerie(serie.id);
    if (partes.length > 0) lista.push({ serie, partes });
  }
  return lista;
}

/**
 * Dados da série de um artigo, para o topo, o fim e as listas: a série, as
 * partes publicadas e o rótulo ("Parte 2" ou "Parte 2 de 5").
 */
export async function serieDoArtigo(a: Artigo): Promise<(SerieComPartes & { rotulo: string; parte: number }) | undefined> {
  const ref = a.data.serie;
  if (!ref) return undefined;
  const serie = (await getEntry(ref.id))!;
  const partes = await partesDaSerie(serie.id);
  return { serie, partes, parte: ref.parte, rotulo: rotuloDaParte(ref.parte, partes.length, serie.data.concluida) };
}
