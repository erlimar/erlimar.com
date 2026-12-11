---
titulo: A organização também decide
resumo: Segunda parte da série "Como penso engenharia de software em 2026". Nem toda decisão de arquitetura de um projeto é do engenheiro do projeto, e entender isso cedo é o que faz o software durar e servir à empresa.
publicado: 2026-12-10
tema: arquitetura
serie: { id: como-penso-engenharia-de-software-em-2026, parte: 2 }
---

Quem trabalha há algum tempo com software já aprendeu que decisões de arquitetura precisam ser registradas. A forma mais conhecida é a ADR, o registro de decisão de arquitetura: um arquivo curto que diz o que foi decidido, em que contexto e com quais consequências. Saber escrever ADRs para um projeto já é razoável. O que pouca gente discute é o que acontece quando a empresa não tem um projeto, mas dezenas, às vezes centenas, tocados por várias equipes.

Nesse cenário, existem decisões que não são de nenhum projeto. São da organização. E o engenheiro que não percebe isso cedo passa a brigar com regras que ele nem sabia que existiam, ou pior, passa a ignorá-las.

Esta é a segunda parte da série sobre como eu penso engenharia de software em 2026. A primeira tratou da [infraestrutura como requisito desde o primeiro dia](/artigos/infraestrutura-e-requisito-desde-o-primeiro-dia/). Esta trata de quem decide o quê. O exemplo que uso é o modelo que desenhei para os projetos da Hibex, que está documentado e público em [architecture.enterprise.hibex.net](https://architecture.enterprise.hibex.net). Não é preciso abrir o site para acompanhar o artigo: aqui eu conto os porquês, e lá estão os detalhes.

## Uma ADR por projeto não escala

A proposta original de ADRs, de [Michael Nygard, em 2011](https://cognitect.com/blog/2011/11/15/documenting-architecture-decisions), guarda as decisões dentro do projeto, numeradas em sequência. O [adr.github.io](https://adr.github.io/) resume bem: o conjunto de ADRs de um projeto forma o "decision log" dele. Faz todo o sentido. A decisão fica perto do código que ela afeta, versionada junto com ele.

O problema aparece quando a mesma decisão vale para muitos projetos. Imagine que a empresa decidiu que toda aplicação autentica pelo mesmo provedor de identidade, que toda versão de ferramenta é fixa e que todo projeto tem backup testado. Onde essas decisões moram?

Se cada projeto escrever a sua cópia, o primeiro problema é a divergência: cada cópia é escrita de um jeito, com um detalhe a mais ou a menos. O segundo aparece quando a decisão muda. Alguém precisa lembrar de todos os projetos que a copiaram, e alguns vão ficar para trás. O terceiro é mais sutil. Quando a organização acrescenta uma decisão nova a projetos que já existem, ela entra no meio de uma sequência que já tem dezenas de decisões locais. Na Hibex, esse foi literalmente o motivo registrado na [primeira decisão do modelo](https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0001-registrar-decisoes-em-dois-niveis.html): numa sequência única, as decisões da organização e as do projeto se misturam, e os números colidem.

A resposta não é parar de registrar decisões no projeto. É reconhecer que existem dois níveis de decisão, e dar a cada um o seu lugar.

## Quem decide o quê

![Diagrama com duas camadas. A camada de fora é a organização, que decide o que vale para todos os projetos, como identidade e acesso, versões fixas, testes, implantação e backup. Dentro dela fica o projeto, que decide no espaço deixado em aberto, como fila, cache, busca e formato de API. A ADR do projeto declara quais decisões da organização cumpre e nunca as contradiz. Uma seta desce da organização para o projeto, marcada "versão", e outra sobe do projeto para a organização, marcada "pedido".](./camadas-de-decisao.svg)

A pergunta que separa os dois níveis é simples: **esta decisão valeria para todo projeto?** Se sim, ela não é do projeto. É da organização, mesmo que tenha surgido dentro de um projeto específico.

Na Hibex, isso virou duas famílias de decisão. As da organização se chamam ORG e nascem num repositório próprio, mantido pela equipe de engenharia da organização. As do projeto continuam sendo ADRs e nascem no repositório do projeto, aceitas pelo engenheiro do projeto. Cada família tem a sua numeração, e uma nunca colide com a outra.

O que eu acho mais importante nesse desenho é que a organização não decide só o que é obrigatório. Ela também declara o que deixa em aberto. No modelo da Hibex, [a lista é explícita](https://architecture.enterprise.hibex.net/06-modelo-zerado-e-lacunas.html): formato de API entre aplicações, fila, cache, busca, agendador, armazenamento de arquivos, internacionalização e integrações externas não são decididos pela organização. Quando o projeto precisar, vira ADR dele. Isso tira a dúvida do caminho. O engenheiro sabe onde está a cerca e sabe que dentro dela o campo é dele.

## Dois lugares, um caminho entre eles

As decisões da organização ficam num lugar só, versionado. Elas chegam aos projetos por um caminho definido, e não por cópia manual. Na Hibex, cada projeto recebe uma cópia trancada das decisões da organização, conferida por um manifesto. Ninguém edita essa cópia à mão. Ela só muda quando o projeto adota uma versão nova da arquitetura.

Do lado do projeto, duas regras fazem a ligação. A primeira é que toda ADR diz quais decisões da organização ela cumpre. A ADR de identidade de um projeto, por exemplo, declara que cumpre a decisão da organização sobre identidade e acesso. A segunda é a que mais pesa: [uma ADR nunca contradiz uma ORG](https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0002-uma-adr-nunca-contradiz-uma-org.html). Nem "por enquanto". Sem essa regra, uma decisão local poderia afrouxar uma regra comum só para destravar uma entrega, e a regra comum deixaria de ser comum sem que ninguém soubesse.

![Diagrama da propagação de uma mudança. À esquerda, as decisões da organização, num lugar só e versionado: a versão N tem a decisão de identidade em vigor, e a versão N+1 traz a nova decisão e o que cada projeto deve fazer. A decisão antiga não é apagada, fica marcada como substituída. Setas levam a versão N+1 a três projetos. O projeto A revê a ADR que cumpria a decisão antiga. O projeto B não tem nada a rever. O projeto C marca como atendido o pedido que originou a mudança.](./propagacao-por-versao.svg)

E quando uma decisão da organização muda? Ela não é reescrita. Como na ideia original de Nygard, a decisão antiga fica registrada e marcada como substituída, e a nova entra no lugar dela numa versão nova. Cada versão diz o que os projetos precisam fazer. O projeto que adota essa versão revê as próprias ADRs que cumpriam a decisão substituída, e só essas. Uma mudança feita uma vez, num lugar só, chega a todos os projetos pelo mesmo caminho.

## Pedido, nunca exceção local

Até aqui parece que a organização manda e o projeto obedece. Não é isso. O caminho tem duas mãos.

![Fluxograma do caminho de uma decisão. Começa em "Preciso decidir algo" e pergunta se a organização já decidiu isso. Se sim, pergunta se a decisão serve ao projeto: se serve, o engenheiro cumpre, e a ADR do projeto diz qual decisão da organização cumpre; se não serve, faz um pedido à organização. Se a organização não decidiu, pergunta se a decisão valeria para todo projeto: se sim, faz um pedido à organização; se não, decide no projeto, numa ADR aceita pelo engenheiro do projeto. O pedido à organização está em destaque, com a nota: nunca exceção local; até a nova versão, vale a decisão atual.](./caminho-de-uma-decisao.svg)

Há três situações em que o projeto precisa de algo que a organização ainda não dá:

- **a decisão não existe**, e ela valeria para todos;
- **a decisão existe, mas conflita** com uma necessidade real do projeto;
- **há uma lacuna**, algo que o modelo simplesmente não cobre.

Nas três, o projeto não abre exceção. Ele faz um pedido à organização. No modelo da Hibex, o pedido é anotado num arquivo do próprio projeto, levado ao repositório da arquitetura e atendido numa versão nova, que o cita. Enquanto isso, [vale a regra atual](https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0002-uma-adr-nunca-contradiz-uma-org.html): "Até uma versão nova mudar a ORG, vale a ORG." A frase que resume o princípio está na [visão geral do modelo](https://architecture.enterprise.hibex.net/01-visao-geral.html): "O que falta em cima vira pedido, nunca exceção local."

O pedido não é só um mecanismo de controle. É o canal pelo qual a organização aprende com os projetos. A organização erra e não enxerga tudo, e o modelo da Hibex é honesto sobre isso: ele mantém uma [lista pública do que ainda não cobre](https://architecture.enterprise.hibex.net/20-questoes-em-aberto-e-proximos-passos.html). Um dos itens é o caso de uma aplicação que chama a API de outra que usa um cadastro de usuários diferente. A regra atual de identidade não trata disso, e a resposta registrada é que o caso "pede uma ORG nova". É assim que a regra comum evolui: a partir do que os projetos encontram, e não da imaginação de quem está longe deles.

## O processo também é uma decisão

A organização não decide só tecnologia. Decide também como um projeto nasce. Na Hibex, todo projeto passa por [fases com portões definidos](https://architecture.enterprise.hibex.net/04-ciclo-de-vida-de-uma-stack.html). O mais importante deles é simples de dizer: "nenhum código antes de a stack estar definida." O projeto nasce com as escolhas fundamentais em aberto, como linguagem, banco e aplicações. Só passa para o código quando todas estão preenchidas, com as ADRs aceitas e as versões fixadas. Um script confere isso.

Pode parecer exagero, até você olhar de onde veio. O modelo nasceu do estudo de um primeiro projeto, construído antes de as regras existirem. A [lista do que custou caro](https://architecture.enterprise.hibex.net/apresentacao.html) ali é bem concreta:

- o design system foi adotado depois de as telas estarem prontas;
- a integração contínua usava versões flutuantes, do tipo `@latest`;
- o nome do produto mudou no meio do caminho.

Nenhum desses problemas é técnico no sentido difícil da palavra. Todos são decisões que chegaram tarde. A [decisão da organização sobre a stack tecnológica](https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0013-stack-tecnologica-escolhida-uma-vez.html) descreve o padrão com precisão: a tecnologia escolhida na conversa "é registrada depois, quando é registrada, e muda no meio do caminho".

## Isso não é torre de marfim

Quando falo de decisões da organização, a primeira reação que costumo ouvir é desconfiança. Arquiteto distante que nunca abriu o código. Comitê que leva semanas para responder. Formulário para pedir permissão. Eu entendo a reação, porque esse cenário existe. Mas ele vem da cultura, não do modelo.

Na prática, as duas pontas trabalham juntas, e não é raro que sejam a mesma pessoa. O arquiteto que atua num projeto específico muitas vezes é também quem participa das decisões da organização. O que o modelo separa não são as pessoas. São os caminhos. A decisão do projeto tem um caminho, o próprio projeto. A decisão da organização tem outro, num lugar próprio. E existe um fluxo claro entre os dois. Isso é o oposto de burocracia: ninguém precisa adivinhar onde uma decisão mora, nem a quem perguntar.

Mesmo quem defende a decisão descentralizada chega a algo parecido. No [advice process descrito por Andrew Harmel-Law](https://martinfowler.com/articles/scaling-architecture-conversationally.html), "anyone can make an architectural decision", desde que consulte quem será afetado e quem entende do assunto. Quanto maior o alcance da decisão, mais gente precisa ser consultada. E existem princípios comuns que orientam todas as decisões, de modo que contrariar um deles exige justificativa forte. Ou seja: mesmo no modelo mais descentralizado, há decisões acima do projeto. A diferença está em como elas são tomadas, e não em se elas existem.

Tem ainda a [Lei de Conway](https://www.melconway.com/Home/Conways_Law.html): os sistemas copiam a estrutura de comunicação da organização que os constrói. Se a comunicação entre projeto e organização for confusa, os sistemas também vão ser. Um caminho explícito entre os dois níveis é, também, uma decisão de arquitetura.

## A organização decide também para a IA

Em 2026, boa parte do trabalho num projeto é feita com agentes de IA. Isso muda a conta. Uma pessoa experiente na equipe carrega na cabeça as regras não escritas da empresa. Um agente não carrega nada que não esteja escrito.

Na Hibex, isso apareceu num caso pequeno e revelador. O site da própria arquitetura publicou o rótulo "Versão 0.4.0-em-construcao", um sufixo que nenhum documento decidia. O agente inventou o valor em vez de perguntar. Daí nasceu uma decisão da organização, a [ORG-0027, "Nada inventado; na dúvida, pergunte"](https://architecture.enterprise.hibex.net/decisoes/organizacao/ORG-0027-nada-inventado-na-duvida-pergunte.html), que diz uma coisa que vale para qualquer equipe: "O valor inventado tem a mesma aparência do valor conferido."

O mesmo modelo traz uma regra que eu levaria para qualquer empresa que usa agentes: [o que vale para todos os projetos não fica na memória do agente](https://architecture.enterprise.hibex.net/17-agentes-de-ia.html), vira regra escrita no lugar da organização. O agente explora, propõe e implementa. Quem aceita uma decisão continua sendo uma pessoa, e a fronteira que o agente respeita é a que está escrita. Decisão que só existe na cabeça de alguém, o agente vai contrariar, com toda a confiança, e mais rápido do que qualquer pessoa.

## O engenheiro que entende isso

Software empresarial existe para servir a uma organização. Quando a organização muda de rumo, o software precisa ir junto, e isso só acontece sem trauma se a mudança estiver clara nas decisões e nos processos. Não basta alguém avisar numa reunião.

Por isso eu acho que um engenheiro não deve ser pretensioso a ponto de achar que decide tudo no seu projeto. Boa parte das decisões já tem dono, e esse dono é a organização, que delimita as fronteiras. Outras são, sim, responsabilidade do engenheiro do projeto, e ele precisa assumi-las por inteiro. Saber de que lado está cada decisão não diminui ninguém. É o que permite decidir rápido o que é seu e pedir com clareza o que não é.

Quanto antes um engenheiro entende que as decisões dele andam junto com as da organização, mais assertivo ele fica. Na primeira parte desta série, eu disse que software que não sobrevive à produção não está pronto. Aqui vale a mesma ideia num prazo mais longo: um projeto que ignora as decisões da organização pode até ir para produção, mas não sobrevive ao tempo.

## As próximas partes

Esta foi a segunda parte. A ordem das próximas continua aberta. Na fila estão a arquitetura base que um projeto precisa ter de pé antes da primeira funcionalidade, as rotinas que verificam se ele continua de pé e o design system. A série termina com um artigo que junta tudo numa resposta só: como eu penso engenharia de software em 2026.
