# Spec Delta: marca/logotipo

## Purpose

Define o logotipo da marca "Erlimar": o letreiro, o símbolo do joão-de-barro, suas versões e variações de cor, os arquivos-mestre e exportados e os requisitos de qualidade para usar a marca em tela, impressão e bordado.

## ADDED Requirements

### Requirement: Letreiro construído com retas
O letreiro SHALL ser a palavra "ERLIMAR" em maiúsculas, desenhada só com segmentos de reta, num desenho próprio e não numa fonte existente. O trecho "ERLI" SHALL ter um traço uniforme, e o trecho "MAR" SHALL ter outro traço uniforme, mais pesado, com espaçamento mais justo, como um negrito.

#### Scenario: Inspeção do vetor do letreiro
- **WHEN** o arquivo-mestre do letreiro é inspecionado
- **THEN** todas as letras são formadas por segmentos de reta, sem curvas e sem texto dependente de fonte, com uma espessura única em "ERLI" e outra espessura única, maior, em "MAR"

#### Scenario: Destaque do MAR
- **WHEN** o letreiro é visto em qualquer versão
- **THEN** "MAR" aparece mais pesado e mais compacto que "ERLI", e o nome continua lido como uma palavra só

### Requirement: Símbolo do joão-de-barro
O símbolo SHALL ser um joão-de-barro geométrico, de perfil e voltado para a direita, desenhado com retas e com o traço de "ERLI". Ele SHALL ser um desenho original, sem decalque de ilustrações ou ícones de terceiros.

#### Scenario: Coerência com o letreiro
- **WHEN** o símbolo e o letreiro aparecem juntos na versão completa
- **THEN** o corpo do pássaro usa o traço de "ERLI", as pernas (o A) usam o traço de "MAR", e todos usam o mesmo tipo de terminação e de canto

#### Scenario: Leitura do símbolo
- **WHEN** o símbolo isolado é mostrado a alguém sem contexto
- **THEN** a pessoa reconhece um pássaro

### Requirement: As pernas do pássaro formam o A
Na versão completa, as pernas do pássaro SHALL formar o A de "ERLIMAR", entre o M e o R: duas retas no traço de "MAR" que saem da barriga e descem até a linha de base. O nome SHALL continuar legível como "ERLIMAR", e o vão entre o corpo do pássaro e o M ou o R SHALL ser de pelo menos um traço de "ERLI".

#### Scenario: Leitura do nome
- **WHEN** a versão completa é mostrada a alguém sem contexto
- **THEN** a pessoa lê "ERLIMAR" e reconhece um pássaro

#### Scenario: Encaixe das pernas
- **WHEN** a versão completa é renderizada em qualquer tamanho permitido
- **THEN** as pernas saem da barriga sem vão visível e tocam a linha de base alinhadas com as outras letras

#### Scenario: Letreiro sem o pássaro
- **WHEN** se usa a versão só com o letreiro
- **THEN** o A aparece como letra comum do letreiro, sem pernas nem corpo de pássaro

### Requirement: Sistema de versões
A marca SHALL ter quatro versões: completa (pássaro pousado no letreiro), letreiro sozinho, símbolo isolado e símbolo reduzido. O símbolo reduzido é um desenho simplificado próprio para tamanhos pequenos e bordado pequeno.

#### Scenario: Escolha da versão pelo tamanho
- **WHEN** o símbolo precisa aparecer abaixo do tamanho mínimo do símbolo isolado
- **THEN** usa-se o símbolo reduzido, e não o símbolo isolado encolhido

### Requirement: Variações de cor
Cada versão SHALL existir nestas variações: principal (pássaro em petróleo e letreiro na cor de texto), para fundo escuro, uma cor preta, uma cor branca e uma cor petróleo.

#### Scenario: Aplicação em fundo escuro
- **WHEN** a marca é aplicada sobre o fundo escuro da paleta
- **THEN** usa-se a variação para fundo escuro ou a uma cor branca, e nunca a principal com letreiro escuro

#### Scenario: Leitura em uma cor
- **WHEN** qualquer versão é renderizada na variação de uma cor ou em escala de cinza
- **THEN** a marca continua reconhecível, sem depender da diferença de cor entre pássaro e nome

