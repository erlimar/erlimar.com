/**
 * Lista única dos pré-requisitos da máquina de trabalho (mudança
 * preparar-maquina). Lida por `npm run ambiente` (tools/ambiente.ts),
 * conferida contra docs/maquina.md e contra os pacotes apt de
 * tools/preparar-maquina.sh pelos testes de unidade.
 */

export type Papel = "site" | "marca" | "agente";
export const PAPEIS: readonly Papel[] = ["site", "marca", "agente"];

export type Obrigatoriedade = "obrigatório" | "recomendado";

export type Deteccao =
  /** Um comando no PATH; com `versao`, a saída de `args` é lida por `padrao` e comparada com `minima`. */
  | { tipo: "comando"; comando: string; versao?: { args: string[]; padrao: RegExp; minima: string } }
  /** O Node em uso, com o mesmo major do `.nvmrc`. */
  | { tipo: "node" }
  /** Um arquivo relativo à raiz do repositório. */
  | { tipo: "arquivo"; caminho: string }
  /** O executável do Chromium baixado pelo Playwright instalado em `pasta`. */
  | { tipo: "chromium"; pasta: string; pacote: string };

export type Instalacao =
  | { tipo: "apt"; pacote: string }
  | { tipo: "comando"; comando: string }
  | { tipo: "manual"; texto: string; link: string };

export type Requisito = {
  id: string;
  /** Nome como aparece na saída e em docs/maquina.md. */
  nome: string;
  papeis: Partial<Record<Papel, Obrigatoriedade>>;
  motivo: string;
  deteccao: Deteccao;
  instalacao: Instalacao;
};

const TODOS = { site: "obrigatório", marca: "obrigatório", agente: "obrigatório" } as const;

