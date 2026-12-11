# Pesquisa: A organização também decide

As páginas do site da arquitetura da Hibex foram lidas em 2026-12-10, quando o site estava na versão 0.8.0. A base de todas as URLs é `https://architecture.enterprise.hibex.net`. No site, "mantenedor da arquitetura" é o que o artigo chama de equipe de engenharia da organização, e "mantenedor da stack" é o engenheiro do projeto [autor]. "Stack" é o projeto: um repositório que entrega um produto.

## Fontes

### Exemplo: arquitetura da Hibex

- [Início](https://architecture.enterprise.hibex.net/): versão do site, histórico de versões e "por onde começar" por papel.
- [Apresentação](https://architecture.enterprise.hibex.net/apresentacao.html): por que o modelo existe, com os problemas que motivaram as regras.
- [01 Visão geral](https://architecture.enterprise.hibex.net/01-visao-geral.html): governança, versões e a regra de pedido em vez de exceção.
- [02 Princípios e regras](https://architecture.enterprise.hibex.net/02-principios-e-regras.html): o princípio "a camada de cima vence".
- [03 Conceitos e vocabulário](https://architecture.enterprise.hibex.net/03-conceitos-e-vocabulario.html): stack, ORG, ADR, lacuna, portão e os papéis (mantenedor, agente, usuário, operador).
- [04 Ciclo de vida de uma stack](https://architecture.enterprise.hibex.net/04-ciclo-de-vida-de-uma-stack.html): cinco fases, quatro portões, o caminho do pedido e a atualização por versão.
- [05 Anatomia do repositório](https://architecture.enterprise.hibex.net/05-anatomia-do-repositorio.html): partes trancadas da arquitetura e moldes que passam a ser do projeto.
- [06 Modelo zerado e lacunas](https://architecture.enterprise.hibex.net/06-modelo-zerado-e-lacunas.html): lacunas que o projeto preenche e o que a organização deliberadamente não decide.
- [07 ORGs e ADRs](https://architecture.enterprise.hibex.net/07-orgs-e-adrs.html): as duas famílias de decisão, quem aceita cada uma e os estados.
- [17 Agentes de IA](https://architecture.enterprise.hibex.net/17-agentes-de-ia.html): o que o agente faz e não faz, e por que regras não ficam na memória do agente.
- [18 Rotinas](https://architecture.enterprise.hibex.net/18-rotinas.html): registrar uma decisão e atualizar a arquitetura de uma stack.
- [20 Questões em aberto](https://architecture.enterprise.hibex.net/20-questoes-em-aberto-e-proximos-passos.html): o que o modelo ainda não cobre.
- [21 Visão do produto](https://architecture.enterprise.hibex.net/21-visao-do-produto.html): visão do produto e changes.
- [Índice de decisões](https://architecture.enterprise.hibex.net/decisoes/index.html): ORG-0001 a ORG-0028 e as ADRs da própria arquitetura.
- [ORG-0001](https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0001-registrar-decisoes-em-dois-niveis.html): registrar decisões em dois níveis.
- [ORG-0002](https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0002-uma-adr-nunca-contradiz-uma-org.html): uma ADR nunca contradiz uma ORG.
- [ORG-0013](https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0013-stack-tecnologica-escolhida-uma-vez.html): stack tecnológica escolhida uma vez, por critérios.
- [ORG-0027](https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0027-nada-inventado-na-duvida-pergunte.html): nada inventado; na dúvida, pergunte.

### Referências externas

- [Documenting Architecture Decisions, Michael Nygard, 2011-11-15](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions): o texto que propõe as ADRs. Cada ADR é de um projeto.
- [Architectural Decision Records, adr.github.io](https://adr.github.io/): define ADR e o "decision log" do projeto.
- [Lightweight Architecture Decision Records, Thoughtworks Technology Radar](https://www.thoughtworks.com/radar/techniques/lightweight-architecture-decision-records): recomenda ADRs no controle de versão, em "Adopt" desde 2017.
- [Scaling the Practice of Architecture, Conversationally, Andrew Harmel-Law, 2021-12-15](https://martinfowler.com/articles/scaling-architecture-conversationally.html): advice process, princípios de arquitetura e tech radar para decisões entre vários times.
- [Conway's Law, Melvin Conway](https://www.melconway.com/Home/Conways_Law.html): a estrutura de comunicação da organização molda o design dos sistemas. Artigo original de 1968.

## Dados e exemplos

### O problema: ADRs nasceram por projeto

- A proposta de Nygard guarda as ADRs dentro do projeto, numeradas em sequência (`doc/arch/adr-NNN.md`). Uma decisão revertida fica registrada e marcada como substituída: "If a decision is reversed, we will keep the old one around, but mark it as superseded." [fonte: https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions]
- "The collection of ADRs created and maintained in a project constitute its decision log." [fonte: https://adr.github.io/]
- O Radar da Thoughtworks recomenda guardar as ADRs no controle de versão, e não numa wiki ou num site. [fonte: https://www.thoughtworks.com/radar/techniques/lightweight-architecture-decision-records]
- Organizações produzem sistemas cuja estrutura copia a estrutura de comunicação da própria organização. [fonte: https://www.melconway.com/Home/Conways_Law.html]
- O contraponto descentralizado: no advice process, "anyone can make an architectural decision", desde que consulte quem é afetado e quem tem experiência. Princípios de arquitetura dão direção sem controle, e contrariar um princípio exige justificativa forte na ADR. O tech radar do time é "a lot more advisory in nature". [fonte: https://martinfowler.com/articles/scaling-architecture-conversationally.html]

### O exemplo da Hibex: duas famílias de decisão

- As decisões ficam em dois níveis: ORG (decisão da organização, ORG-NNNN, nasce no repositório da arquitetura) e ADR (decisão do projeto, ADR-NNNN, nasce no repositório do projeto). [fonte: https://architecture.enterprise.hibex.net/07-orgs-e-adrs.html]
- O motivo, segundo a ORG-0001: um projeto toma dezenas de decisões. Numa sequência única, as da organização e as do projeto se misturam, e os números colidem quando a organização acrescenta uma decisão a projetos que já existem. [fonte: https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0001-registrar-decisoes-em-dois-niveis.html]
- A ORG-0001 rejeitou três alternativas: reservar uma faixa de números para a organização; deixar as ORGs só como link para o repositório central, o que exigiria rede e daria a versão mais nova em vez da adotada; e usar documentos corridos sem numeração. [fonte: ORG-0001, link acima]
- Quem aceita a ORG é a equipe da organização; quem aceita a ADR é o engenheiro do projeto. [fonte: https://architecture.enterprise.hibex.net/07-orgs-e-adrs.html] [autor: equivalência dos papéis]
- Estados: ORG vai de proposta a aceita e a substituída. Uma ADR aceita não é reescrita: ou vira substituída, com link, ou ganha uma linha de revisão, o campo "Cumpre" ou notas. [fonte: 07, link acima]
- Toda ADR declara quais ORGs cumpre, no campo "Cumpre". O índice de decisões do projeto lista as ORGs primeiro e as ADRs depois. [fonte: 07, link acima]
- Exemplos de ORGs: ORG-0008 "OpenSpec para toda mudança", ORG-0009 "Desenvolvimento orientado a testes (TDD)", ORG-0010 "Versões fixas", ORG-0013 "Stack tecnológica escolhida uma vez, por critérios", ORG-0020 "Identidade e acesso com Keycloak", ORG-0022 "Backup e restauração", ORG-0027 "Nada inventado; na dúvida, pergunte". O site tem 28 ORGs aceitas. [fonte: https://architecture.enterprise.hibex.net/decisoes/index.html]

### Precedência e caminho de volta

- "a camada de cima vence" (princípio 9). [fonte: https://architecture.enterprise.hibex.net/02-principios-e-regras.html]
- "uma ADR nunca contradiz uma ORG". Sem essa regra, uma ADR local poderia afrouxar uma ORG "por enquanto", e a regra comum deixaria de ser comum sem que ninguém soubesse. [fonte: https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0002-uma-adr-nunca-contradiz-uma-org.html]
- "Até uma versão nova mudar a ORG, vale a ORG." [fonte: ORG-0002, link acima]
- A ADR decide dentro do que as ORGs deixam em aberto. Isto é uma paráfrase da ORG-0002, não uma citação literal. [fonte: ORG-0002, link acima]
- "O que falta em cima vira pedido, nunca exceção local." [fonte: https://architecture.enterprise.hibex.net/01-visao-geral.html]
- O caminho do pedido:
  1. O projeto anota o pedido em `docs/decisoes/pedidos-a-arquitetura.md`.
  2. A equipe da organização leva o pedido ao repositório da arquitetura.
  3. A versão que atende o pedido o cita na seção "Para as stacks".
  4. O projeto marca o pedido como atendido quando adota essa versão.

  [fonte: https://architecture.enterprise.hibex.net/04-ciclo-de-vida-de-uma-stack.html, https://architecture.enterprise.hibex.net/18-rotinas.html]
- Ao registrar uma decisão, o primeiro passo é perguntar se ela valeria para todo projeto. Se valer, a decisão é um pedido para virar ORG, e não uma ADR. [fonte: 18, link acima]
- Se o projeto editou uma parte da arquitetura, o atualizador recusa: volte a parte ao que era e leve o ajuste como pedido. [fonte: 18, link acima]
- Decisões ausentes que o modelo deixa para o projeto, como ADR própria quando surgirem: formato de API entre aplicações, fila, cache, busca, agendador, armazenamento de arquivos, internacionalização e integrações externas. [fonte: https://architecture.enterprise.hibex.net/06-modelo-zerado-e-lacunas.html]
- O modelo de projeto novo nasce com 94 lacunas `{{LACUNA:<id>}}`, de escolha ou de valor, que o projeto preenche na fase de definição. [fonte: 06, link acima]
- Exemplos de lacunas: `stack.linguagem`, `persistencia.banco`, `app.lista` (linguagem, banco e lista de aplicações). [fonte: 06, link acima]
- Entre as ADRs pré-escritas de cada projeto está a de identidade e acesso, que cumpre a ORG-0020. [fonte: https://architecture.enterprise.hibex.net/07-orgs-e-adrs.html]

### Propagação de mudanças

- As decisões da organização chegam ao projeto como cópia trancada em `docs/decisoes/organizacao/`, conferida por manifesto com sha256. Só mudam com uma versão nova da arquitetura e nunca são editadas à mão. Um hook barra a edição. [fonte: 04 e 05, links acima e https://architecture.enterprise.hibex.net/05-anatomia-do-repositorio.html]
- As partes da arquitetura (ORGs, scripts, hooks) são substituídas por inteiro a cada versão. Os moldes (AGENTS.md, README, ficha da stack, ADRs pré-escritas, CI) são copiados uma vez e passam a ser do projeto. [fonte: 05, link acima]
- O projeto adota uma versão `arquitetura-vX.Y.Z` com um script rodado a partir da tag. Depois, uma change `arquitetura-X-Y-Z` cumpre o "Faça na change" de cada versão e revê as ADRs que cumpriam uma ORG substituída. [fonte: 04 e 18, links acima]
- "quem instala a versão X é a versão X". [fonte: 18, link acima]
- Regra de compatibilidade das versões: a maior muda uma regra e o projeto precisa agir, a menor acrescenta sem exigir ação, e a correção muda só texto. [fonte: https://architecture.enterprise.hibex.net/01-visao-geral.html]
- Histórico de versões: da 0.1.0 (2026-10-26) à 0.8.0. A 1.0.0 só sai depois de usos reais. [fonte: https://architecture.enterprise.hibex.net/, https://architecture.enterprise.hibex.net/20-questoes-em-aberto-e-proximos-passos.html]

### Portões na criação de um projeto

- Cinco fases (nascimento, definição, fundação, produto, operação) e quatro portões. Exemplo: no portão 1, conferido por script, não sobra nenhuma lacuna, todas as ADRs pré-escritas estão aceitas e toda ferramenta tem versão exata. Até lá, o agente recusa pedidos de código. [fonte: https://architecture.enterprise.hibex.net/04-ciclo-de-vida-de-uma-stack.html]
- "nenhum código antes de a stack estar definida." [fonte: 04, link acima]
- O primeiro portão é que um agente que lê o AGENTS.md responda em que fase o projeto está. [fonte: 04, link acima]

### O porquê: o que dava errado antes

- A apresentação lista o que custa caro quando as regras são descobertas durante a construção: design system adotado depois das telas; testes E2E em que uma seção depende das anteriores; versões flutuantes na CI (`@latest`, `ubuntu-latest`); um papel só por aplicação, de modo que um perfil novo exige código; e o nome do produto trocado no meio do caminho. [fonte: https://architecture.enterprise.hibex.net/apresentacao.html]
- As regras saíram do estudo de uma primeira stack de produto, construída antes do modelo. [fonte: https://architecture.enterprise.hibex.net/20-questoes-em-aberto-e-proximos-passos.html]
- ORG-0013: uma tecnologia escolhida na conversa "é registrada depois, quando é registrada, e muda no meio do caminho". [fonte: https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0013-stack-tecnologica-escolhida-uma-vez.html]

### A organização também erra e evolui

- "Este repositório não conhece as stacks que o usam, nem as futuras." [fonte: 20, link acima]
- Alguns pontos que o modelo declara ainda não cobrir:
  - comunicação entre projetos por eventos ou filas;
  - aplicação sem interface;
  - ambientes além de local e produção;
  - aplicação que chama a API de outra em outro realm, o que "pede uma ORG nova";
  - a redação de uma regra da ORG-0020, que precisa de uma ORG que a substitua, porque ORG aceita não se reescreve.

  [fonte: 20, link acima]

### IA

- O agente de IA explora, propõe e implementa. Ele nunca aceita ADR, não escreve no Git, não faz deploy e não inventa valor. Git, deploy, infraestrutura e segredos são do mantenedor. [fonte: https://architecture.enterprise.hibex.net/17-agentes-de-ia.html, https://architecture.enterprise.hibex.net/]
- "o que vale para todas as stacks não fica na memória do agente — vira regra aqui". [fonte: 17, link acima]
- Incidente que motivou a ORG-0027: o site publicou o rótulo "Versão 0.4.0-em-construcao", um sufixo que nenhum documento decidia, porque o agente inventou o valor em vez de perguntar. "O valor inventado tem a mesma aparência do valor conferido." [fonte: https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0027-nada-inventado-na-duvida-pergunte.html]

### Do autor

- Na Hibex, a equipe de engenharia da organização trabalha os padrões gerais, ligados aos objetivos estratégicos. O engenheiro do projeto decide no escopo do projeto. [autor]
- Os dois níveis trabalham juntos. Não é incomum o arquiteto de um projeto ser também quem toma decisões organizacionais. O que separa é o caminho de cada decisão: as do projeto ficam no projeto, as da organização em outro lugar, e há um fluxo entre os dois. [autor]
- Torre de marfim e burocracia são questões de cultura, não do modelo, e não são a cultura da Hibex. [autor]
- O software empresarial sempre precisa atender às necessidades da organização. Quando é preciso redirecionar, isso fica claro em decisões e em processos. [autor]
- O modelo tem gates definidos e um fluxo de pedido de decisão para três casos: decisão ausente, conflito entre projeto e organização, e lacuna. [autor]

## Não confirmado

- Quantos projetos e equipes a Hibex tem hoje. O autor fala em "dezenas, às vezes centenas" como cenário geral de empresas, não como número da Hibex. O artigo não cita número da Hibex sem confirmação.
- O formato do pedido em `pedidos-a-arquitetura.md` e o prazo de resposta. O modelo do arquivo não está publicado no site.
- O estado das versões e do CHANGELOG. A página 01 diz que versões, CHANGELOG e o arquivo ARQUITETURA "são propostas desta visão", e a página 20 diz que foram decididas. A apresentação ainda mostra "rascunho para validação" com data de 2026-10-17.
- A frase "Um backup que nunca foi restaurado é uma suposição", atribuída à página 15, que não foi lida.
- As páginas 09 a 16 e 19 e as ORGs não listadas acima não foram lidas.
- Os trechos finais do artigo de Harmel-Law ("How to fail") não foram lidos no texto literal. Nada deles entra como citação.

## Perguntas ao autor

1. Você tem um caso real de pedido à organização que saiu de um projeto e virou ORG ou versão nova? Pode ser qualquer um: um conflito ou uma lacuna. Um caso concreto vale mais do que o fluxo abstrato.
2. Posso usar o incidente da ORG-0027 (o rótulo inventado pelo agente) como exemplo na seção de IA? Ele está público no site.
3. A primeira stack, construída antes do modelo, é o "porquê" mais forte. Posso contar que o modelo nasceu do estudo dela e citar dois ou três dos problemas da apresentação, como versões flutuantes e o design system adotado depois das telas?
4. Quer citar o advice process (Harmel-Law) como contraponto? Ele mostra que decisão descentralizada também precisa de princípios comuns. Ou o artigo fica só com a sua visão?
5. O link para o site da arquitetura entra no começo, como exemplo, ou no fim, como "para ver o modelo completo"?

## Respostas do autor (2026-12-10)

1. Caso real de pedido: sem resposta. O artigo não narra um caso real de pedido; o fluxo é descrito em geral, e o exemplo de lacuna usa o que o site declara em aberto (API entre realms "pede uma ORG nova").
2. Incidente da ORG-0027: pode usar.
3. Origem na primeira stack e os problemas da apresentação: pode usar.
4. Advice process (Harmel-Law) como contraponto: pode usar.
5. O link para o site da arquitetura entra no começo do artigo.
