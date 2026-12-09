# Design: fundação do site erlimar.com

## Contexto

A motivação e o escopo estão na proposta. As specs de `site/*` dizem o que o site faz. Aqui ficam só as escolhas de como fazer.

O ponto de partida:

- **O site antigo** é descartável inteiro: `src/`, Parcel 1, Stylus, yarn, `README.md` e `LICENSE`.
- **A marca já entrega** tudo o que o site consome:
  - `brand/tokens/tokens.json`: cores dos dois temas, cores de código e tipografia;
  - `brand/fonts/`: Geist, Newsreader e Geist Mono, em TTF variável, com OFL;
  - `brand/dist/icons/`: favicons, ícones de PWA e `site.webmanifest`;
  - `brand/dist/social/og-modelo.html`: o modelo de prévia 1200×630, com `{{TITULO}}` e `{{TEMA}}` e a função `ajustar()`, que reduz o título;
  - `brand/guia/`: o conteúdo de `/marca`, com links relativos para `../dist/` e `../tokens/`;
  - `brand/guia/esc.md`: os textos e o comportamento dos detalhes do "esc".
- **Restrições do GitHub Pages:** só arquivos estáticos, sem cabeçalhos HTTP próprios e sem redirecionamento no servidor, a não ser `/caminho` → `/caminho/` para pastas e HTTP → HTTPS. Um repositório de projeto sem domínio próprio é servido em `erlimar.github.io/erlimar.com/`, ou seja, com prefixo de caminho.
- **Ferramentas:** a máquina de trabalho já tem Node, npm, Python 3 e o Playwright com Chromium, instalados para a marca.

## Objetivos e não objetivos

**Objetivos**
- Um build só (`npm run build`) que lê a marca e o conteúdo e gera o site completo. Uma verificação só (`npm run check`) que cobre os cenários testáveis das specs.
- Conteúdo novo (artigo, projeto) entra com um arquivo, sem tocar em código.
- Nenhum valor da marca copiado à mão para o site: tudo é lido de `brand/` no build.
- Um site leve: HTML pronto, CSS pequeno e JavaScript só para tema, menu e "esc".

**Não objetivos**
- Framework de interface (React, Vue, Svelte). Não há interatividade que justifique.
- Sistema de comentários, busca ou newsletter.
- Otimizar o build para centenas de artigos. O volume esperado é baixo por anos.

## Decisões

### D1. Astro em modo estático, com npm e TypeScript

O site é feito em **Astro**, na versão estável mais recente na hora da implementação, travada no `package-lock.json`, com saída estática, **TypeScript estrito** e **npm**. O Node segue a versão LTS ativa, declarada em `.nvmrc` e em `engines`.

**Por quê:** o Astro gera HTML puro por padrão, tem coleções de conteúdo com validação de esquema, Markdown com Shiki embutido, integrações oficiais de sitemap e RSS e uma action oficial para o GitHub Pages. Ele cumpre "funciona sem JavaScript" sem esforço.

**Alternativas:** Hugo é mais rápido, mas usa templates em Go e não tem o ecossistema Node do Playwright, que já é usado pela marca. Next.js e SvelteKit em modo estático trazem um runtime de JavaScript que o site não precisa. Eleventy é bom, mas não valida esquemas de conteúdo de forma nativa.

### D2. Estrutura do repositório

```
/
+-- brand/                    marca (so leitura nesta mudanca)
+-- src/
|   +-- content/
|   |   +-- artigos/<slug>/index.md    (+ imagens do artigo ao lado)
|   |   +-- projetos/<slug>/index.md   (+ imagens do projeto ao lado)
|   |   +-- paginas/                   inicio.md, sobre.md, hibex.md, agora.md, ...
|   +-- content.config.ts     esquemas das colecoes
|   +-- config/site.ts        canais, temas (pilares), textos fixos, URL do site
|   +-- layouts/  components/  pages/  styles/  scripts/ (JS do navegador)
+-- tools/                    scripts de build (tokens, fontes, previas, videos, verificacoes)
+-- tests/                    testes Playwright dos cenarios das specs
+-- docs/                     dominio.md, conteudo.md
+-- .github/workflows/        deploy.yml
+-- LICENSE  LICENSE-CONTENT  README.md  CONTRIBUTING.md  .nvmrc
```

