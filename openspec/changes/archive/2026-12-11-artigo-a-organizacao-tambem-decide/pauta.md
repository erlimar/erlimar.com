# Pauta: A organização também decide

## Ideia

Saber escrever ADRs para um projeto já é razoável, mas uma empresa com dezenas ou centenas de projetos e várias equipes precisa decidir coisas que valem para todos. Registrar essas decisões de novo em cada projeto não se sustenta quando uma delas muda ou quando surge uma nova. Na Hibex, isso me levou a separar decisões da organização e decisões do projeto, cada uma em seu lugar, com um fluxo entre elas: portões na criação dos projetos e um pedido quando falta uma decisão, quando a necessidade do projeto conflita com a da organização ou quando há uma lacuna. O artigo conta os porquês por trás desse modelo e usa a documentação pública da arquitetura da Hibex como exemplo, sem depender dela.

## Tese

As decisões de arquitetura de um projeto são uma responsabilidade compartilhada: a organização decide o que precisa valer para todos e delimita as fronteiras, o engenheiro decide dentro delas, e quanto antes ele entende isso e passa a considerar as decisões da organização no dia a dia, mais assertivo ele se torna e mais tempo os seus projetos sobrevivem servindo ao propósito da empresa.

## Para quem

Engenheiros e arquitetos que já tomam decisões técnicas em projetos (e talvez já escrevam ADRs), em empresas com vários projetos e equipes; e quem lidera engenharia e precisa manter esses projetos coerentes entre si.

## O que o leitor leva

- A distinção entre decisão de projeto e decisão da organização, e um critério para saber de quem é cada uma.
- Por que as decisões da organização moram fora dos projetos, num lugar próprio e versionado, e chegam aos projetos por um caminho definido, em vez de serem copiadas à mão.
- Um fluxo para o que fazer quando a decisão não existe, quando conflita com a necessidade do projeto ou quando há uma lacuna: pedido à organização, nunca exceção local.
- A ideia de que isso não é torre de marfim nem burocracia: as equipes trabalham juntas, muitas vezes a mesma pessoa atua nos dois níveis, e o que separa é o caminho de cada decisão, não as pessoas.
- Por que, com agentes de IA executando o trabalho, as decisões da organização precisam estar escritas e versionadas, e não na memória de alguém ou de um agente.
- Diagramas que fixam a ideia: as duas camadas de decisão, o caminho de uma decisão e a propagação de uma mudança da organização para os projetos.

## Por que agora

O autor acabou de desenhar e documentar esse modelo para os projetos da Hibex, e ele está público em https://architecture.enterprise.hibex.net. Em 2026, com agentes de IA criando e alterando projetos em velocidade, decisões que não estão escritas num lugar com dono são reinventadas ou contrariadas a cada projeto.

## Tema, série e parte

- Tema: arquitetura
- Série: como-penso-engenharia-de-software-em-2026, parte 2

## Slug proposto

`a-organizacao-tambem-decide`

## Decisões do autor já registradas

- Na Hibex, o "mantenedor da arquitetura" do site é a equipe de engenharia da organização, e o "mantenedor da stack" é o engenheiro do projeto. O artigo usa os papéis, e não nomes de pessoas nem o tamanho da equipe.
- O artigo desconstrói a ideia de torre de marfim e burocracia: elas vêm de cultura, não do modelo, e não são a cultura da Hibex.
- Há uma seção sobre IA.
- Os diagramas são próprios do artigo, com a identidade deste site, e não seguem o visual do site da Hibex. O site da Hibex é só um exemplo da ideia.

Aprovada pelo autor em 2026-12-10.
