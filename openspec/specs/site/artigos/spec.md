# site/artigos Specification

## Purpose

Define como os artigos são escritos no repositório e publicados no site: a ficha de cada artigo, a página do artigo, as listas, os temas (pilares), o feed RSS e a licença do conteúdo.

## Requirements

### Requirement: Artigo é um arquivo no repositório
Cada artigo SHALL ser um arquivo Markdown no repositório, com uma ficha validada no build contendo título, resumo, data de publicação, tema, e, opcionais, data de atualização, rascunho, imagem de prévia e projetos relacionados.

#### Scenario: Ficha incompleta
- **WHEN** um artigo não tem título, resumo, data ou tema
- **THEN** o build falha com uma mensagem que aponta o arquivo e o campo que falta

#### Scenario: Tema inválido
- **WHEN** o tema de um artigo não é um dos cinco pilares
- **THEN** o build falha e lista os temas válidos

### Requirement: Rascunhos não são publicados
Um artigo marcado como rascunho SHALL não aparecer no site publicado, em nenhuma lista, no RSS, no sitemap nem no destaque de `/links/`, mas SHALL aparecer no servidor de desenvolvimento local e no build de rascunhos, que nunca é publicado.

#### Scenario: Rascunho no build de produção
- **WHEN** o site é gerado para publicação com um artigo marcado como rascunho
- **THEN** não existe nenhuma página nem link para esse artigo

#### Scenario: Rascunho no build de rascunhos
- **WHEN** o build de rascunhos é gerado com um artigo marcado como rascunho
- **THEN** o artigo tem página, aparece nas listas com a faixa "RASCUNHO" na página dele, e nada desse build vai para o deploy

### Requirement: Página do artigo
A página `/artigos/<slug>/` SHALL mostrar o título, a data de publicação, a data de atualização quando houver, o tema com link para a página do tema, o tempo estimado de leitura e o texto, com largura de linha confortável para leitura.

#### Scenario: Artigo atualizado
- **WHEN** um artigo tem data de atualização
- **THEN** a página mostra as duas datas, deixando claro qual é a de publicação e qual a de atualização

#### Scenario: Linha de leitura
- **WHEN** o artigo é lido numa tela larga
- **THEN** as linhas do texto ficam com no máximo cerca de 75 caracteres

### Requirement: Código nos artigos
Blocos de código SHALL ter destaque de sintaxe com as cores de código dos tokens, nos dois temas, sem depender de JavaScript, e SHALL rolar na horizontal dentro do próprio bloco, sem alargar a página.

#### Scenario: Linha de código longa no celular
- **WHEN** um bloco de código tem uma linha mais larga que a tela
- **THEN** só o bloco rola na horizontal, e o resto da página continua dentro da largura

### Requirement: Imagens nos artigos
Imagens dentro de artigos SHALL exigir texto alternativo, SHALL ser otimizadas no build e SHALL ter dimensões declaradas para não deslocar o texto durante o carregamento.

#### Scenario: Imagem sem texto alternativo
- **WHEN** um artigo tem uma imagem sem texto alternativo
- **THEN** o build falha e aponta o arquivo e a imagem

### Requirement: Licença no rodapé do artigo
Cada artigo SHALL terminar com uma linha de licença CC BY-NC-ND 4.0, com o nome do autor e um link para o texto da licença.

#### Scenario: Leitor quer republicar
- **WHEN** alguém chega ao fim de um artigo
- **THEN** vê que pode compartilhar o texto citando o autor, sem uso comercial e sem modificações, e encontra o link da licença

### Requirement: Lista de artigos
A página `/artigos/` SHALL listar todos os artigos publicados, do mais recente para o mais antigo, com título, data, tema e resumo.

#### Scenario: Ordem da lista
- **WHEN** existem artigos publicados em datas diferentes
- **THEN** o mais recente aparece primeiro

### Requirement: Temas são os cinco pilares
Os temas SHALL ser fixos: Código, Arquitetura, Infra e Operação, Times e Liderança e Jornada Hibex. Cada tema SHALL ter uma página `/temas/<pilar>/` com uma descrição curta e seus artigos.

#### Scenario: Página de tema
- **WHEN** alguém abre a página de um tema que tem artigos
- **THEN** vê a descrição do tema e só os artigos daquele tema

### Requirement: Sem páginas vazias
Um tema sem artigos publicados SHALL não ter página nem aparecer em nenhum link. Enquanto não houver nenhum artigo publicado, a navegação SHALL não mostrar "Artigos" e o RSS SHALL não ser anunciado.

#### Scenario: Tema ainda sem artigos
- **WHEN** nenhum artigo publicado é do tema Infra e Operação
- **THEN** `/temas/infra-e-operacao/` não existe e nenhuma página tem link para ele

### Requirement: Feed RSS
O site SHALL publicar `/rss.xml` com os artigos publicados, cada um com título, link, data, resumo e tema, e SHALL anunciar o feed no cabeçalho HTML das páginas.

#### Scenario: Leitor de feeds
- **WHEN** alguém adiciona erlimar.com num leitor de feeds
- **THEN** o leitor encontra o feed e mostra os artigos com título, data e resumo

### Requirement: Navegação entre artigos
O fim de cada artigo SHALL oferecer o caminho para continuar lendo: o artigo anterior e o seguinte, ou outros artigos do mesmo tema, quando existirem.

#### Scenario: Único artigo publicado
- **WHEN** só existe um artigo publicado
- **THEN** a página não mostra blocos vazios de "anterior", "seguinte" ou "relacionados"
