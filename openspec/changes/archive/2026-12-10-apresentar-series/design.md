# Design: apresentar séries de artigos

## Context

Hoje os artigos vivem na coleção `artigos` (`src/content.config.ts`), e `src/lib/conteudo.ts` filtra os rascunhos e valida as referências a projetos, com cache. A página `src/pages/artigos/[slug].astro` monta o cabeçalho (tema, título, metadados), o texto, a licença, a navegação "anterior/seguinte" por data e "Mais sobre <tema>". `ItemArtigo.astro` é o item usado em todas as listas. O JSON-LD sai de `postagem()`, em `src/lib/seo.ts`. A verificação do mapa de páginas está em `tools/verificar.ts` (`MAPA`). Os testes de navegador rodam sobre um site de teste montado com as fixtures de `tests/fixtures/content`.

## Goals / Non-Goals

**Goals:**
- Representar uma série com o mínimo de dados que o autor precisa manter: título, descrição e, no fim, "concluída".
- Calcular tudo o mais (partes publicadas, total, parte seguinte) a partir dos artigos, para não haver números escritos à mão que fiquem desatualizados.
- Não mudar nada para artigos sem série.

**Non-Goals:**
- Uma página que lista todas as séries (`/series/`). Com uma série só, ela seria vazia de sentido; fica para quando houver mais de uma.
- Feed RSS por série.
- Imagem de prévia própria para a página da série: ela usa a imagem padrão do site, como as páginas de tema.
- Mudar a ordem das listas ou a navegação "anterior/seguinte" por data.

## Decisions

### D1. Série como coleção de conteúdo, não como lista no código

Cada série é um arquivo `src/content/series/<slug>.md`, com `titulo`, `descricao` e `concluida` (padrão `false`). O corpo do Markdown fica livre, para uma apresentação mais longa no futuro, mas não é usado agora.

- **Por que:** segue o padrão do site, em que conteúdo é arquivo e o build valida. O autor edita a descrição sem tocar em código.
- **Alternativa:** declarar as séries em `src/config/site.ts`, como os temas. Os temas são fixos, os cinco pilares; as séries vão crescer com o tempo, e por isso ficam no conteúdo.

### D2. Ligação no artigo: `serie: { id, parte }`

O artigo ganha o campo opcional `serie`, com `id` (uma referência à coleção `series`) e `parte` (um inteiro positivo).

- **Por que:** um objeto deixa claro que os dois andam juntos. Não dá para ter parte sem série.
- **Alternativa:** dois campos soltos (`serie`, `parte`). Isso permitiria um sem o outro, e exigiria uma validação extra.

### D3. Validação no carregamento dos artigos

`carregarArtigos()` já valida os projetos. A validação das séries entra ali mesmo:
- a série referenciada precisa existir;
- não pode haver duas partes publicadas com o mesmo número na mesma série.

A checagem de duplicidade considera só os artigos publicados. No `npm run dev`, em que os rascunhos aparecem, ela considera também os rascunhos, para o autor ver o conflito antes de publicar.

### D4. Funções de série em `src/lib/conteudo.ts`

- `partesDaSerie(id)`: as partes publicadas, em ordem de parte.
- `seriesPublicadas()`: as séries com ao menos uma parte publicada.

Tudo deriva de `artigosPublicados()`, o que já garante que os rascunhos ficam de fora (spec "Só partes publicadas contam"). Um rótulo único, `rotuloDaParte(serie, parte, total)`, gera "Parte 2" ou "Parte 2 de 5" conforme a série esteja concluída. Ele é usado no artigo, nas listas e na página da série, para que o texto seja igual em todos os lugares.

### D5. Apresentação

- **Topo do artigo:** uma linha acima do título, no lugar e no estilo do tema atual: "Série <nome> · Parte 1", com o nome levando a `/series/<slug>/`. O tema continua visível.
- **Fim do artigo:** um bloco "Nesta série" entre a licença e "Anterior/Seguinte". Ele traz a lista numerada das partes, com a atual marcada por `aria-current="page"` e sem link, e o link "Próxima parte", quando ela existe. Se a série tem uma parte só, o bloco mostra só a descrição curta e o link da página da série, sem lista de um item.
- **Listas:** `ItemArtigo` ganha uma linha discreta com "<nome da série> · Parte 1", no mesmo estilo dos metadados.
- **Página da série:** um layout igual ao das páginas de tema (título, descrição, lista com `ItemArtigo`), em ordem de parte.

### D6. JSON-LD com `isPartOf`

O `BlogPosting` ganha `isPartOf: { "@type": "CreativeWorkSeries", name, url }`. `CreativeWorkSeries` é o tipo do schema.org para trabalhos publicados em sequência, e `isPartOf` é aceito em `CreativeWork`. A página da série publica um `CollectionPage` simples, com `name`, `description` e `url`.

### D7. Mapa de páginas e testes

- `MAPA` em `tools/verificar.ts` aceita `^/series/[a-z0-9-]+/$`.
- As fixtures ganham uma série com duas partes publicadas e uma terceira em rascunho, além de um artigo sem série. Isso cobre os cenários das specs sem depender do conteúdo real.

## Risks / Trade-offs

- **[A série muda de nome depois de publicada]**: o slug do arquivo vira a URL. Mitigação: o título pode mudar à vontade sem mudar o slug. Mudar o slug exige um redirecionamento, o mesmo cuidado de hoje com artigos.
- **[A parte 2 é publicada antes de o autor decidir a ordem final]**: os números são do autor e podem ser trocados. A validação só barra números repetidos. Mitigação: nenhuma página mostra o total enquanto a série está aberta, então renumerar não deixa "Parte 2 de 3" errado em lugar nenhum.
- **[Bloco "Nesta série" com uma parte só parece vazio]**: resolvido em D5, mostrando a descrição e o link da série em vez de uma lista de um item.

## Migration Plan

1. Criar a coleção e a série "Como penso engenharia de software em 2026", com descrição aprovada pelo autor.
2. Adicionar `serie: { id: como-penso-engenharia-de-software-em-2026, parte: 1 }` ao artigo publicado.
3. Publicar pelo fluxo normal: o CI roda as verificações e os testes antes da implantação.
4. Para desfazer, basta reverter o commit; nenhuma URL existente muda.

## Open Questions

- O texto da descrição da série, que o autor aprova na implementação.
