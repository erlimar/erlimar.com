# site/seo-e-compartilhamento Specification

## Purpose

Define como o site se apresenta para buscadores e redes sociais: títulos e descrições, URLs canônicas, imagens de prévia geradas a partir do modelo da marca, dados estruturados, sitemap, robots e ícones.

## Requirements

### Requirement: Título e descrição por página
Cada página SHALL ter um `<title>` e uma meta descrição próprios. A página inicial usa "Erlimar Silva Campos · Do código à produção"; as demais usam "<título da página> · Erlimar Silva Campos".

#### Scenario: Títulos únicos
- **WHEN** todas as páginas geradas são comparadas
- **THEN** não há duas páginas com o mesmo título nem com a mesma descrição

### Requirement: URL canônica
Cada página SHALL declarar a URL canônica absoluta em `https://erlimar.com`, com barra final.

#### Scenario: Página acessada por outro endereço
- **WHEN** uma página é aberta pelo endereço de prévia do GitHub Pages
- **THEN** a URL canônica declarada aponta para o mesmo caminho em `https://erlimar.com`

### Requirement: Metadados de compartilhamento
Cada página SHALL ter metadados Open Graph e de cartão grande do X/Twitter com título, descrição, URL, idioma `pt_BR` e imagem de prévia de 1200×630px com texto alternativo.

#### Scenario: Link compartilhado no LinkedIn
- **WHEN** alguém cola o link de um artigo no LinkedIn
- **THEN** a prévia mostra a imagem do artigo, o título e a descrição corretos

### Requirement: Imagens de prévia geradas pelo modelo da marca
O build SHALL gerar a imagem de prévia de cada artigo a partir do modelo `brand/dist/social/og-modelo.html`, com o título e o tema do artigo. Páginas sem imagem própria SHALL usar a imagem padrão da marca.

#### Scenario: Artigo novo
- **WHEN** um artigo novo é publicado sem imagem de prévia própria
- **THEN** a página dele usa uma imagem gerada com o título e o tema, no visual do modelo da marca

#### Scenario: Página institucional
- **WHEN** a página `/agora/` é compartilhada
- **THEN** usa a imagem padrão do site, com o posicionamento no lugar do título

#### Scenario: Título longo
- **WHEN** o título de um artigo é longo demais para o tamanho padrão
- **THEN** a imagem gerada segue a regra de redução e reticências do modelo, sem invadir a marca nem o rodapé

### Requirement: Dados estruturados
O site SHALL publicar dados estruturados schema.org em JSON-LD: `Person` na página inicial e em `/sobre/`, com os perfis do LinkedIn, GitHub e YouTube em `sameAs`, e `BlogPosting` em cada artigo, com autor, datas, título e imagem. O `BlogPosting` de um artigo de série SHALL indicar a série a que ele pertence, com o nome e o endereço da página da série.

#### Scenario: Validação dos dados estruturados
- **WHEN** a página de um artigo passa por um validador de dados estruturados
- **THEN** o `BlogPosting` é reconhecido sem erros

#### Scenario: Artigo de série
- **WHEN** a página de uma parte de série passa por um validador de dados estruturados
- **THEN** o `BlogPosting` é reconhecido sem erros e indica a série, com nome e endereço

### Requirement: Sitemap e robots
O site SHALL publicar `/sitemap.xml` com todas as páginas públicas e `/robots.txt` permitindo a indexação e apontando para o sitemap. Rascunhos, a página de não encontrado e `/links/` SHALL ficar fora do sitemap.

#### Scenario: Conteúdo do sitemap
- **WHEN** o sitemap é lido
- **THEN** contém as páginas públicas e nenhuma página de rascunho

### Requirement: Página de links fora dos buscadores
A página `/links/` SHALL ser marcada para não ser indexada, para não competir com a página inicial nos resultados de busca.

#### Scenario: Busca pelo nome do autor
- **WHEN** um buscador indexa o site
- **THEN** encontra a instrução de não indexar em `/links/`

### Requirement: Ícones e manifesto
Todas as páginas SHALL referenciar o `favicon.ico`, o `favicon.svg`, o `apple-touch-icon` e o manifesto de `brand/dist/icons/`, servidos na raiz do site, e a cor de tema SHALL acompanhar o tema ativo.

#### Scenario: Aba do navegador
- **WHEN** uma página do site é aberta numa aba
- **THEN** a aba mostra o favicon da marca, adequado ao tema do sistema
