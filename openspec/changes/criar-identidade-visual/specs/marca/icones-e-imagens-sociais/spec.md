# Spec Delta: marca/icones-e-imagens-sociais

## Purpose

Define os ícones do site (favicon, ícones de dispositivos e de PWA) e as imagens da marca para redes e compartilhamento de links: o modelo da imagem Open Graph, os avatares e os banners, com tamanhos, formatos e regras.

## ADDED Requirements

### Requirement: Favicon em múltiplos formatos
A marca SHALL fornecer um `favicon.ico` com as resoluções 16, 32 e 48px e um `favicon.svg`, os dois feitos a partir do símbolo reduzido.

#### Scenario: Navegador sem suporte a SVG
- **WHEN** um navegador sem suporte a favicon SVG carrega o site
- **THEN** ele usa o `favicon.ico`, com a resolução adequada ao contexto

### Requirement: Favicon SVG adaptado ao tema
O `favicon.svg` SHALL trocar as próprias cores conforme o tema claro ou escuro do sistema, para continuar visível nas barras de aba dos dois temas.

#### Scenario: Aba em modo escuro
- **WHEN** o sistema está em modo escuro e a aba do site é exibida
- **THEN** o favicon usa as cores para fundo escuro e fica claramente visível

### Requirement: Ícones de dispositivo e PWA
A marca SHALL fornecer um `apple-touch-icon` de 180×180px, ícones de 192×192px e 512×512px e um ícone maskable de 512×512px. O ícone maskable mantém o símbolo inteiro dentro da zona segura central (círculo de 80% do lado).

#### Scenario: Ícone maskable recortado
- **WHEN** um sistema aplica uma máscara circular ou arredondada ao ícone maskable
- **THEN** nenhuma parte do símbolo é cortada

#### Scenario: Atalho na tela inicial
- **WHEN** alguém adiciona o site à tela inicial de um iPhone
- **THEN** o ícone mostra o símbolo sobre um fundo da paleta, sem transparência

### Requirement: Manifesto do site
A marca SHALL fornecer um manifesto web com nome, nome curto, cor de tema e cor de fundo vindos dos tokens da marca, referenciando os ícones de PWA.

#### Scenario: Cores do manifesto
- **WHEN** o manifesto é lido
- **THEN** as cores de tema e de fundo correspondem a tokens da paleta

### Requirement: Modelo da imagem Open Graph
A marca SHALL definir um modelo de imagem de prévia de 1200×630px nos temas claro e escuro. O modelo contém a versão completa da marca, o título da página, o tema do artigo quando houver, e o rodapé "erlimar.com · do código à produção".

#### Scenario: Compartilhamento de um artigo
- **WHEN** a imagem de prévia de um artigo é gerada a partir do modelo
- **THEN** ela mostra a marca, o título do artigo, o tema e o rodapé, legíveis numa prévia pequena de rede social

#### Scenario: Título longo
- **WHEN** o título tem mais texto do que cabe em três linhas no tamanho padrão
- **THEN** o modelo reduz o tamanho do título até um mínimo definido e, se ainda não couber, corta com reticências, sem invadir a marca nem o rodapé

#### Scenario: Imagem padrão do site
- **WHEN** uma página sem imagem própria é compartilhada
- **THEN** usa-se uma imagem padrão do site, derivada do mesmo modelo, com o posicionamento no lugar do título

### Requirement: Avatar para redes
A marca SHALL fornecer um avatar quadrado de pelo menos 1024×1024px, com o símbolo centralizado de forma que continue inteiro e legível no recorte circular usado por GitHub, LinkedIn e YouTube.

#### Scenario: Recorte circular
- **WHEN** o avatar é exibido com máscara circular
- **THEN** o símbolo fica inteiro dentro do círculo, com margem

#### Scenario: Avatar pequeno
- **WHEN** o avatar é exibido a 32px, como numa lista de comentários
- **THEN** usa-se o arranjo com o símbolo reduzido e o pássaro continua reconhecível

### Requirement: Banners para redes
A marca SHALL fornecer banners nos tamanhos de cada rede: LinkedIn (1584×396px), YouTube (2560×1440px, com o conteúdo essencial na área segura central de 1546×423px) e a imagem de prévia do repositório no GitHub (1280×640px).

#### Scenario: Banner do YouTube em celular
- **WHEN** o banner do YouTube é exibido num celular, que mostra só a área segura
- **THEN** a marca e o texto essencial aparecem inteiros

#### Scenario: Banner do LinkedIn com a foto
- **WHEN** o banner do LinkedIn é exibido com a foto de perfil sobreposta no canto inferior esquerdo
- **THEN** nenhum elemento essencial fica sob a foto

### Requirement: Derivação a partir dos mestres
Todos os ícones e imagens sociais SHALL ser gerados pelo mesmo comando que gera as exportações do logotipo, a partir dos arquivos-fonte da marca.

#### Scenario: Mudança no símbolo
- **WHEN** o símbolo é ajustado nos arquivos-fonte e o comando de geração é executado
- **THEN** favicons, ícones, avatar, banners e o modelo Open Graph refletem o ajuste
