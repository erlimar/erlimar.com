# Tarefas

Os pontos de aprovação do autor (design D7) aparecem como tarefas próprias. Nenhuma etapa de desenho começa antes de a anterior ser aprovada.

## 1. Estrutura de `brand/` e ferramentas

- [x] 1.1 Criar a estrutura `brand/` (`src/`, `fonts/`, `tokens/`, `dist/logo`, `dist/icons`, `dist/social`, `dist/print`, `mockups/`, `guia/`) conforme o design D6, e verificar com `find brand -type d` que todas as pastas existem
- [x] 1.2 Adicionar `logos-que-gostei/`, `logos-que-nao-gostei/` e `preview-*.html` ao `.gitignore`, e verificar com `git status` que essas pastas e arquivos não aparecem mais como não rastreados
- [x] 1.3 Baixar os arquivos da Geist, Newsreader e Geist Mono dos repositórios oficiais para `brand/fonts/`, junto com os textos OFL 1.1, e verificar que cada família tem o arquivo de fonte e o de licença
- [x] 1.4 Criar o comando único de geração da marca (por exemplo, um script npm na raiz chamando o gerador em `brand/src/`), ainda sem desenhos, e verificar que ele roda sem erro e cria `brand/dist/`
- [x] 1.5 Escrever `brand/README.md` com os pré-requisitos (`python3-fonttools`, `librsvg2-bin`, ImageMagick 7, Node LTS, Playwright com Chromium e o otimizador de SVG), como instalá-los, como regerar tudo e a declaração "todos os direitos reservados". Verificar seguindo o README numa shell limpa até o comando da 1.4 rodar

## 2. Tokens visuais

- [x] 2.1 Criar o arquivo de tokens em `brand/tokens/` com as paletas clara e escura e os papéis tipográficos da spec `marca/tokens-visuais`, e verificar que cada valor confere com a spec
- [x] 2.2 Incluir no comando de geração uma verificação de contraste que falha quando um token de texto fica abaixo de 4,5:1 contra o fundo ou a superfície do tema. Verificar trocando um token por um valor reprovado (a verificação falha e aponta o par) e depois restaurando
- [x] 2.3 Calcular os equivalentes CMYK com o perfil PSO Coated v3 (FOGRA51) e listar candidatos Pantone para comparação física de cada cor usada no logo, com status "a definir na prova física". Registrar nos tokens e verificar que cada cor do logo tem hexadecimal, CMYK com o perfil e candidatos Pantone com status (o RGB deriva do hexadecimal)

## 3. Estudo 1: letreiro ERLIMAR

- [x] 3.1 Definir no gerador a geometria paramétrica das letras E, R, L, I, M e A (grade com altura de maiúsculas de 100 unidades, traço uniforme, terminações retas, vértices agudos aparados), e verificar renderizando o letreiro, sem nenhuma curva e sem texto de fonte no SVG
- [x] 3.2 Ajustar à mão o espaçamento por pares (em especial L-I, I-M e M-A) e a espessura do traço, gerando uma página de estudo com 2 ou 3 variações de peso em tamanhos grande, médio e pequeno. Verificar que a página foi renderizada e revisada pelo agente antes de ir ao autor
- [x] 3.3 **Aprovação do autor:** apresentar o estudo do letreiro e registrar no `design.md` (D2) a variação aprovada e os parâmetros finais

## 4. Estudos 2 e 3: o joão-de-barro

- [x] 4.1 Reunir referências anatômicas do joão-de-barro (postura, proporção cabeça/corpo/cauda, bico, pernas) em fotos e descrições da espécie, só para observação e sem decalque, e registrar as observações em texto em `brand/guia/` como base do conceito
- [x] 4.2 Desenhar no gerador 2 ou 3 silhuetas do pássaro (só contorno, com o traço do letreiro e de perfil para a direita) e gerar uma página de estudo comparando-as em tamanho grande e em 64px. Verificar que a página foi renderizada e revisada pelo agente
- [x] 4.3 **Aprovação do autor:** escolher a silhueta e registrar a escolha no `design.md` (D3). Escolhida a "Bico forte", com a decisão de que as pernas formam o A
- [x] 4.4 Desenvolver as facetas e os detalhes (asa, olho, bico e pés) sobre a silhueta aprovada, mantendo terminações e cantos iguais aos do letreiro, e gerar uma página de estudo com o símbolo ao lado do letreiro. Verificar visualmente a coerência de traço no estudo renderizado
- [x] 4.5 **Aprovação do autor:** aprovar o símbolo detalhado. Aprovada a variação "Com asa", com pernas em petróleo

