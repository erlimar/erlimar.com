---
titulo: Refiz meu site e marca usando IA
resumo: Em dois dias e 8 horas de trabalho ativo, saíram uma marca e um site do zero. A IA fez muito, mas o que decidiu o resultado foi saber para onde ir.
publicado: 2026-12-09
tema: codigo
---

Por muitos anos, o meu site ficou em desenvolvimento. Começava, parava e nunca chegava ao fim. A minha atenção estava toda na Hibex, e um site pessoal sempre ficava para depois.

Neste ano isso mudou. Quero contar a experiência de construir a [Hibex](/hibex/), falar da minha jornada usando IA e escrever sobre vários assuntos que não cabem só no contexto da empresa. Para isso eu precisava de um lugar meu. Decidi refazer tudo do zero, a marca e o site, e decidi fazer isso trabalhando junto com uma IA, o Claude Code, como teste de verdade.

Este artigo conta como foi, com números e com os erros do caminho.

## Como eu trabalhei

Não pedi "faz um site para mim". Trabalhei como trabalharia com um time: primeiro o que queremos, depois como, e só então o código.

Para isso usei o OpenSpec, uma forma de organizar o trabalho em mudanças. Cada mudança tem uma proposta, as especificações do que o resultado precisa cumprir, um desenho técnico e uma lista de tarefas. A IA escreveu esses documentos a partir das nossas conversas, eu revisei e aprovei, e só então ela começou a construir. Cada tarefa só era marcada como feita quando os testes provavam que estava feita.

Também combinamos de manter um diário de bordo, atualizado a cada sessão, com o tempo gasto, as minhas decisões e os erros da IA. É dele que vêm os números deste artigo.

## A marca

A primeira mudança foi a identidade visual. Começamos pela descoberta: o que eu faço, para quem eu escrevo e como quero soar. Daí saíram o posicionamento "Do código à produção", a voz em primeira pessoa e a separação entre mim e a Hibex: o site da Hibex fala "nós", e este site fala "eu".

Depois vieram as fontes, as cores e o símbolo. A IA propôs direções, e eu rejeitei várias: um "e." serifado que não dizia nada sobre mim e variantes que lembravam marcas antigas de navegador. Dessas rejeições saiu a ideia que ficou: um letreiro feito só de retas, com um joão-de-barro geométrico em pé dentro do nome, as pernas formando o A. O joão-de-barro constrói a própria casa com método e sem atalho, e é assim que eu vejo software, arquitetura, infraestrutura e empresa.

A IA escreveu um gerador que produz a marca inteira a partir de código: 230 imagens, entre versões, cores, ícones, arquivos de impressão e simulações de bordado e estampa. Se eu mudo uma medida do pássaro, tudo é refeito.

## O site

A segunda mudança foi este site. Planejamos juntos as páginas, o conteúdo, a publicação e o que não ia ter: sem currículo, sem e-mail publicado, contato só pelos meus canais.

Depois a IA implementou o plano. Base, layout, temas claro e escuro, artigos, projetos, vídeos, SEO, verificações e publicação automática no GitHub Pages saíram em 2 horas e 21 minutos de tempo ativo, com 6 mensagens minhas. O site tem 40 testes de unidade e 100 testes de navegador, além de verificações que impedem a publicação se houver um link quebrado, um e-mail ou telefone, um recurso carregado de fora ou um texto provisório.

Os textos, como este, foram escritos a partir das minhas respostas e só foram ao ar depois da minha aprovação.

## Os números

| Etapa | Tempo ativo | Minhas mensagens |
|---|--:|--:|
| Preparação | 16 min | 11 |
| Descoberta e identidade visual | 3 h 23 min | 37 |
| Planejamento do site | 1 h 02 min | 8 |
| Construção e publicação do site | 2 h 21 min | 6 |
| Textos de estreia | 1 h 21 min | 4 |
| **Total** | **8 h 23 min** | **66** |

Foram dois dias corridos, 5 sessões e 22 commits até a aprovação dos textos, sem contar este artigo.

**Como medi.** O tempo ativo soma os intervalos menores que 30 minutos entre mensagens consecutivas, minhas ou da IA, nos registros das sessões. Um intervalo maior conta como pausa, mesmo que eu estivesse revisando uma prévia ou a IA rodando um teste longo. Por isso o número é um piso, e não o tempo real de trabalho. As mensagens contadas são as que eu escrevi. O diário com o método e os números por etapa está no [repositório do site](https://github.com/erlimar/erlimar.com).

## O que a IA acelerou

- **Volume:** 230 imagens da marca, 140 testes e um guia com 179 links de download conferidos a cada build. Nada disso eu teria feito à mão no mesmo tempo.
- **Implementação:** com o plano aprovado, o site saiu quase sem a minha participação.
- **Os próprios erros:** os testes que ela mesma escreveu pegaram vários erros dela antes que eu visse qualquer coisa. Um caractere que a fonte não tinha, links que quebravam com o endereço de prévia, um cache que servia páginas velhas.
- **Pesquisa:** os valores de DNS do GitHub Pages foram conferidos na documentação oficial, e não tirados da memória.

## O que só a revisão pegou

- **O pássaro.** Revisando a marca, vi uma fresta entre as duas metades do bico e um canto faltando no olho, na versão pequena do símbolo. A IA tinha uma comparação automática de pixels para pegar esse tipo de coisa, e ela não detectou o defeito do olho.
- **A leitura.** Numa tela de 1920×1080, o texto estava pequeno e a coluna estreita. Os testes conferiam o limite de caracteres por linha, mas não o conforto de ler.
- **As escolhas.** A direção da marca, o que entra e o que não entra no site, as licenças e a história que eu conto. A IA não tinha como saber nada disso sem perguntar.

Alguns erros foram pegos por outras proteções. A IA exigiu nota máxima de SEO numa página que, de propósito, não deve aparecer em buscadores, e só a primeira publicação revelou o problema. Ela também registrou horários sem conferir o relógio da máquina, que estava 13 horas e meia atrasado. E, num teste, montou um comando que teria apagado um texto que eu acabara de aprovar. O controle de permissões da ferramenta bloqueou o comando antes de ele rodar.

## O que me surpreendeu

O que mais me surpreendeu foi o quanto a experiência conta. Saber desenvolver, já ter passado por processos reais de entrega e ter vivido produção fez toda a diferença no resultado. Quando as decisões certas são tomadas no início, a IA percorre o caminho com muito mais acerto. Quando não são, ela percorre o caminho errado com a mesma velocidade.

## Mais e melhor, ou mais pior

Em 2026, a IA não substitui o profissional. Ela potencializa o que ele é. O bom profissional entrega mais e melhor. O profissional ruim entrega mais também, só que "mais pior": mais código, mais rápido, com os mesmos erros de antes, agora em escala.

Para quem está começando a trabalhar com IA, o meu conselho é este: não ignore as matérias de engenharia de software. Se você não sabe o que é uma boa decisão de arquitetura, de testes, de segurança ou de operação, a IA vai tomar essas decisões por você. E, inevitavelmente, vai chegar um momento em que ela sozinha não consegue chegar do outro lado. Aprenda a direcionar a IA para potencializar aquilo que você é e sabe.