- **Textos institucionais em `src/content/paginas/`:** o autor revisa os textos como arquivos Markdown, e não dentro de componentes. Isso facilita a aprovação e deixa claro o que é conteúdo (CC BY-NC-ND) e o que é código (MIT).
- **`config/site.ts` concentra os valores únicos:** a URL, os três canais (spec `site/paginas`, "Canais apontam para perfis atuais"), a lista dos cinco temas com slug, nome e descrição, e os textos fixos curtos.
- **Slugs dos temas:** `codigo`, `arquitetura`, `infra-e-operacao`, `times-e-lideranca` e `jornada-hibex`.

### D3. Consumo da marca no build

Uma etapa `tools/marca` roda antes do build do Astro (no script `prebuild` e no início do `dev`). Ela gera arquivos em pastas ignoradas pelo git e nunca escreve em `brand/`.

| Origem | Saída | Como |
|---|---|---|
| `brand/tokens/tokens.json` | `src/styles/tokens.css` | variáveis CSS por tema (`:root[data-tema="claro"]`, `[data-tema="escuro"]`), incluindo as cores de código |
| `brand/fonts/*.ttf` | `public/fontes/*.woff2` | recorte em WOFF2 com o pacote `subset-font` (Node puro), cobrindo latim básico, latim-1, latim estendido A e pontuação geral (`·`, `—`, aspas curvas) |
| `brand/dist/icons/*` | `public/` (raiz) | cópia; a cor de tema do manifesto já vem dos tokens |
| `brand/dist/{logo,print,social,icons}`, `brand/tokens`, `brand/guia/img` | `public/marca/arquivos/...` | cópia, para os downloads de `/marca` |
| `brand/guia/*.md` | coleção `guia` | lida direto de `brand/guia/` por um loader de arquivos, com os links `../dist/` e `../tokens/` reescritos para `/marca/arquivos/` |

**Por quê:** a spec `marca/tokens-visuais` exige que o site leia os tokens da fonte única. Gerar no build, em vez de versionar cópias, impede que os valores se desencontrem. O WOFF2 recortado reduz cerca de 70% do peso das fontes sem perder nenhum caractere do pt-BR.

**Alternativa:** pedir à marca que gere `woff2` e `tokens.css` em `brand/dist/`. Isso deixaria o site mais simples, mas faria a marca saber detalhes do site e exigiria mudar `brand/` nesta mudança. Fica como melhoria possível no futuro.

### D4. Tema sem piscar

- Um script curto **inline no `<head>`**, antes de qualquer CSS, lê `localStorage["tema"]`. Sem escolha guardada, usa `matchMedia("(prefers-color-scheme: dark)")`. Em seguida, aplica `data-tema` no `<html>`.
- O botão de tema é um `<button>` cujo rótulo diz a ação ("Usar tema escuro"). Ao clicar, ele troca `data-tema`, guarda a escolha e atualiza a `<meta name="theme-color">`.
- **Sem JavaScript**, o CSS usa `@media (prefers-color-scheme)` como reserva. O botão começa escondido e só aparece quando o script roda.

**Alternativa:** guardar a escolha em cookie. Isso não ajuda num site estático e criaria um cookie, contra a spec "Sem rastreamento".

### D5. Coleções e validação de conteúdo