## 5. Estudo 4: interação com o nome

- [x] 5.1 Gerar composições com as pernas formando o A (variações de escala do corpo, abertura das pernas e cor das pernas: petróleo ou cor do texto), e verificar no estudo renderizado que o nome continua legível como ERLIMAR, que as pernas saem da barriga sem vão e que o corpo não encosta no M nem no R, em todos os tamanhos
- [x] 5.2 **Aprovação do autor:** escolher a escala, a abertura e a cor das pernas, e registrar a decisão no `design.md` (D3). Aprovado: escala 0,85, A de 66, pernas em petróleo, "MAR" em negrito (traço 18) e corpo no traço do ERLI
- [x] 5.3 Definir a área de proteção da versão completa, incluindo a altura do pássaro, e verificar que ela aparece desenhada no estudo

## 6. Estudo 5: versões, variações de cor e limites

- [x] 6.1 Desenhar o símbolo reduzido (menos facetas, traço proporcionalmente mais grosso, olho vazado ou omitido) e verificar no estudo que ele continua reconhecível a 16px e a 32px, sobre os fundos claro e escuro
- [x] 6.2 Gerar as quatro versões (completa, letreiro, símbolo e símbolo reduzido) nas cinco variações de cor (principal, fundo escuro, preta, branca e petróleo), e verificar que existem as 20 combinações e que cada uma lê bem em escala de cinza
- [x] 6.3 Definir para cada versão a área de proteção e os tamanhos mínimos em px e em mm, e as faixas de tamanho em que cada versão substitui outra. Verificar que os valores estão registrados nos arquivos-fonte, para o guia consumir
- [x] 6.4 **Aprovação do autor:** aprovar as versões, as variações de cor e os limites

## 7. Arquivos-mestre e exportações do logotipo

- [x] 7.1 Gerar os mestres SVG e PDF de cada versão e variação em `brand/dist/logo/`, e verificar automaticamente que nenhum arquivo tem elemento de texto nem imagem rasterizada embutida
- [x] 7.2 Gerar PNGs em várias escalas e SVGs otimizados, e verificar que o SVG otimizado renderiza igual ao mestre (comparação de pixels via `rsvg-convert` e ImageMagick, com diferença zero ou desprezível)
- [x] 7.3 Gerar os vetores de impressão em `brand/dist/print/` com as cores CMYK e uma ficha técnica por versão (cores, tamanhos mínimos, traço mínimo por meio de produção), e verificar que a ficha confere com os tokens e com os limites da 6.3
- [x] 7.4 Verificar a reprodutibilidade: apagar `brand/dist/`, rodar o comando único e confirmar com `git status` que nada mudou em relação aos arquivos versionados

## 8. Ícones do site

- [x] 8.1 Gerar o `favicon.ico` (16, 32 e 48px) a partir do símbolo reduzido, e verificar com `magick identify` as três resoluções
- [x] 8.2 Gerar o `favicon.svg` com as cores trocando por `prefers-color-scheme`, e verificar renderizando no Chromium com o esquema claro e com o escuro, conferindo a visibilidade em barra de abas clara e escura
- [x] 8.3 Gerar o `apple-touch-icon` (180px, sem transparência), os ícones 192 e 512px e o ícone maskable de 512px, e verificar com uma máscara circular de 80% que o símbolo não é cortado
- [x] 8.4 Gerar o manifesto web com nome, nome curto e as cores de tema e de fundo vindas dos tokens, e verificar que ele é um JSON válido e que as cores conferem com os tokens

## 9. Imagens sociais

- [x] 9.1 Implementar o modelo da imagem Open Graph de 1200×630px (claro e escuro) com a marca, o título, o tema e o rodapé, e verificar gerando exemplos com títulos curto, médio e muito longo: o título longo reduz até o mínimo e depois é cortado com reticências, sem invadir a marca nem o rodapé
- [x] 9.2 Gerar a imagem Open Graph padrão do site, com o posicionamento no lugar do título, e verificar o resultado renderizado
- [x] 9.3 Gerar o avatar (pelo menos 1024px) e a variante com o símbolo reduzido para tamanhos pequenos, e verificar com recorte circular em 1024 e em 32px
- [x] 9.4 Gerar os banners do LinkedIn (1584×396), YouTube (2560×1440) e da prévia do repositório no GitHub (1280×640). Verificar com as áreas de sobreposição desenhadas no estudo (área segura do YouTube e posição da foto de perfil do LinkedIn) que nada essencial fica de fora ou encoberto

