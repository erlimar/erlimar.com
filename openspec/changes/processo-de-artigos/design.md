# Design: processo de artigos

## Context

Ver `proposal.md` para a motivação. O estado atual que importa:

- O filtro de rascunhos está em `src/lib/conteudo.ts` (`mostrarRascunhos = import.meta.env.DEV`), e listas, temas, séries, RSS, sitemap e `/links/` passam por ele. `tools/previas.ts --rascunhos` já gera a imagem de prévia de rascunhos.
- O build já aceita variáveis de ambiente: `SITE_PREVIA` (coloca `noindex` em tudo e bloqueia o `robots.txt`) e `SITE_BASE` (prefixo de caminho).
- `tools/verificar.ts` confere o HTML gerado em `dist/`. Os testes de navegador servem o site com `tests/apoio/site-de-teste.ts`, que imita o GitHub Pages.
- O OpenSpec 2.3 aceita schemas próprios do projeto em `openspec/schemas/<nome>/`, com os comandos `openspec schema` ainda marcados como experimentais.
- Esta change depende de `preparar-maquina`: o Chromium do Playwright e o `poppler-utils` passam a ser conferidos pelo `npm run ambiente`.

## Goals / Non-Goals

**Goals:**

- Um processo editorial que o agente siga sozinho a partir do schema e do guia, com as aprovações do autor nos pontos certos.
- Ver o rascunho como no site e em PDF sem nenhum caminho que leve o rascunho ao deploy.

**Non-Goals:**

- Publicar prévias em qualquer plataforma (GitHub Pages, Drive ou outra). O PDF fica na máquina, e o agente o envia na sessão.
- Agendar publicações ou publicar várias vezes por dia de forma automática.
- Mudar a aparência dos artigos publicados, além da faixa de rascunho e de um eventual ajuste para impressão.
- Specs para páginas fixas ou projetos. O processo vale só para artigos.

## Decisions

### D1. Schema próprio `artigo`

`openspec/schemas/artigo/` nasce de um `openspec schema fork spec-driven artigo` e é ajustado para quatro artefatos:

```
pauta (pauta.md) --> pesquisa (pesquisa.md) --> specs (specs/conteudo/artigos/<slug>/spec.md) --> tarefas (tasks.md)
```

- **pauta:** ideia, tese, público, o que o leitor leva, por que agora, tema, série e parte, slug proposto. A instrução manda o agente parar e pedir a aprovação do autor antes de seguir.
- **pesquisa:** fontes com link, dados e exemplos com a origem de cada um (fonte externa, autor ou repositório) e a lista do que não foi confirmado.
- **specs:** a spec do artigo, no formato normal de delta (`ADDED` para artigo novo, `MODIFIED` para atualização), com requisitos de tese, do que o leitor leva, das afirmações com fonte e dos limites. Não contém o texto.
- **tarefas:** um modelo fixo com escrita (com `rascunho: true`), revisão contra a spec e a pesquisa, prévia e PDF, aprovação do autor com data, publicação e conferência do deploy.

O `apply` acompanha `tasks.md`. A instrução de cada artefato aponta para `docs/artigos.md` e para as regras de voz da spec `conteudo/processo-editorial`. O schema padrão do projeto continua `spec-driven`, e as changes de artigo são criadas com `openspec new change <nome> --schema artigo`.

*Alternativa considerada:* `spec-driven` com regras de artigo no `config.yaml`. Descartada porque o `design.md` não tem papel num artigo e porque as regras por artefato do `config.yaml` valeriam também para as changes de código. Se o schema experimental quebrar numa versão futura do OpenSpec, essa alternativa é o plano B, e as specs dos artigos continuam válidas, porque o formato delas é o padrão.

### D2. Nome das changes e das specs

A change de um artigo novo se chama `artigo-<slug>` e a de atualização `atualiza-<slug>`. A spec fica em `conteudo/artigos/<slug>`, com o mesmo slug da pasta do artigo, o que permite à verificação ligar os dois sem configuração.

### D3. Build de rascunhos

O filtro passa a ser `mostrarRascunhos = import.meta.env.DEV || process.env.SITE_RASCUNHOS === "1"`, num único lugar. O script `npm run rascunhos`:

- roda as prévias com `--rascunhos`;
- gera o site com `SITE_RASCUNHOS=1` e `SITE_PREVIA=1` (o que já garante `noindex` e o `robots.txt` bloqueado) numa pasta própria, `.rascunhos/site/`, definida no `astro.config.mjs` quando `SITE_RASCUNHOS=1`;
- não roda as verificações de publicação, que conferem o `dist/`.

`npm run rascunhos:servir` serve `.rascunhos/site/` com o mesmo servidor dos testes, que imita o GitHub Pages. A pasta `.rascunhos/` inteira vai para o `.gitignore`.

