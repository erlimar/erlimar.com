# Proposta: apresentar séries de artigos

## Why

O autor começou a série "Como penso engenharia de software em 2026". A parte 1, "Infraestrutura é requisito desde o primeiro dia", já está publicada, mas o site só sabe que ela é do tema Infra e Operação. Hoje o leitor só descobre que o artigo faz parte de uma série se ler o texto, e não tem como achar as outras partes, nem em ordem. A série é aberta: o número e a ordem das próximas partes não são conhecidos, e ela termina com um artigo que consolida as anteriores.

## What Changes

- **Série como conteúdo:** cada série passa a ser um arquivo no repositório, com título e descrição, validado no build como artigos e projetos.
- **Artigo ligado à série:** a ficha do artigo pode indicar a série e o número da parte. O build falha se a série não existir ou se duas partes publicadas da mesma série tiverem o mesmo número.
- **No artigo:**
  - no topo, a indicação da série e da parte, com link para a página da série;
  - no fim, a lista das partes publicadas em ordem, com a parte atual marcada e o link para a parte seguinte, quando existir.
- **Total de partes só quando a série terminar.** Enquanto a série está aberta, o site mostra "Parte 1", e não "Parte 1 de N". Quando o autor marca a série como concluída, passa a mostrar "Parte X de N".
- **Página da série** em `/series/<série>/`, com a descrição e as partes publicadas em ordem. Como os temas, ela só existe quando a série tem ao menos uma parte publicada.
- **Nas listas de artigos** (início, `/artigos/` e temas), uma indicação discreta da série e da parte.
- **Dados estruturados:** o `BlogPosting` de cada parte indica a série a que pertence.
- **Conteúdo:** a série "Como penso engenharia de software em 2026" é criada, com descrição aprovada pelo autor, e o artigo já publicado passa a ser a parte 1.
- **Documentação:** `docs/conteudo.md` ganha a seção de séries.

## Capabilities

### New Capabilities

- `site/series`: séries de artigos. Cobre o arquivo da série, a ligação do artigo à série e à parte, a apresentação no artigo e nas listas, a página da série e a regra do total de partes só em séries concluídas.

### Modified Capabilities

- `site/paginas`: o mapa de páginas passa a incluir `/series/<série>/`.
- `site/seo-e-compartilhamento`: os dados estruturados do artigo passam a indicar a série.

## Impact

- **Conteúdo:** uma nova coleção `series` (`src/content/series/`), um campo opcional `serie` na ficha dos artigos e a ficha do artigo da parte 1.
- **Código:** a página do artigo, o item da lista de artigos, uma nova rota `src/pages/series/[serie].astro`, o JSON-LD do artigo, o mapa de páginas em `tools/verificar.ts` e o site de teste (`tests/fixtures`).
- **Testes:** novos testes de navegador e de build para séries.
- **Sem dependências novas.** Nenhuma mudança no que já existe para artigos sem série.
