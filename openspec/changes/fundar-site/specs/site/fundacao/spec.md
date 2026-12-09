# Spec Delta: site/fundacao

## Purpose

Define a base do site erlimar.com: como ele é gerado, como consome a marca, o layout e a navegação comuns a todas as páginas, o tema, a acessibilidade, o desempenho e o que sobra do site antigo no repositório.

## ADDED Requirements

### Requirement: Site estático gerado a partir do repositório
O site SHALL ser gerado como arquivos estáticos a partir do conteúdo e do código versionados no repositório, por um único comando de build, sem servidor de aplicação, banco de dados nem área logada para escrever conteúdo.

#### Scenario: Build numa cópia limpa
- **WHEN** alguém clona o repositório, instala as dependências documentadas e roda o comando de build
- **THEN** obtém uma pasta com o site completo em HTML, CSS, JavaScript e imagens, pronta para ser servida por qualquer servidor de arquivos estáticos

#### Scenario: Publicar conteúdo novo
- **WHEN** o autor adiciona um arquivo de artigo ou projeto e faz push
- **THEN** o conteúdo aparece no site depois do build, sem nenhum passo manual fora do repositório

### Requirement: Só o essencial do repositório antigo é preservado
O repositório SHALL conter apenas o site novo, a marca (`brand/`) e a configuração de IA e OpenSpec (`openspec/`, `.agents/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`). Nenhum arquivo, dependência ou imagem do site antigo SHALL permanecer.

#### Scenario: Busca por restos do site antigo
- **WHEN** alguém procura no repositório por arquivos do Parcel, do Stylus, do yarn ou pelas imagens de logo antigas
- **THEN** não encontra nenhum

### Requirement: Cores e fontes vêm da marca
As cores do site e as famílias tipográficas SHALL vir de `brand/tokens/tokens.json` no build, e as fontes SHALL ser servidas pelo próprio site a partir de `brand/fonts/`, sem serviços de fontes de terceiros.

#### Scenario: Mudança de token
- **WHEN** um valor de cor muda em `brand/tokens/tokens.json` e o site é reconstruído
- **THEN** o site passa a usar o novo valor, sem nenhuma edição no código do site

#### Scenario: Sem requisições a terceiros para fontes
- **WHEN** uma página é carregada
- **THEN** todas as fontes vêm do domínio do próprio site

### Requirement: Papéis tipográficos
O site SHALL usar a Geist nos títulos e na interface, a Newsreader no texto corrido de artigos e páginas de leitura e a Geist Mono em código, datas e metadados técnicos, como definido nos tokens.

#### Scenario: Leitura de um artigo
- **WHEN** alguém abre um artigo
- **THEN** o título aparece em Geist, o corpo do texto em Newsreader e os blocos de código em Geist Mono

### Requirement: Tema claro e escuro
O site SHALL seguir a preferência de tema do sistema na primeira visita, oferecer um controle visível para alternar o tema e lembrar a escolha nas visitas seguintes, sem mostrar o tema errado durante o carregamento.

#### Scenario: Primeira visita em modo escuro
- **WHEN** alguém com o sistema em modo escuro visita o site pela primeira vez
- **THEN** o site aparece no tema escuro

#### Scenario: Escolha lembrada sem piscar
- **WHEN** a pessoa escolhe o tema claro e volta ao site com o sistema em modo escuro
- **THEN** a página já aparece no tema claro desde o primeiro quadro, sem passar pelo escuro

#### Scenario: Controle acessível
- **WHEN** alguém usa só o teclado ou um leitor de tela
- **THEN** alcança o controle de tema, que anuncia o tema atual e a ação que executa

### Requirement: Layout e navegação comuns
Todas as páginas, exceto `/links/`, SHALL ter o mesmo cabeçalho, com a marca levando ao início e a navegação principal, e o mesmo rodapé, com os canais de contato, os links de `/marca/` e das licenças, e o nome do autor.