- **Coleções:** `artigos`, `projetos`, `paginas` e `guia`, com esquemas Zod em `content.config.ts`.
- **Campos:** os nomes ficam em pt-BR (`titulo`, `resumo`, `publicado`, `atualizado`, `tema`, `rascunho`, `imagem`, `projetos`; e `periodo.inicio`, `periodo.fim`, `papel`, `situacao`, `tecnologias`, `site`, `codigo`, `card`, `banner`, `ordem`, `pagina`).
- **O que o esquema valida:** `tema` e `situacao` são enums, as datas são `Date`, e os `projetos` relacionados são referências à coleção, então um slug inexistente falha o build.
- **O que um plugin remark valida:** imagem sem `alt` falha o build, apontando o arquivo. Em projetos sem `pagina` própria, o plugin exige os três títulos de seção: "Do que se tratou", "Os desafios" e "O que aprendi".
- **Rascunhos:** em produção, um filtro único `publicados()` remove os rascunhos e é usado por todas as listas, pelo RSS, pelo sitemap e pelo destaque de `/links/`. Esse filtro também decide se "Artigos" e as páginas de tema existem (spec `site/artigos`, "Sem páginas vazias").
- **Tempo de leitura:** contagem de palavras dividida por 200 por minuto, arredondada para cima.
- **Código:** Shiki com tema `css-variables`. As variáveis apontam para as cores de código dos tokens, e o tema troca sem JavaScript.

### D6. Imagens de prévia, cards e banners com o modelo da marca

`tools/previas` abre `brand/dist/social/og-modelo.html` no **Chromium do Playwright**, preenche `{{TITULO}}` e `{{TEMA}}`, chama `ajustar()` e captura 1200×630 em PNG, nos temas claro e escuro.

- **Artigos:** título e tema do artigo. A imagem padrão do site já existe em `brand/dist/social/og-padrao-*.png`.
- **Projetos sem imagem própria:** a mesma captura, com o título do projeto e o tema "Projeto". Ela serve de **banner**, de **card** (redimensionada) e de **prévia**. Isso cumpre "Imagens geradas quando faltam" sem criar outro modelo visual.
- **Imagem nos dois temas:** a página mostra a imagem do tema ativo por CSS. Os metadados Open Graph usam a versão clara.
- **Cache:** a chave é um hash de (título, tema, conteúdo do modelo). Assim, só imagens novas ou alteradas são capturadas. O cache fica em `node_modules/.cache/previas` e é preservado no CI com `actions/cache`.

**Alternativa:** Satori (`@vercel/og`), que gera SVG sem navegador. Ela foi descartada porque exigiria reescrever o modelo em JSX, duplicando o desenho da marca, e porque não suporta tudo o que o CSS do modelo usa. O Playwright já é dependência da marca.

### D7. Vídeos pelo feed do canal

- **O feed:** `tools/videos` lê `https://www.youtube.com/feeds/videos.xml?channel_id=<ID>`. O ID do canal `@erlimar` é descoberto uma vez, na implementação, e fica em `config/site.ts`.
- **O que é extraído:** o XML Atom vira uma lista com id, título, data, link e miniatura. As miniaturas são baixadas, convertidas em AVIF ou WebP no tamanho de exibição e servidas pelo site.
- **Cache:** o resultado vai para `node_modules/.cache/videos/` e é preservado no CI com `actions/cache`. Se o feed falhar, o build usa o cache e registra um aviso. Sem cache, gera o site sem vídeos (spec `site/videos`).
- **Limite:** o feed traz só os 15 vídeos mais recentes. A página `/videos/` mostra esses 15 e um link para o canal, onde está o resto.

**Alternativa:** a YouTube Data API, que daria a lista completa e permitiria filtrar Shorts. Ela foi descartada porque exige uma chave guardada como segredo e cota de uso, e o feed resolve o caso.

### D8. Layout, navegação e /links

- **Cabeçalho:**
  - **Marca à esquerda:** uma versão de `brand/dist/logo` em SVG embutido, com as cores trocadas por `currentColor` e pelo petróleo, conforme o tema;
  - **Navegação:** Artigos, Projetos, Vídeos e Sobre;
  - **Botão de tema.**
