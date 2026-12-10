# Spec Delta: site/series

## Purpose

Define como o site apresenta séries de artigos: a série como conteúdo, a ligação de cada artigo a uma série e a uma parte, a indicação da série no artigo e nas listas, a página da série e o total de partes, que só aparece em séries concluídas.

## ADDED Requirements

### Requirement: Série é um arquivo no repositório
Cada série SHALL ser um arquivo Markdown no repositório, com título e descrição, validado no build. Uma série SHALL poder ser marcada como concluída.

#### Scenario: Série sem descrição
- **WHEN** um arquivo de série não tem título ou descrição
- **THEN** o build falha com uma mensagem que aponta o arquivo e o campo que falta

### Requirement: Artigo indica a série e a parte
A ficha de um artigo SHALL poder indicar uma série e o número da parte, um inteiro positivo. Um artigo sem série SHALL continuar funcionando exatamente como antes.

#### Scenario: Série inexistente
- **WHEN** um artigo indica uma série que não existe no repositório
- **THEN** o build falha e aponta o artigo e a série

#### Scenario: Parte repetida
- **WHEN** dois artigos publicados da mesma série têm o mesmo número de parte
- **THEN** o build falha e aponta os dois artigos

#### Scenario: Artigo sem série
- **WHEN** um artigo não indica série
- **THEN** a página dele não mostra nenhum bloco ou indicação de série

### Requirement: Só partes publicadas contam
Rascunhos SHALL ficar fora de tudo o que o site mostra sobre a série: a lista de partes, a contagem, a parte seguinte e a página da série.

#### Scenario: Próxima parte em rascunho
- **WHEN** a parte 2 de uma série existe, mas está marcada como rascunho
- **THEN** a parte 1 publicada não mostra link nem menção à parte 2

### Requirement: Série no topo do artigo
A página de um artigo que pertence a uma série SHALL mostrar, junto ao título, o nome da série e o número da parte, com link para a página da série.

#### Scenario: Leitor chega pela parte 1
- **WHEN** alguém abre a parte 1 de uma série
- **THEN** vê, antes do texto, que o artigo é a parte 1 daquela série e consegue ir à página da série

### Requirement: Partes da série no fim do artigo
O fim de um artigo de série SHALL listar as partes publicadas em ordem de parte, com a parte atual marcada e sem link para si mesma, e SHALL oferecer o link para a parte seguinte, quando ela estiver publicada.

#### Scenario: Leitor termina a parte 1
- **WHEN** as partes 1 e 2 estão publicadas e alguém chega ao fim da parte 1
- **THEN** vê a lista com as duas partes, a parte 1 marcada como atual, e um link para a parte 2

#### Scenario: Parte mais recente de série aberta
- **WHEN** alguém chega ao fim da última parte publicada de uma série que não está concluída
- **THEN** não encontra link para uma parte seguinte nem texto provisório, como "em breve"

### Requirement: Total de partes só em série concluída
Enquanto a série não está concluída, o site SHALL mostrar só o número da parte ("Parte 2"). Quando a série está concluída, o site SHALL mostrar também o total de partes publicadas ("Parte 2 de 5").

#### Scenario: Série aberta
- **WHEN** uma série não está marcada como concluída
- **THEN** nenhuma página mostra um total de partes para ela

#### Scenario: Série concluída
- **WHEN** uma série com cinco partes publicadas é marcada como concluída
- **THEN** a parte 2 mostra "Parte 2 de 5"

### Requirement: Página da série
O site SHALL publicar a página `/series/<série>/` com o título, a descrição e as partes publicadas em ordem de parte, cada uma com título, data e resumo. A página SHALL existir só quando a série tem ao menos uma parte publicada.

#### Scenario: Série com partes publicadas
- **WHEN** alguém abre a página de uma série com duas partes publicadas
- **THEN** vê a descrição da série e as duas partes, a parte 1 primeiro

#### Scenario: Série sem partes publicadas
- **WHEN** uma série só tem rascunhos
- **THEN** a página da série não existe e nenhuma página tem link para ela

### Requirement: Série nas listas de artigos
Nas listas de artigos (página inicial, `/artigos/` e páginas de tema), um artigo de série SHALL mostrar o nome da série e o número da parte, sem mudar a ordem das listas, que continua por data.

#### Scenario: Lista de artigos
- **WHEN** a lista de artigos tem a parte 1 de uma série e um artigo sem série
- **THEN** só a parte 1 mostra a indicação da série, e os dois continuam ordenados por data
