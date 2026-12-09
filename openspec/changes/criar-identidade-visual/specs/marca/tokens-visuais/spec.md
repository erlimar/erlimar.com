# Spec Delta: marca/tokens-visuais

## Purpose

Define os valores visuais da marca "Erlimar": cores dos temas claro e escuro e de impressão, tipografia e comportamento do tema. É a fonte única que o site, as imagens geradas e os materiais impressos consomem.

## ADDED Requirements

### Requirement: Paleta do tema claro
O tema claro da paleta "P3.4 Papel quente" SHALL usar exatamente estes tokens: fundo `#fbfaf7`, superfície `#f3f1ec`, borda `#e6e2da`, texto `#1d1c1a`, texto secundário `#67645e`, destaque `#0b6e66`, código-palavra-chave `#8b3a7e`, código-tipo `#285fa8` e código-string `#7a5a12`.

#### Scenario: Consulta de um token claro
- **WHEN** um consumidor, como o site ou o gerador de imagens, precisa da cor de destaque no tema claro
- **THEN** ele obtém `#0b6e66` a partir dos tokens da marca, sem valor copiado à mão

### Requirement: Paleta do tema escuro
O tema escuro da paleta "P3.4 Papel quente" SHALL usar exatamente estes tokens: fundo `#141312`, superfície `#1d1c1a`, borda `#2b2926`, texto `#ece8e2`, texto secundário `#a09b93`, destaque `#4fc7b6`, código-palavra-chave `#e0a0d4`, código-tipo `#9dbcf2` e código-string `#e2c27a`.

#### Scenario: Consulta de um token escuro
- **WHEN** um consumidor precisa da cor de destaque no tema escuro
- **THEN** ele obtém `#4fc7b6` a partir dos tokens da marca, sem valor copiado à mão

### Requirement: Destaque único
A paleta SHALL ter uma única cor de destaque por tema, o petróleo. Nenhuma peça da marca SHALL introduzir uma segunda cor de ênfase fora dos tokens.

#### Scenario: Ênfase numa peça
- **WHEN** uma peça da marca precisa de uma cor de ênfase
- **THEN** ela usa o token de destaque do tema correspondente

### Requirement: Contraste mínimo de texto
Todo token usado como cor de texto (texto, texto secundário, destaque e as cores de código) SHALL ter contraste de pelo menos 4,5:1 (WCAG AA) contra o fundo e contra a superfície do mesmo tema.

#### Scenario: Verificação de contraste
- **WHEN** os tokens são verificados contra o fundo e a superfície do próprio tema
- **THEN** todos os pares de texto atingem pelo menos 4,5:1

#### Scenario: Alteração de token que reprova
- **WHEN** alguém propõe mudar um token de texto para um valor abaixo de 4,5:1
- **THEN** a verificação de tokens falha e indica o par que reprovou

### Requirement: Tokens legíveis por máquina
Os tokens de cor e de tipografia SHALL existir num arquivo versionado e legível por máquina dentro de `brand/tokens/`, que é a fonte da qual os consumidores leem.

#### Scenario: Site consome os tokens
- **WHEN** o site é construído
- **THEN** as cores e famílias tipográficas vêm do arquivo de tokens da marca

### Requirement: Cores para impressão
Cada cor da marca usada em logo ou material impresso SHALL ter um equivalente CMYK, com o perfil de conversão registrado, e uma lista de candidatos Pantone para comparação física. A referência Pantone final SHALL ficar marcada como "a definir na prova física" até que uma prova física a confirme.

#### Scenario: Ficha de cor para fornecedor
- **WHEN** um fornecedor de estampa ou bordado pede as cores da marca
- **THEN** o guia informa, para cada cor, os valores hexadecimal, RGB e CMYK (com o perfil) e os candidatos Pantone com o status da escolha

#### Scenario: Prova física realizada
- **WHEN** uma prova física define o Pantone de uma cor
- **THEN** os tokens e o guia passam a mostrar essa referência como confirmada, no lugar da lista de candidatos

### Requirement: Papéis tipográficos
A tipografia SHALL seguir estes papéis: Geist nos títulos e na interface, Newsreader no texto corrido dos artigos e Geist Mono no código. O logotipo SHALL NOT usar nenhuma dessas fontes, porque é um desenho próprio.

#### Scenario: Título de artigo
- **WHEN** um título de artigo é exibido
- **THEN** ele usa Geist

#### Scenario: Corpo do artigo
- **WHEN** o texto de um artigo é exibido
- **THEN** ele usa Newsreader, e os trechos de código usam Geist Mono

### Requirement: Fontes com licença aberta e auto-hospedáveis
As fontes da marca SHALL ter licença SIL OFL 1.1, e os arquivos SHALL ficar no repositório junto com o texto da licença, para que o site e os materiais não dependam de serviço de terceiros.

#### Scenario: Arquivos de fonte versionados
- **WHEN** alguém clona o repositório
- **THEN** encontra os arquivos da Geist, Newsreader e Geist Mono e as respectivas licenças OFL em `brand/fonts/`

### Requirement: Tema segue o sistema com alternância persistida
O site SHALL usar por padrão o tema (claro ou escuro) da preferência do sistema de quem lê, oferecer um controle para alternar e lembrar a escolha feita nesse controle nas visitas seguintes.

#### Scenario: Primeira visita
- **WHEN** alguém com o sistema em modo escuro visita o site pela primeira vez
- **THEN** o site aparece no tema escuro

#### Scenario: Escolha manual lembrada
- **WHEN** a pessoa troca para o tema claro e volta ao site depois
- **THEN** o site aparece no tema claro, mesmo com o sistema em modo escuro

#### Scenario: Sem piscar o tema errado
- **WHEN** uma página carrega para alguém que escolheu o tema escuro
- **THEN** a página não mostra o tema claro antes de aplicar o escuro