- **Rodapé:** os canais, Marca, Licenças, o nome com as iniciais (D9) e o rótulo.
- **Celular:** abaixo de uma largura definida pela medida real dos itens, a navegação vira um botão "Menu" que abre uma lista. O menu tem `aria-expanded` e `aria-controls`, fecha com Esc e por clique fora, devolve o foco e se registra como camada aberta (D9).
- **`/links/`:** usa um layout próprio, sem cabeçalho, com o avatar (`brand/dist/social/avatar*.png`), o nome, o rótulo, o destaque e quatro botões de largura total. No fim tem o símbolo, o botão de tema e o mesmo nome com as iniciais. O destaque é o item mais recente entre os artigos publicados e os vídeos. A página leva `noindex`.

### D9. Os detalhes do "esc"

- **Um módulo pequeno, `src/scripts/esc.ts`,** carregado em todas as páginas:
  - um `keydown` em `document`, na fase de bolha;
  - ignora o evento se `defaultPrevented` estiver marcado, se o foco estiver em `input`, `textarea`, `select` ou num elemento `contenteditable`, ou se houver camada aberta;
  - na página de não encontrado, que tem `data-pagina="404"`, navega para `/`; nas demais, mostra a nota.
- **Camadas abertas:** cada componente que abre uma camada (por enquanto, só o menu) marca `data-camada-aberta` no `<html>` enquanto ela está aberta e trata o próprio Esc antes. Como o tratamento é na mesma fase, o menu chama `preventDefault()` ao fechar, e o módulo do "esc" respeita isso.
- **Região `aria-live="polite"`:** fica no layout desde o carregamento, vazia. O texto da nota é inserido nela, o que cumpre a exigência de que a região exista antes do anúncio.
- **Iniciais no rodapé:** o nome é um link para `/sobre/`, com as letras E, S e C em `<span aria-hidden>`. A leitura correta fica garantida por um texto acessível do link igual ao nome. O destaque é feito em CSS, com `:hover` e `:focus-visible`.
- **Assinatura no console:** roda uma vez no carregamento, com `%c`.
- **Textos dos quatro detalhes:** ficam em `config/site.ts`. Um teste compara cada um com o trecho correspondente de `brand/guia/esc.md` (spec `site/detalhes-esc`, "Textos vêm do guia").

### D10. SEO, prévia antes do domínio e prefixo de caminho

- **URLs do site:** `site: "https://erlimar.com"` e `trailingSlash: "always"`. As URLs canônicas, o sitemap (integração própria de poucas linhas, porque a oficial publica `sitemap-index.xml` e a spec pede `/sitemap.xml`; com filtro para `/links/` e a 404) e o RSS (integração oficial) partem desse valor.
- **Prévia antes do domínio (spec `site/publicacao`):** o site fica em `erlimar.github.io/erlimar.com/`, com prefixo. Por isso, o build lê duas variáveis de ambiente:
  - `SITE_BASE` define o `base` do Astro. Ela vale `/erlimar.com` na prévia e fica vazia depois do domínio.
  - `SITE_PREVIA=1` põe `noindex` em todas as páginas e `Disallow: /` no `robots.txt`.

  Todos os links internos passam por um utilitário que aplica o `base`. Um teste de links quebrados roda com o prefixo ligado, para pegar links que o ignoram.
- **Desvio na implementação (2026-12-09):** o autor apontou o DNS e cadastrou `erlimar.com` no Pages antes da aprovação dos textos. Com o domínio cadastrado, `erlimar.github.io/erlimar.com/` redireciona para `erlimar.com`, e o prefixo quebraria todos os links. Por isso, o `SITE_BASE` saiu do workflow, e a prévia passou a ser o próprio `erlimar.com`, ainda com `SITE_PREVIA=1`: `noindex` em todas as páginas e `robots.txt` bloqueando tudo. O suporte a `SITE_BASE` e o teste com prefixo continuam no código.
- **Depois da aprovação final:** o `SITE_PREVIA` sai do workflow, e o site passa a ser indexado.
- **JSON-LD:** gerado por componente, com `Person` (nome, URL, `sameAs` com os três canais, cargo e empresa) e `BlogPosting`.

### D11. Verificação automática

`npm run check` roda, em ordem:

