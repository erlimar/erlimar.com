# Proposta: criar a identidade visual da marca "Erlimar"

## Por quê

O repositório vai deixar de ser o site experimental antigo e passar a ser o site pessoal de Erlimar Silva Campos. A logo e os arquivos atuais serão descartados por completo. O site novo, as imagens de prévia ao compartilhar links, os perfis nas redes e, mais tarde, produtos com a marca (bonés, camisetas e outros materiais para venda) precisam de uma identidade visual própria, de alta qualidade e bem documentada. Sem ela, cada peça seria decidida de improviso. A marca vem antes da fundação do site porque define os tokens, os ícones e os modelos de imagem que o site vai consumir.

## O que muda

- **Sistema de marca "símbolo + letreiro".** O símbolo é a peça principal e é pensado para funcionar sozinho, mas foi desenhado para interagir com o nome. A direção já decidida é esta:
  - **Letreiro "ERLIMAR"** em maiúsculas, desenhado só com retas e com traço uniforme. Não é uma fonte pronta: é um desenho de letras próprio.
  - **Símbolo: um joão-de-barro geométrico**, desenhado com a mesma linguagem de retas do letreiro e **de pé dentro do nome**: as pernas dele formam o A de "ERLIMAR", entre o M e o R, e assim revelam a palavra "MAR" no fim do nome, que conversa com a cor petróleo. O joão-de-barro é o pássaro construtor brasileiro, que ergue a própria casa com técnica e paciência. Ele representa a trajetória de quem constrói software, arquitetura, infraestrutura e uma empresa.
- **Versões da marca para cada tamanho e cada meio de produção.**
  - **Completa:** o símbolo pousado no letreiro.
  - **Letreiro sozinho.**
  - **Símbolo isolado.**
  - **Símbolo reduzido,** para favicon e bordado pequeno.
  - **Variações de cor:** principal, uma cor só (preta, branca ou petróleo) e para fundo escuro.
- **Qualidade de produção.** Os arquivos-mestre são vetoriais e de alta resolução. A marca precisa funcionar de 16px até bordado em boné e estampa em camiseta: com espessura mínima de traço por meio de produção, cores especificadas também para impressão (CMYK e uma referência Pantone) e testes de produção como critério de aceite.
- **Regras de aplicação.** Área de proteção, tamanho mínimo e combinações de cor permitidas, além de regras de uso e de não uso com exemplos visuais.
- **Tokens visuais.** Registro formal das decisões já tomadas:
  - **Tipografia do site:** Geist nos títulos, Newsreader no texto dos artigos e Geist Mono no código, todas com licença OFL 1.1. A Newsreader não tem papel no logo.
  - **Paleta "P3.4 Papel quente":** destaque petróleo (`#0b6e66` no claro e `#4fc7b6` no escuro) sobre neutros creme, nos temas claro e escuro, com todo o texto em contraste WCAG AA.
  - **Tema:** segue a preferência do sistema, com um botão para alternar que guarda a escolha da pessoa.
- **Ícones do site.** `favicon.ico`, favicon em SVG (com variante para tema escuro), `apple-touch-icon` e ícones de PWA, incluindo o formato maskable.
- **Imagens para redes e compartilhamento.** O modelo da imagem de prévia Open Graph (1200×630), mais o avatar e os banners para GitHub, LinkedIn e YouTube.
- **Guia público da marca.** O conteúdo da página `/marca`: conceito, a história do símbolo e do nome, posicionamento ("Do código à produção"), downloads e o guia de aplicação.
- **"esc" como detalhe escondido.** As iniciais E·S·C (Erlimar Silva Campos) não aparecem como tecla desenhada nem no logo. Aparecem só como pequenas descobertas no site, que o guia define e a fundação do site implementa.
- **Organização no repositório.** Uma pasta `brand/` com os arquivos-fonte editáveis, os arquivos exportados e uma forma documentada de regerar tudo a partir dos fontes. Inclui também a lista de ferramentas necessárias para trabalhar na marca.

### Fora do escopo

- A implementação do site (Astro), o layout das páginas, o deploy e o domínio. A change da fundação do site consome os tokens e arquivos desta change e publica a página `/marca`.
- A geração automática da imagem de prévia de cada artigo durante o build. Esta change entrega só o modelo visual.
- O README e o CONTRIBUTING completos do repositório. Eles entram na fundação do site. Esta change documenta só os pré-requisitos de ferramentas da marca.
- O registro da marca no INPI e a produção física de produtos. A change deixa a marca pronta para isso, mas não executa.
- O conteúdo editorial: as páginas Sobre, Hibex e Agora e os artigos.

## Capacidades

### Novas capacidades

- `marca/tokens-visuais`: paleta de cores (claro, escuro e impressão), tipografia, contraste mínimo e comportamento do tema. É a fonte única dos valores que o site e as imagens geradas consomem.
- `marca/logotipo`: símbolo, letreiro e suas versões e variações de cor, com os arquivos-mestre e os exportados, as regras técnicas de aplicação e os requisitos de qualidade para cada meio de produção (tela, impressão e bordado).
- `marca/icones-e-imagens-sociais`: favicons, ícones de PWA, o modelo da imagem Open Graph e as imagens de perfil e banners para as redes, com os tamanhos e formatos exigidos.
- `marca/guia-da-marca`: o conteúdo do guia público (conceito, símbolo, nome, posicionamento, uso e não uso, downloads e licença de uso), a definição do detalhe "esc" e como o guia é publicado em `/marca`.

### Capacidades modificadas

Nenhuma. O projeto ainda não tem specs.

## Impacto

- **Repositório:** cria a pasta `brand/` (fontes, exportações e documentação). Os arquivos antigos de logo em `src/images/` ficam obsoletos e serão removidos junto com o site antigo, na change da fundação.
- **Ferramentas:** trabalhar na marca exige `python3-fonttools`, `librsvg2-bin`, `imagemagick` e Node LTS com Playwright e Chromium, além de um otimizador de SVG instalado via npm. Os detalhes estão em `design.md`.
- **Fontes:** os arquivos OFL da Geist, Newsreader e Geist Mono entram no repositório junto com as licenças.
- **Licenças:** os arquivos da marca continuam com "todos os direitos reservados". O fato de o repositório ser público não autoriza o uso da marca por terceiros.
- **Changes futuras:** a fundação do site depende dos tokens, dos ícones, do modelo de imagem de prévia, do conteúdo do guia e da definição do detalhe "esc".
- **Arquivos temporários:**
  - as prévias `preview-*.html` serão descartadas;
  - as pastas locais `logos-que-gostei/` e `logos-que-nao-gostei/` têm logos de terceiros e não devem ir para o repositório. A pesquisa fica descrita no design, sem as imagens.