A faixa "RASCUNHO" é um componente do layout do artigo, mostrado quando a ficha tem `rascunho: true`. No build de publicação ela nunca aparece, porque rascunhos não são gerados ali.

*Alternativa considerada:* só usar `npm run dev`. Ele já mostra os rascunhos, mas não é o site gerado (sem as imagens otimizadas finais e com o comportamento do servidor de desenvolvimento), e um PDF tirado dele pode divergir do que vai ao ar.

### D4. PDF do artigo

`npm run pdf -- <slug>` (`tools/pdf.ts`):

1. gera o build de rascunhos, a não ser que receba `--sem-build`;
2. sobe o servidor numa porta livre e abre `/artigos/<slug>/` no Chromium do Playwright, com o tema claro e a mídia de tela, para o PDF ter a aparência do site;
3. salva em `.rascunhos/pdf/<slug>-<AAAA-MM-DD-HHMM>.pdf`, em A4, com fundos, texto selecionável e links clicáveis, e mostra o caminho.

Para o PDF não sair com o menu e o rodapé do site cortados entre páginas, entra uma folha de estilo de impressão mínima (esconder a navegação e evitar quebra dentro de blocos de código, tabelas e imagens). Ela também melhora a impressão do site publicado. O PDF é gerado com a mídia de impressão se essa folha resolver o corte, e com a mídia de tela caso contrário. A escolha final é feita na tarefa de ajuste, com a aprovação do autor sobre um PDF real.

Numa sessão remota, o agente envia o arquivo de `.rascunhos/pdf/` na própria conversa. Com o `poppler-utils`, o agente também pode converter páginas do PDF em imagens para conferir o resultado antes de enviar.

### D5. Verificação "todo artigo publicado tem spec"

Entra em `tools/verificar.ts` uma verificação de fonte (não de HTML): para cada `src/content/artigos/<slug>/index.md` sem `rascunho: true`, deve existir `openspec/specs/conteudo/artigos/<slug>/spec.md` ou `openspec/changes/*/specs/conteudo/artigos/<slug>/spec.md` (fora de `archive/`). A segunda opção cobre o momento da publicação, que vem antes do arquivamento. A verificação roda no `npm run verificar`, portanto no `npm run check` e no deploy.

### D6. Specs retroativas e a spec de estreia

Os dois artigos publicados ganham specs escritas a partir do texto no ar. As exigências que eram do primeiro artigo em `site/conteudo-de-estreia` (números com método declarado e exemplos dos dois lados) saem de lá e vão para a spec dele, e o requisito "Primeiro artigo" passa a só registrar que ele fez parte da estreia, apontando para a spec do artigo. "Diário de bordo" e "Artigo escrito por último" ficam onde estão, porque falam do processo da estreia, e não do artigo.

### D7. Guia e instruções aos agentes

- `docs/artigos.md` é o guia para o autor: como pedir um artigo ou uma atualização, as fases e o que ele aprova em cada uma, como ver o rascunho (dev, build de rascunhos e PDF), a sessão pelo celular, a publicação e o que dispensa change.
- `docs/conteudo.md` continua sendo a referência das fichas, e a seção "Rascunhos" passa a apontar para o guia.
- `AGENTS.md` ganha uma regra curta: artigo novo ou atualização relevante segue `docs/artigos.md` e o schema `artigo`. Assim qualquer agente encontra o processo sem depender de memória.
- O `README.md` ("Como publicar") e o `CONTRIBUTING.md` (fluxo de uma mudança) apontam para o guia.

## Risks / Trade-offs

- [Os comandos de schema do OpenSpec são experimentais] → O schema fica versionado no repositório, `openspec schema validate artigo` entra nas tarefas e o plano B (D1) não invalida nada do que foi escrito.
- [Processo pesado para um artigo curto] → As fases continuam obrigatórias, mas a pauta e a pesquisa podem ser curtas. O guia mostra um exemplo enxuto. Correções pequenas dispensam change.
- [A spec do artigo virar cópia do texto] → A instrução do artefato e a spec do processo proíbem o texto na spec e pedem requisitos verificáveis no texto.
- [O build de rascunhos vazar para o deploy] → A pasta de saída é outra, está no `.gitignore`, o workflow só publica o `dist/`, e um teste de unidade confere que o build de publicação com um rascunho de fixture não gera a página dele.
- [O PDF divergir do site] → O PDF sai do build de rascunhos, o mesmo processo do build de publicação, e a tarefa de ajuste do PDF tem a aprovação do autor.
- [Verificação de spec quebrar o deploy de uma correção pequena] → Ela só olha a existência da spec, e não o conteúdo. Uma correção de digitação num artigo que já tem spec não é afetada.