1. `astro check`, para tipos e esquemas de conteúdo;
2. o build de produção;
3. as verificações sobre a pasta gerada (`tools/verificar`):
   - nenhum link interno ou âncora quebrados;
   - nenhum `mailto:`, endereço de e-mail ou número de telefone;
   - nenhum texto provisório ("lorem", "TODO", "em breve");
   - nenhuma requisição externa em atributos `src` e `href` de recursos;
   - títulos e descrições únicos;
   - nenhuma página fora do mapa esperado;
4. os **testes Playwright** (`tests/`), contra o `astro preview`:
   - o tema não pisca e a escolha é lembrada;
   - o menu abre e fecha pelo teclado;
   - os quatro detalhes do "esc";
   - a página em 320px sem rolagem horizontal;
   - o site sem JavaScript;
   - o axe-core (`@axe-core/playwright`) em todas as páginas, com as regras WCAG 2.x A e AA;
5. o **Lighthouse CI** nas quatro páginas da spec, em perfil móvel, com o limite de 95 por categoria.

Cada cenário das specs que pode ser automatizado tem um teste com o nome do cenário. Os que dependem de serviços externos (prévia no LinkedIn, validador de dados estruturados, verificação do domínio) ficam como conferências manuais nas tarefas.

### D12. Deploy no GitHub Actions

Um workflow `deploy.yml`:

- **Gatilhos:** push na `main`, `schedule` diário (`0 9 * * *`, 6h em Brasília) e `workflow_dispatch`.
- **Execução:** checkout, Node pelo `.nvmrc`, `npm ci`, instalação do Chromium do Playwright (com cache) e restauração dos caches de prévias e vídeos. Em seguida, `npm run check`, `actions/upload-pages-artifact` e `actions/deploy-pages`.
- **Concorrência:** grupo `pages`, cancelando a execução anterior que ainda não publicou.
- **Origem do GitHub Pages:** "GitHub Actions". O domínio é configurado nas opções do Pages e documentado em `docs/dominio.md`. Não é preciso um arquivo `CNAME` no artefato quando a publicação é feita por Actions.
- **Permissões mínimas:** `contents: read`, `pages: write` e `id-token: write`.

### D13. Licenças nos arquivos

- **`LICENSE`:** o texto MIT padrão, sem alterações. O escopo vai na linha de copyright, que é a parte variável do texto: `Copyright (c) 2026 Erlimar Silva Campos. Esta licença cobre apenas o código do site; conteúdo, marca e fontes têm licenças próprias (veja README.md).` Assim, o GitHub continua reconhecendo a licença como MIT e o escopo fica no próprio arquivo, como a spec pede.
- **`LICENSE-CONTENT`:** um cabeçalho em pt-BR com o escopo (as pastas `src/content/` e as imagens que acompanham o conteúdo), seguido do texto legal oficial da CC BY-NC-ND 4.0.
- **`brand/guia/licenca.md`:** continua valendo para `brand/` (exceto `brand/fonts/`, que tem os arquivos OFL).
- **A página `/licencas/`** resume tudo em linguagem simples, com a mesma tabela do README.

**Alternativa:** um aviso antes do texto MIT. Ele foi descartado porque faz o GitHub deixar de reconhecer a licença.

### D14. Diário de bordo e medição do tempo

- **O diário:** `openspec/changes/fundar-site/diario.md`, uma entrada por sessão. Cada entrada traz a data, a hora de início e de fim (horário de Brasília), o que foi feito, as decisões do autor e os erros da IA pegos na revisão. Ele é arquivado junto com a mudança.
- **Primeira entrada, retroativa:** cobre a descoberta e a marca. Os dados saem do histórico do git e dos horários dos registros de sessão desta máquina.
- **O método, declarado no diário e depois no artigo:**
  - **tempo de relógio** de cada sessão: da primeira à última mensagem;
  - **tempo ativo:** soma dos intervalos entre mensagens menores que 30 minutos;
  - **interações:** o número de mensagens do autor.

  A medição usa um script descartável, que não é versionado porque lê registros locais. Ficam registrados só os números e o método.
- **Privacidade:** o diário registra horários, decisões e erros, e nada dos materiais pessoais consultados (currículo, telefone, endereço).