export const REQUISITOS: readonly Requisito[] = [
  {
    id: "git",
    nome: "git",
    papeis: TODOS,
    motivo: "clonar o repositório e versionar as mudanças",
    deteccao: { tipo: "comando", comando: "git" },
    instalacao: { tipo: "apt", pacote: "git" },
  },
  {
    id: "curl",
    nome: "curl",
    papeis: TODOS,
    motivo: "baixar o instalador do nvm e da CLI do OpenSpec",
    deteccao: { tipo: "comando", comando: "curl" },
    instalacao: { tipo: "apt", pacote: "curl" },
  },
  {
    id: "node",
    nome: "Node.js",
    papeis: TODOS,
    motivo: "rodar o Astro, as ferramentas de tools/ e os scripts da marca (svgo e Playwright)",
    deteccao: { tipo: "node" },
    instalacao: { tipo: "comando", comando: "nvm install  (na raiz do repositório, lê o .nvmrc)" },
  },
  {
    id: "npm",
    nome: "npm",
    papeis: TODOS,
    motivo: "instalar as dependências e rodar os scripts do package.json",
    deteccao: { tipo: "comando", comando: "npm" },
    instalacao: { tipo: "comando", comando: "vem com o Node.js (nvm install)" },
  },
  {
    id: "dependencias-site",
    nome: "dependências do site",
    papeis: { site: "obrigatório", agente: "obrigatório" },
    motivo: "Astro, Playwright e as demais dependências Node do site",
    deteccao: { tipo: "arquivo", caminho: "node_modules/.bin/astro" },
    instalacao: { tipo: "comando", comando: "npm ci" },
  },
  {
    id: "chromium-site",
    nome: "Chromium do Playwright (site)",
    papeis: { site: "obrigatório", agente: "obrigatório" },
    motivo: "capturar as prévias dos artigos, rodar os testes de navegador e o Lighthouse",
    deteccao: { tipo: "chromium", pasta: ".", pacote: "@playwright/test" },
    instalacao: { tipo: "comando", comando: "npx playwright install --with-deps chromium" },
  },
  {
    id: "dependencias-marca",
    nome: "dependências da marca",
    papeis: { marca: "obrigatório", agente: "obrigatório" },
    motivo: "svgo e Playwright usados pelo gerador da marca",
    deteccao: { tipo: "arquivo", caminho: "brand/node_modules/.bin/svgo" },
    instalacao: { tipo: "comando", comando: "npm run brand:setup" },
  },
  {
    id: "chromium-marca",
    nome: "Chromium do Playwright (marca)",
    papeis: { marca: "obrigatório", agente: "obrigatório" },
    motivo: "gerar imagens da marca a partir de HTML (Open Graph, banners, estudos) e conferir o favicon",
    deteccao: { tipo: "chromium", pasta: "brand", pacote: "playwright" },
    instalacao: { tipo: "comando", comando: "npm run brand:setup && npx --prefix brand playwright install-deps chromium" },
  },
  {
    id: "python",
    nome: "Python 3.11+",
    papeis: { marca: "obrigatório", agente: "obrigatório" },
    motivo: "executar o gerador da marca (brand/src/build.py)",
    deteccao: {
      tipo: "comando",
      comando: "python3",
      versao: { args: ["--version"], padrao: /Python (\d+\.\d+(?:\.\d+)?)/, minima: "3.11" },
    },
    instalacao: { tipo: "apt", pacote: "python3" },
  },
  {
    id: "rsvg-convert",
    nome: "librsvg2-bin",
    papeis: { marca: "obrigatório", agente: "obrigatório" },
    motivo: "converter SVG em PNG e PDF (rsvg-convert)",
    deteccao: { tipo: "comando", comando: "rsvg-convert" },
    instalacao: { tipo: "apt", pacote: "librsvg2-bin" },
  },
  {
    id: "imagemagick",
    nome: "ImageMagick 7",
    papeis: { marca: "obrigatório", agente: "obrigatório" },
    motivo: "gerar o favicon.ico, compor, comparar e analisar imagens (magick)",
    deteccao: {
      tipo: "comando",
      comando: "magick",
      versao: { args: ["-version"], padrao: /ImageMagick (\d+\.\d+\.\d+)/, minima: "7" },
    },
    instalacao: { tipo: "apt", pacote: "imagemagick" },
  },
  {
    id: "poppler-utils",
    nome: "poppler-utils",
    papeis: { agente: "obrigatório" },
    motivo: "ver PDFs página a página e ler suas informações (pdftoppm, pdfinfo)",
    deteccao: { tipo: "comando", comando: "pdftoppm" },
    instalacao: { tipo: "apt", pacote: "poppler-utils" },
  },
  {
    id: "jq",
    nome: "jq",
    papeis: { agente: "obrigatório" },
    motivo: "ler e filtrar JSON no terminal, como a saída da CLI do OpenSpec",
    deteccao: { tipo: "comando", comando: "jq" },
    instalacao: { tipo: "apt", pacote: "jq" },
  },
  {
    id: "openspec",
    nome: "CLI do OpenSpec",
    papeis: { agente: "obrigatório" },
    motivo: "propor, implementar e arquivar mudanças em openspec/",
    deteccao: { tipo: "comando", comando: "openspec" },
    instalacao: {
      tipo: "manual",
      texto: "instalador standalone indicado na documentação oficial",
      link: "https://openspec.dev/docs/installation",
    },
  },
  {
    id: "claude",
    nome: "Claude Code",
    papeis: { agente: "recomendado" },
    motivo: "o agente de IA usado no projeto; outro agente compatível com as skills do OpenSpec também serve",
    deteccao: { tipo: "comando", comando: "claude" },
    instalacao: {
      tipo: "manual",
      texto: "instalador nativo indicado na documentação oficial, depois faça login",
      link: "https://code.claude.com/docs/en/setup",
    },
  },
];

/** Texto curto de como instalar um requisito. */
export function comoInstalar(r: Requisito): string {
  const i = r.instalacao;
  if (i.tipo === "apt") return `sudo apt install ${i.pacote}`;
  if (i.tipo === "comando") return i.comando;
  return `${i.texto}: ${i.link}`;
}

/** Pacotes apt da lista, na ordem em que aparecem. */
export function pacotesApt(lista: readonly Requisito[] = REQUISITOS): string[] {
  return lista.flatMap((r) => (r.instalacao.tipo === "apt" ? [r.instalacao.pacote] : []));
}
