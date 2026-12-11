<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="brand/dist/logo/erlimar-completa-fundo-escuro.svg">
    <img src="brand/dist/logo/erlimar-completa-principal.svg" alt="Erlimar: o letreiro ERLIMAR com um joão-de-barro de pé formando o A" width="360">
  </picture>
</p>

<p align="center"><strong>Do código à produção.</strong></p>

# erlimar.com

O site pessoal e o blog técnico de **Erlimar Silva Campos**. Aqui escrevo sobre software de ponta a ponta: código, arquitetura, infraestrutura, liderança de times e a jornada de fundar a [Hibex Solutions](https://hibex.co).

**Site:** [erlimar.com](https://erlimar.com)

Este repositório é o site inteiro: o código, o conteúdo e a marca. Não há CMS nem servidor. Cada artigo é um arquivo Markdown, e um push na `main` gera o site estático e o publica no GitHub Pages. Tanto o site quanto a marca foram construídos do zero com IA, guiados por especificações do [OpenSpec](https://github.com/Fission-AI/OpenSpec) que estão em [`openspec/`](openspec/).

## Stack

- [Astro](https://astro.build), em modo estático, com TypeScript estrito;
- a marca gerada por código em [`brand/`](brand/), da qual o site lê cores, fontes, ícones e imagens no build;
- GitHub Actions e GitHub Pages para publicação.

## Como rodar

Pré-requisitos: Node.js 26 (LTS) e npm. Os detalhes, inclusive o que é preciso para a marca e para o agente de IA e como preparar uma máquina nova, estão no [CONTRIBUTING](CONTRIBUTING.md#pré-requisitos).

```bash
npm ci
npm run dev      # servidor local em http://localhost:4321
npm run build    # gera o site em dist/
npm run preview  # serve o dist/ gerado
```

## Como publicar

Um artigo é uma pasta em `src/content/artigos/` com um `index.md` e as imagens dele:

```markdown
---
titulo: Deploy sem medo
resumo: O que mudou quando passamos a publicar várias vezes por dia.
publicado: 2027-01-15
tema: infra-e-operacao
---

Texto do artigo.
```

Um projeto é uma pasta em `src/content/projetos/` com a ficha e o depoimento em três seções: "Do que se tratou", "Os desafios" e "O que aprendi". Com `rascunho: true`, o artigo só aparece em `npm run dev` e no build de rascunhos, que nunca é publicado.

Artigos novos e atualizações relevantes são escritos com o agente de IA, numa change do OpenSpec com pauta, pesquisa, spec e aprovação: o processo, a prévia e o PDF do rascunho estão em [`docs/artigos.md`](docs/artigos.md).

Rode `npm run check` para validar as fichas, os links e a acessibilidade, e faça o push na `main`: o GitHub Actions roda a mesma verificação, gera o site e o publica. Ele também reconstrói o site todo dia, para trazer os vídeos novos do canal. Os detalhes do deploy e da prévia estão no [CONTRIBUTING](CONTRIBUTING.md#publicação). Todos os campos, com exemplos, estão em [`docs/conteudo.md`](docs/conteudo.md).

## Como o site usa a marca

O site não guarda cópias dos valores da marca. A cada `npm run dev` ou `npm run build`, o script [`tools/marca.ts`](tools/marca.ts) lê `brand/` e gera, em pastas ignoradas pelo git:

- `src/styles/tokens.css`: as cores dos temas claro e escuro e as famílias tipográficas, a partir de `brand/tokens/tokens.json`;
- `src/styles/fontes/`: as fontes em WOFF2, recortadas para os caracteres usados em pt-BR;
- `public/`: os favicons, os ícones e o manifesto, e em `public/marca/arquivos/` os arquivos de download da página `/marca`.

Para mudar uma cor ou um ícone, altere a marca (veja [`brand/README.md`](brand/README.md)) e reconstrua o site.

## Estrutura

```
src/
  content/    artigos, projetos e textos das páginas (Markdown)
  config/     valores únicos do site: URL, canais de contato e temas
  pages/      rotas do site
  layouts/  components/  styles/  scripts/
tools/        scripts de build
tests/        testes automáticos
docs/         documentação de manutenção
brand/        a marca: gerador, tokens, fontes, arquivos e guia
openspec/     especificações e histórico das mudanças
```

## Licenças

Este repositório é público, mas nem tudo nele tem a mesma licença:

| O quê | Onde | Licença |
|---|---|---|
| Código do site | tudo fora de `src/content/` e de `brand/` | [MIT](LICENSE) |
| Conteúdo: artigos, projetos, páginas e suas imagens | `src/content/` | [CC BY-NC-ND 4.0](LICENSE-CONTENT) |
| Marca: símbolo, letreiro, gerador, arquivos e guia | `brand/` (exceto `brand/fonts/`) | Todos os direitos reservados ([licença da marca](brand/guia/licenca.md)) |
| Fontes Geist, Newsreader e Geist Mono | `brand/fonts/` | [SIL Open Font License 1.1](brand/fonts/) |

Em resumo: você pode reaproveitar o código do site à vontade. Os textos podem ser compartilhados citando o autor, sem uso comercial e sem modificações. A marca não pode ser usada para identificar outro projeto. O gerador em `brand/src/` contém o desenho da marca, por isso ele também é reservado, mesmo sendo código.