#### Scenario: Navegação principal
- **WHEN** alguém está em qualquer página com o layout comum
- **THEN** consegue ir para início, artigos, projetos, vídeos e sobre a partir do cabeçalho, sendo que artigos e vídeos só aparecem quando há conteúdo publicado

#### Scenario: Página atual indicada
- **WHEN** alguém está numa seção da navegação principal
- **THEN** o item dessa seção é indicado visualmente e com `aria-current`

### Requirement: Navegação no celular
No celular, a navegação principal SHALL caber na tela sem rolagem horizontal. Se virar um menu, ele SHALL abrir e fechar pelo teclado, fechar com Esc e devolver o foco ao botão que o abriu.

#### Scenario: Menu fechado com Esc
- **WHEN** o menu está aberto no celular e a pessoa aperta Esc
- **THEN** o menu fecha, o foco volta ao botão do menu e a nota do "esc" não aparece

### Requirement: Mobile first e responsivo
Todas as páginas SHALL funcionar a partir de 320px de largura, sem rolagem horizontal, com texto legível sem zoom e áreas de toque de pelo menos 44×44px.

#### Scenario: Tela estreita
- **WHEN** uma página é aberta numa tela de 320px de largura
- **THEN** todo o conteúdo cabe na largura, e nenhum texto ou imagem é cortado

### Requirement: Acessibilidade WCAG 2.2 AA
Todas as páginas SHALL atender a WCAG 2.2 nível AA: estrutura de títulos correta, textos alternativos, foco visível, navegação completa pelo teclado, link para pular ao conteúdo e idioma declarado (`pt-BR`).

#### Scenario: Verificação automática
- **WHEN** a verificação automática de acessibilidade roda sobre todas as páginas geradas
- **THEN** não há nenhuma violação de nível A ou AA

#### Scenario: Pular para o conteúdo
- **WHEN** alguém aperta Tab ao abrir uma página
- **THEN** o primeiro elemento focado é o link para pular ao conteúdo principal

### Requirement: Movimento reduzido
Todas as animações e transições do site SHALL ser desativadas ou trocadas por mudanças instantâneas quando a pessoa tiver `prefers-reduced-motion: reduce`.

#### Scenario: Preferência por menos movimento
- **WHEN** alguém com `prefers-reduced-motion: reduce` troca o tema ou passa o cursor sobre elementos animados
- **THEN** as mudanças acontecem sem animação

### Requirement: Desempenho
Cada página SHALL funcionar sem JavaScript para ler o conteúdo, e o JavaScript usado SHALL ser só o necessário para o tema, o menu e os detalhes do "esc". As páginas SHALL atingir pelo menos 95 em desempenho, acessibilidade, boas práticas e SEO no Lighthouse em perfil móvel.

#### Scenario: JavaScript desligado
- **WHEN** alguém abre um artigo com o JavaScript desligado
- **THEN** lê o artigo inteiro e navega pelo site normalmente

#### Scenario: Medição no Lighthouse
- **WHEN** o Lighthouse em perfil móvel roda na home, num artigo, em `/projetos/` e em `/links/`
- **THEN** as quatro categorias ficam em 95 ou mais em todas essas páginas

### Requirement: Sem rastreamento
O site SHALL não usar analytics, pixels, cookies nem scripts de terceiros. Os únicos dados guardados no navegador SHALL ser a escolha de tema.

#### Scenario: Inspeção de rede
- **WHEN** alguém inspeciona as requisições de qualquer página
- **THEN** todas vão para o próprio domínio do site, inclusive as miniaturas dos vídeos, que são baixadas no build

### Requirement: Links externos
Links para fora do site SHALL ser identificáveis como externos para leitores de tela e SHALL abrir na mesma aba, sem enviar informação de origem além do domínio.

#### Scenario: Link para o LinkedIn
- **WHEN** um leitor de tela chega ao link do LinkedIn
- **THEN** o link é anunciado de forma que deixe claro que leva para fora do site
