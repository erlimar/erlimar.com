# Spec Delta: marca/guia-da-marca

## Purpose

Define o guia público da marca "Erlimar", publicado em `/marca`: o que ele explica, as regras de uso e de não uso, os downloads, a licença de uso e os detalhes escondidos do "esc" que o site implementa.

## ADDED Requirements

### Requirement: Guia público em /marca
O site SHALL publicar o guia da marca em `/marca`, em pt-BR, acessível pela navegação secundária ou pelo rodapé, e o guia SHALL atender aos mesmos critérios de acessibilidade das demais páginas.

#### Scenario: Acesso ao guia
- **WHEN** alguém procura a marca a partir do rodapé do site
- **THEN** chega à página `/marca` com o guia completo

### Requirement: Conceito e história
O guia SHALL explicar o conceito da marca: os atributos (convidativo, humano, direto), o letreiro construído com retas, o significado do joão-de-barro, a interação do pássaro com o nome e o posicionamento "Do código à produção".

#### Scenario: Leitura do conceito
- **WHEN** alguém lê a seção de conceito do guia
- **THEN** entende por que o símbolo é um joão-de-barro e por que ele está pousado no nome

### Requirement: Especificação técnica de aplicação
O guia SHALL documentar as versões e variações de cor da marca, a área de proteção, os tamanhos mínimos em tela e em impressão, a tipografia, as cores com valores para tela e impressão e as regras para bordado e estampa.

#### Scenario: Consulta de tamanho mínimo
- **WHEN** um fornecedor precisa saber o menor tamanho de bordado para a versão completa
- **THEN** o guia informa esse tamanho em milímetros e a versão a usar abaixo dele

### Requirement: Usos corretos e incorretos com exemplos visuais
O guia SHALL mostrar exemplos visuais de uso correto e de uso incorreto. Os incorretos incluem, no mínimo: distorcer as proporções, mudar as cores fora das variações, separar ou reposicionar o pássaro, aplicar sobre fundo sem contraste, adicionar efeitos (sombra, contorno, degradê) e recriar o letreiro com uma fonte.

#### Scenario: Exemplo de não uso
- **WHEN** alguém consulta a seção de não uso
- **THEN** cada proibição aparece como imagem da aplicação errada, marcada como incorreta, com uma frase explicando o problema

### Requirement: Downloads da marca
O guia SHALL oferecer para download os arquivos-mestre vetoriais e as exportações em PNG das versões e variações de cor permitidas, organizados por versão.

#### Scenario: Baixar o logo para um evento
- **WHEN** um organizador de evento precisa do logo para divulgar uma palestra
- **THEN** encontra no guia o arquivo vetorial e o PNG da versão adequada, com a indicação de qual usar sobre fundo claro e sobre fundo escuro

### Requirement: Licença de uso da marca
O guia e o `brand/README.md` SHALL declarar que a marca é de uso reservado de Erlimar Silva Campos ("todos os direitos reservados"), e que o repositório ser público não concede licença sobre ela. O guia SHALL descrever o uso permitido para terceiros: referenciar ou divulgar o autor e o site, sem alterar a marca.

#### Scenario: Terceiro quer vender produto com a marca
- **WHEN** alguém consulta o guia querendo estampar a marca num produto para vender
- **THEN** o guia deixa claro que isso não é permitido sem autorização

### Requirement: Sem material de terceiros
O repositório e o guia SHALL NOT conter logos ou imagens de marcas de terceiros. As referências usadas na pesquisa ficam descritas em texto no design da change.

#### Scenario: Revisão do repositório
- **WHEN** o conteúdo de `brand/` e do guia é revisado antes da publicação
- **THEN** não há imagem de logo de terceiros em nenhum dos dois

### Requirement: Detalhes escondidos "esc"
O guia SHALL definir os detalhes escondidos baseados nas iniciais E·S·C, para o site implementar: uma nota ao apertar Esc, a 404 que volta ao início com Esc, as iniciais destacadas ao passar o cursor no rodapé e uma assinatura no console. O guia SHALL NOT usar uma tecla desenhada como elemento da marca.

#### Scenario: Tecla Esc numa página comum
- **WHEN** alguém aperta Esc numa página do site sem diálogo ou menu aberto
- **THEN** aparece uma nota discreta "e·s·c — Erlimar Silva Campos.", anunciada de forma educada a leitores de tela e que some sozinha

#### Scenario: Esc com um menu aberto
- **WHEN** alguém aperta Esc com um menu ou diálogo aberto
- **THEN** o Esc fecha o menu ou o diálogo, e a nota não aparece

#### Scenario: Página não encontrada
- **WHEN** alguém está na página 404 e aperta Esc
- **THEN** é levado para a página inicial

#### Scenario: Movimento reduzido
- **WHEN** a pessoa tem a preferência de movimento reduzido ativa
- **THEN** a nota e o destaque das iniciais aparecem sem animação
