/**
 * Coleções de conteúdo (design D5 de fundar-site). Os esquemas validam as
 * fichas no build: uma ficha inválida falha o build apontando o arquivo.
 */
import { defineCollection, reference } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";
import { SLUGS_TEMAS } from "./config/site";

const artigos = defineCollection({
  loader: glob({ base: "./src/content/artigos", pattern: "*/index.md", generateId: ({ entry }) => entry.split("/")[0]! }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string().min(1),
      resumo: z.string().min(1),
      publicado: z.coerce.date(),
      atualizado: z.coerce.date().optional(),
      tema: z.enum(SLUGS_TEMAS, {
        error: () => `tema inválido; use um destes: ${SLUGS_TEMAS.join(", ")}`,
      }),
      rascunho: z.boolean().default(false),
      imagem: image().optional(),
      projetos: z.array(reference("projetos")).default([]),
      serie: z
        .object({
          id: reference("series"),
          parte: z.number().int().positive({ error: "a parte da série deve ser um inteiro positivo" }),
        })
        .optional(),
    }),
});

/** Séries de artigos (spec site/series, design D1 de apresentar-series). */
const series = defineCollection({
  loader: glob({ base: "./src/content/series", pattern: "*.md" }),
  schema: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(1),
    concluida: z.boolean().default(false),
  }),
});

export const SITUACOES = ["ativo", "encerrado", "arquivado"] as const;

const projetos = defineCollection({
  loader: glob({ base: "./src/content/projetos", pattern: "*/index.md", generateId: ({ entry }) => entry.split("/")[0]! }),
  schema: ({ image }) =>
    z.object({
      titulo: z.string().min(1),
      resumo: z.string().min(1),
      periodo: z.object({
        inicio: z.coerce.date(),
        fim: z.coerce.date().optional(),
      }),
      papel: z.string().min(1),
      situacao: z.enum(SITUACOES, {
        error: () => `situação inválida; use um destes: ${SITUACOES.join(", ")}`,
      }),
      tecnologias: z.array(z.string()).default([]),
      site: z.url().optional(),
      codigo: z.url().optional(),
      card: image().optional(),
      banner: image().optional(),
      ordem: z.number().int().optional(),
      pagina: z.string().regex(/^\/.*\/$/, "a página própria deve começar e terminar com /").optional(),
    }),
});

const paginas = defineCollection({
  loader: glob({ base: "./src/content/paginas", pattern: "*.md" }),
  schema: z.object({
    titulo: z.string().min(1),
    descricao: z.string().min(1),
    atualizado: z.coerce.date().optional(),
  }),
});

/** O guia da marca, lido direto de brand/guia/ (design D3). */
const guia = defineCollection({
  loader: glob({ base: "./brand/guia", pattern: "{conceito,aplicacao,downloads,licenca}.md" }),
});

export const collections = { artigos, projetos, paginas, guia, series };