### D15. Ordem do trabalho e pontos de aprovação

```
 1 limpeza e base Astro --> 2 marca no build --> 3 layout, tema, esc
      --> 4 colecoes e paginas (com textos provisorios marcados)
      --> 5 previas, videos, SEO --> 6 verificacoes + deploy na previa
      --> 7 docs e licencas
      --> 8 textos de estreia, um por vez, cada um aprovado pelo autor
      --> 9 primeiro artigo (por ultimo, com os numeros do diario)
      --> 10 aprovacao final --> 11 DNS e dominio --> 12 conferencia em producao
```

- **Textos provisórios nas etapas 4 a 7:** são marcados com `TODO`, para que a verificação de texto provisório (D11) falhe de propósito até a etapa 8 trocar todos. Por isso, nessas etapas a verificação roda com a checagem de texto provisório **avisando**, e não falhando. Na etapa 8 ela passa a bloquear.
- **Prévia:** o site vai para a prévia do GitHub Pages já na etapa 6, para o autor acompanhar.

## Riscos e trade-offs

- **[O GitHub desativa workflows agendados após 60 dias sem atividade no repositório]** → O GitHub avisa por e-mail antes de desativar. `docs/dominio.md` e o README explicam como reativar. Um push qualquer também reinicia a contagem.
- **[O formato do feed do YouTube mudar ou o feed sair do ar]** → O build continua com o cache (D7). O aviso aparece no log do workflow.
- **[O Playwright deixar o CI lento]** → O Chromium e as imagens geradas ficam em cache, e só as imagens novas são capturadas.
- **[Um link interno ignorar o prefixo da prévia]** → Todos os links passam pelo utilitário de `base`, e a verificação de links roda com o prefixo ligado (D10).
- **[O recorte das fontes perder um caractere]** → A verificação procura, no texto gerado, caracteres fora dos intervalos recortados e falha o build se encontrar algum.
- **[O LinkedIn e outras redes guardarem uma prévia antiga]** → O passo a passo em `docs/` inclui o Post Inspector do LinkedIn para renovar a prévia depois de mudanças.
- **[A IA escrever textos com a voz errada ou copiar o blog da Hibex]** → Cada texto passa pela aprovação do autor (D15, etapa 8). A tarefa de cada texto inclui a comparação com os materiais de referência.
- **[Os números do artigo serem imprecisos]** → O método é declarado (D14). O diário registra o tempo a cada sessão, sem depender de reconstruir tudo no fim.
- **[A versão do Astro mudar a API de coleções]** → A versão fica travada no lockfile, e as atualizações entram em mudanças próprias.

## Plano de migração

1. **Antes de apagar o site antigo, verificar o histórico.** Ele já está no git, então nada se perde. Um commit único remove o site antigo, e a base nova entra em seguida.
2. **Publicação na prévia** do GitHub Pages, com prefixo e `noindex`. O domínio não é tocado.
3. **Depois da aprovação final,** o workflow tira o `SITE_PREVIA`, e o site passa a ser indexado. (O DNS, o domínio no Pages e o HTTPS foram adiantados pelo autor; ver o desvio registrado na D10.)
4. **Reversão:** antes do passo 3, basta desativar o Pages. Depois dele, reverter um commit republica a versão anterior. Para tirar o site do ar, remove-se o domínio nas opções do Pages.

## Questões em aberto

- **Shorts na página de vídeos:** o feed não diferencia Shorts de vídeos longos. Se o canal passar a ter muitos Shorts, dá para filtrar pelo formato do link. Isso pode ser decidido quando acontecer.
- **Versão da marca no cabeçalho:** completa, letreiro ou símbolo, conforme a largura. A escolha é feita na etapa 3, olhando os tamanhos mínimos de `brand/dist/logo/limites.json`. Ela não muda as specs.
- **Lista de palestras:** resolvida na 8.1. O autor só teve participações em eventos internos de empresas e preferiu não ter a seção por enquanto. Ela pode voltar numa mudança futura.
