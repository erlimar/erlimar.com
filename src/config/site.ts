/**
 * Valores únicos do site. Tudo o que aparece em mais de um lugar e não é
 * conteúdo editorial mora aqui (design D2 de fundar-site).
 */

export const SITE = {
  url: "https://erlimar.com",
  nome: "Erlimar Silva Campos",
  marca: "Erlimar",
  rotulo: "Do código à produção",
  idioma: "pt-BR",
  repositorio: "https://github.com/erlimar/erlimar.com",
} as const;

/**
 * Modo de prévia (design D10): SITE_PREVIA=1 marca todas as páginas com
 * noindex e bloqueia o robots.txt. Só é lido no build.
 */
export const PREVIA = typeof process !== "undefined" && process.env.SITE_PREVIA === "1";

export type Canal = {
  id: "linkedin" | "github" | "youtube";
  nome: string;
  url: string;
};

/** Os únicos canais de contato publicados (spec site/paginas). */
export const CANAIS: readonly Canal[] = [
  { id: "linkedin", nome: "LinkedIn", url: "https://www.linkedin.com/in/erlimar" },
  { id: "github", nome: "GitHub", url: "https://github.com/erlimar" },
  { id: "youtube", nome: "YouTube", url: "https://www.youtube.com/@erlimar" },
] as const;

/** O canal de onde vêm os vídeos (design D7). O ID foi lido da página pública de @erlimar. */
export const CANAL_YOUTUBE = {
  id: "UCbNMjFYsuGLP7n15peO7njw",
  url: "https://www.youtube.com/@erlimar",
} as const;

export const SLUGS_TEMAS = [
  "codigo",
  "arquitetura",
  "infra-e-operacao",
  "times-e-lideranca",
  "jornada-hibex",
] as const;

export type SlugTema = (typeof SLUGS_TEMAS)[number];

export type Tema = {
  slug: SlugTema;
  nome: string;
  descricao: string;
};

/** Os cinco pilares de conteúdo (spec site/artigos, "Temas são os cinco pilares"). */
export const TEMAS: readonly Tema[] = [
  { slug: "codigo", nome: "Código", descricao: "Linguagens, ferramentas e práticas do dia a dia de quem escreve software, com exemplos de projetos reais." },
  { slug: "arquitetura", nome: "Arquitetura", descricao: "Como organizar sistemas que aguentem crescer: decisões, padrões e o custo de cada escolha." },
  { slug: "infra-e-operacao", nome: "Infra e Operação", descricao: "O que acontece depois do deploy: servidores, bancos de dados, backup, monitoramento e segurança em produção." },
  { slug: "times-e-lideranca", nome: "Times e Liderança", descricao: "Como destravar um time de software para que a entrega flua de ponta a ponta: padrões, treinamento e a conversa entre as áreas." },
  { slug: "jornada-hibex", nome: "Jornada Hibex", descricao: "Os bastidores de construir a Hibex Solutions: decisões, erros e aprendizados de fundar uma empresa de software." },
] as const;

export function tema(slug: SlugTema): Tema {
  const t = TEMAS.find((x) => x.slug === slug);
  if (!t) throw new Error(`Tema desconhecido: ${slug}`);
  return t;
}

/**
 * Textos dos detalhes do "esc", exatamente como em brand/guia/esc.md
 * (spec site/detalhes-esc, "Textos vêm do guia"; conferidos por teste).
 */
export const ESC = {
  nota: "e·s·c — Erlimar Silva Campos.",
  titulo404: "Página não encontrada.",
  instrucao404: "Aperte Esc para voltar ao início.",
  link404: "Voltar ao início",
  console: [
    "e·s·c — Erlimar Silva Campos",
    "erlimar.com · do código à produção. O código deste site é aberto: github.com/erlimar/erlimar.com",
  ],
  duracaoNotaMs: 4000,
} as const;