### Requirement: Arquivos-mestre vetoriais
Cada combinação de versão e variação de cor SHALL ter um arquivo-mestre vetorial em SVG e em PDF, sem texto que dependa de fonte instalada e sem imagens rasterizadas embutidas.

#### Scenario: Ampliação sem perda
- **WHEN** um arquivo-mestre é ampliado para impressão em grande formato
- **THEN** as bordas continuam nítidas, porque o arquivo é inteiramente vetorial

#### Scenario: Abertura sem fontes
- **WHEN** um arquivo-mestre é aberto numa máquina sem as fontes da marca
- **THEN** ele aparece idêntico ao original

### Requirement: Exportações reproduzíveis
Todos os arquivos exportados da marca (PNG em várias escalas, ICO, SVG otimizado e PDF) SHALL ser gerados a partir dos arquivos-fonte por um comando único, documentado em `brand/README.md`.

#### Scenario: Regerar após ajuste
- **WHEN** um parâmetro de geometria ou de cor muda nos arquivos-fonte e o comando de geração é executado
- **THEN** todas as exportações são atualizadas de forma consistente, sem edição manual

#### Scenario: Pré-requisitos documentados
- **WHEN** alguém prepara uma máquina nova para trabalhar na marca
- **THEN** `brand/README.md` lista as ferramentas e versões necessárias e como instalá-las

### Requirement: Área de proteção e tamanho mínimo
Cada versão SHALL ter uma área de proteção definida em proporção do próprio desenho e um tamanho mínimo de uso em tela (px) e em impressão (mm). A área de proteção da versão completa inclui a altura do pássaro.

#### Scenario: Aplicação junto a outros elementos
- **WHEN** a marca é posicionada perto de texto ou de outra marca
- **THEN** nenhum elemento invade a área de proteção definida no guia

#### Scenario: Abaixo do mínimo
- **WHEN** uma aplicação exigiria a versão completa abaixo do tamanho mínimo dela
- **THEN** o guia indica a versão que deve ser usada no lugar

### Requirement: Legibilidade em 16px
O símbolo reduzido SHALL continuar reconhecível como pássaro quando renderizado a 16×16px e a 32×32px, nos temas claro e escuro.

#### Scenario: Favicon na aba
- **WHEN** o símbolo reduzido é renderizado a 16px sobre o fundo claro e sobre o escuro
- **THEN** a silhueta do pássaro continua distinguível e não vira uma mancha

### Requirement: Qualidade para bordado
A variação da marca indicada para bordado SHALL ter traço de pelo menos 1,2 mm e vãos entre traços de pelo menos 1 mm no tamanho de aplicação, e SHALL NOT ter pontos isolados menores que 1,5 mm.

#### Scenario: Boné
- **WHEN** a marca é aplicada num boné com cerca de 55 mm de largura
- **THEN** a versão indicada pelo guia para esse tamanho cumpre os mínimos de traço, vão e ponto isolado

### Requirement: Qualidade para estampa
A marca aplicada por estampa (serigrafia, DTF ou similar) SHALL ter traço de pelo menos 0,5 mm no tamanho de aplicação e SHALL usar no máximo duas cores sólidas, sem degradês.

#### Scenario: Camiseta escura
- **WHEN** a marca é estampada numa camiseta escura
- **THEN** usa-se uma variação permitida para fundo escuro, com cores sólidas e traço acima do mínimo

### Requirement: Validação por matriz de produção
A marca SHALL ser considerada pronta só depois de passar numa matriz de validação gerada a partir dos arquivos-fonte. A matriz inclui tamanhos de tela, temas claro e escuro, recorte circular, escala de cinza e simulações de bordado e de estampa em tecido claro e escuro.

#### Scenario: Geração da matriz
- **WHEN** o comando de geração da marca é executado
- **THEN** ele também produz as imagens da matriz de validação em `brand/mockups/`

#### Scenario: Aprovação
- **WHEN** a matriz mostra alguma versão reprovando num critério
- **THEN** a marca não é dada como pronta até que a versão seja ajustada ou substituída pela versão indicada para aquele uso