## 10. Estudo 6: matriz de validação e simulações de produção

- [x] 10.1 Incluir no comando de geração a matriz de validação em `brand/mockups/`: 16, 32, 48, 64, 180, 512px e grande, nos temas claro e escuro, recorte circular e escala de cinza. Verificar que as imagens são regeradas pelo comando
- [x] 10.2 Gerar a simulação de bordado em boné (cerca de 55 mm de largura) com uma checagem automática de traço de pelo menos 1,2 mm, vão de pelo menos 1 mm e nenhum ponto isolado menor que 1,5 mm na versão indicada. Verificar que a checagem passa e que a simulação foi gerada
- [x] 10.3 Gerar as simulações de estampa em camiseta clara e escura, com checagem de traço de pelo menos 0,5 mm e no máximo duas cores sólidas, e verificar que a checagem passa
- [x] 10.4 **Aprovação do autor:** revisar a matriz e as simulações. Se algo reprovar, voltar à etapa correspondente (4, 5 ou 6) antes de seguir. Aprovado depois de corrigir a fresta do bico (agora cheio) e o canto do olho do reduzido (furo subtraído de verdade). A matriz ganhou margem proporcional entre as células

## 11. Busca de anterioridade

Movida para a mudança `registrar-marca`, a ser feita ao final da construção do site. A busca na web já está registrada em `brand/anterioridade.md`; falta a consulta ao INPI.

## 12. Guia da marca

- [x] 12.1 Escrever em `brand/guia/` o conteúdo da página `/marca`: conceito e atributos, o letreiro, o significado do joão-de-barro e a interação com o nome, e o posicionamento. Verificar que cada item da spec `marca/guia-da-marca` sobre conceito está coberto
- [x] 12.2 Escrever a seção técnica (versões, variações de cor, área de proteção, tamanhos mínimos, tipografia, cores para tela e impressão, regras para bordado e estampa) a partir dos valores gerados, e verificar que os números conferem com os tokens e as fichas da 7.3
- [x] 12.3 Gerar as imagens de uso correto e de não uso (distorção, cor fora das variações, pássaro separado ou reposicionado, fundo sem contraste, efeitos, letreiro recriado com fonte), cada uma marcada e com a frase explicativa. Verificar que todas as proibições da spec têm imagem
- [x] 12.4 Montar a seção de downloads com links para os mestres e PNGs organizados por versão, e verificar que todos os links apontam para arquivos existentes em `brand/dist/`
- [x] 12.5 Escrever a licença de uso da marca e a definição dos quatro detalhes do "esc" (comportamento, textos, acessibilidade e prioridade de diálogos e menus), para a fundação do site implementar. Verificar que cada cenário da spec está descrito
- [x] 12.6 Verificar que `brand/` e o guia não contêm nenhuma imagem de logo de terceiros

## 13. Verificação final

- [x] 13.1 Rodar do zero o comando único numa cópia limpa do repositório e confirmar que todo o `brand/dist/` e o `brand/mockups/` são gerados sem erro e idênticos aos versionados
- [x] 13.2 Rodar `openspec validate criar-identidade-visual --strict` e verificar que não há erros nem avisos
- [x] 13.3 Apagar as prévias temporárias da exploração (`preview-tipografia.html`, `preview-paleta.html`, `preview-simbolo.html` e `preview-simbolo-v2.html`) e verificar com `git status` que elas não existem mais
- [x] 13.4 **Aprovação final do autor:** dar a marca como pronta. Guia aprovado em 2026-12-08 e marca liberada para uso no site. A consulta ao INPI foi movida para a mudança `registrar-marca`

## Workflow follow-up

- Arquivar a change depois da aprovação final do autor, sincronizando as specs de `marca/*` para `openspec/specs/`.
- A change da fundação do site consome `brand/tokens/`, `brand/dist/icons/`, `brand/dist/social/`, o conteúdo de `brand/guia/` (página `/marca`) e a definição do "esc".
