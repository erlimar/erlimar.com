# conteudo/artigos/a-organizacao-tambem-decide Specification

## Purpose

Contrato do artigo "A organização também decide" (`/artigos/a-organizacao-tambem-decide/`), no tema Arquitetura, parte 2 da série "Como penso engenharia de software em 2026".

## Requirements

### Requirement: Tese
O artigo SHALL defender que as decisões de arquitetura de um projeto são uma responsabilidade compartilhada. A organização decide o que precisa valer para todos os projetos e delimita as fronteiras, e o engenheiro do projeto decide dentro delas. O engenheiro que considera as decisões da organização no dia a dia decide com mais acerto e faz projetos que duram e servem ao propósito da empresa.

#### Scenario: Leitor termina o artigo
- **WHEN** alguém lê o artigo até o fim
- **THEN** entende que nem toda decisão do projeto é do engenheiro do projeto, e que isso é uma condição para o software servir à organização, e não uma perda de autonomia

### Requirement: O problema das ADRs em escala
O artigo SHALL partir das ADRs como prática conhecida, nascida para registrar as decisões de um projeto. SHALL mostrar por que registrar em cada projeto as decisões que valem para todos não se sustenta numa empresa com muitos projetos e equipes, quando uma decisão muda ou quando surge uma nova.

#### Scenario: Leitor que já escreve ADRs
- **WHEN** alguém que já registra ADRs nos seus projetos lê a abertura
- **THEN** reconhece o problema de manter decisões comuns copiadas em vários projetos

### Requirement: Critério de quem decide
O artigo SHALL dar ao leitor um critério para separar decisão de projeto e decisão da organização. A pergunta central é se a decisão valeria para todo projeto. O artigo SHALL também mostrar que a organização declara o que deliberadamente deixa para o projeto decidir.

#### Scenario: Engenheiro diante de uma decisão
- **WHEN** alguém precisa decidir algo no seu projeto depois de ler o artigo
- **THEN** sabe perguntar se a decisão já existe na organização, se valeria para todos ou se é só do projeto

### Requirement: Dois lugares, um caminho entre eles
O artigo SHALL explicar que as decisões da organização moram num lugar próprio e versionado, separado dos projetos. Elas chegam aos projetos por um caminho definido e não são copiadas nem editadas à mão. Uma decisão de projeto declara quais decisões da organização cumpre e nunca contradiz uma delas, e uma mudança na organização se propaga por versão.

#### Scenario: Decisão da organização muda
- **WHEN** o leitor imagina que uma decisão comum a vários projetos mudou
- **THEN** entende como a mudança chega a cada projeto sem que alguém precise reescrever as decisões em todos eles

### Requirement: Pedido, nunca exceção local
O artigo SHALL descrever o fluxo para três casos: a decisão não existe, a necessidade do projeto conflita com a decisão da organização, ou há uma lacuna. Em cada um, o projeto não abre exceção: faz um pedido à organização, e até uma nova decisão vale a atual. O artigo SHALL apresentar o pedido como o canal pelo qual a organização aprende com os projetos.

#### Scenario: Projeto precisa de algo que a organização não permite
- **WHEN** alguém lê a seção pensando num conflito real do seu projeto
- **THEN** sabe que o caminho é registrar um pedido à organização, e não afrouxar a regra no próprio projeto

### Requirement: Processo e portões
O artigo SHALL mostrar que, além das decisões, a organização padroniza o processo de criar um projeto, com portões definidos. O exemplo é não escrever código antes de o projeto ter as suas decisões fundamentais tomadas.

#### Scenario: Leitor começa um projeto novo
- **WHEN** alguém que vai criar um projeto lê a seção
- **THEN** entende por que decidir as escolhas fundamentais antes do código, conferindo isso num portão, evita retrabalho

### Requirement: Não é torre de marfim
O artigo SHALL desconstruir a leitura de que decisões da organização significam torre de marfim ou burocracia. Os dois níveis trabalham juntos, e muitas vezes a mesma pessoa atua no projeto e nas decisões da organização. O que separa os níveis é o caminho de cada decisão, não as pessoas, e torre de marfim e burocracia vêm da cultura, não do modelo.

#### Scenario: Leitor cético com arquitetura central
- **WHEN** alguém que já sofreu com arquitetos distantes do dia a dia lê a seção
- **THEN** entende que o modelo separa caminhos de decisão, e não pessoas, e que o problema que ele viveu é cultural

### Requirement: Contraponto do advice process
O artigo SHALL citar o advice process descrito por Andrew Harmel-Law como contraponto descentralizado. SHALL mostrar que, mesmo nele, decisões que afetam muitos exigem consultar mais gente e que princípios comuns orientam as decisões.

#### Scenario: Leitor que prefere decisão descentralizada
- **WHEN** alguém que defende que qualquer engenheiro pode decidir lê o contraponto
- **THEN** vê que mesmo os modelos descentralizados reconhecem um nível de decisão acima do projeto

### Requirement: Exemplo da Hibex
O artigo SHALL usar o modelo de arquitetura da Hibex como exemplo do relato do autor, com o link para https://architecture.enterprise.hibex.net no começo. O artigo SHALL se sustentar sozinho, sem exigir que o leitor abra o site, e SHALL usar os papéis "equipe de engenharia da organização" e "engenheiro do projeto", sem nomes de pessoas e sem número de projetos ou de equipes.

#### Scenario: Leitor não abre o site da Hibex
- **WHEN** alguém lê o artigo sem clicar no link
- **THEN** entende a proposta completa, e o site aparece como lugar para ver o modelo em detalhe

### Requirement: Origem do modelo
O artigo SHALL contar que o modelo nasceu do estudo de um primeiro projeto construído antes das regras e citar alguns dos problemas que o motivaram, com a fonte da pesquisa.

#### Scenario: Leitor pergunta por que tanto processo
- **WHEN** alguém se pergunta se o modelo não é exagero
- **THEN** encontra os problemas concretos que custaram caro quando as regras chegaram tarde

### Requirement: A organização decide também para a IA
O artigo SHALL ter uma seção sobre IA. SHALL mostrar que, com agentes de IA criando e alterando projetos, as decisões da organização precisam estar escritas e versionadas, e não na memória de pessoas ou de agentes. O exemplo é o incidente que motivou a ORG-0027: um agente inventou um rótulo de versão em vez de perguntar.

#### Scenario: Leitor usa agentes nos projetos
- **WHEN** alguém que trabalha com agentes de IA lê a seção
- **THEN** entende que o agente só respeita fronteiras que estão escritas, e que, na dúvida, ele precisa perguntar em vez de inventar

### Requirement: Diagramas que fixam a ideia
O artigo SHALL ter ao menos três diagramas próprios, com a identidade visual do site e com texto alternativo que descreve o que mostram:
- as duas camadas de decisão, com a organização delimitando o espaço em que o projeto decide;
- o caminho de uma decisão, que pode ser cumprir a regra da organização, decidir no projeto ou pedir à organização;
- a propagação de uma mudança da organização para vários projetos, por versão.

#### Scenario: Leitor olha só os diagramas
- **WHEN** alguém percorre o artigo olhando só os diagramas
- **THEN** entende quem decide o quê, o que fazer diante de uma decisão e como uma mudança chega aos projetos

### Requirement: Afirmações com fonte
Toda afirmação sobre ADRs, sobre a Lei de Conway, sobre o advice process e sobre o modelo da Hibex SHALL corresponder a um item com fonte na pesquisa da change. As citações literais SHALL ser curtas e ter link. Nada da seção "Não confirmado" da pesquisa SHALL entrar no texto.

#### Scenario: Leitor confere uma citação
- **WHEN** alguém segue o link de uma afirmação ou citação do artigo
- **THEN** encontra na fonte o que o artigo diz

### Requirement: Limites
O artigo SHALL não ser um tutorial do modelo da Hibex nem dos seus scripts. SHALL não comparar frameworks de governança de arquitetura. SHALL não narrar um caso real de pedido à organização, e o fluxo de pedido SHALL ser descrito em geral.

#### Scenario: Leitor quer implantar o modelo
- **WHEN** alguém procura no artigo o passo a passo para reproduzir o modelo da Hibex
- **THEN** encontra os porquês e a ideia, e o link para o site como lugar dos detalhes

### Requirement: Lugar na série
O artigo SHALL se apresentar como a parte 2 da série. SHALL ligar-se à parte 1 pela ideia de que o software precisa sobreviver ao tempo e à organização. SHALL anunciar os próximos assuntos sem fixar números de parte.

#### Scenario: Ordem da série muda
- **WHEN** o autor muda a ordem das próximas partes
- **THEN** o artigo continua correto, porque não promete números de parte para os assuntos seguintes
