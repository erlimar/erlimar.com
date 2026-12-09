# Spec Delta: site/projetos

## Purpose

Define como o site apresenta os projetos que o autor considera importantes: a lista em cards, a página de cada projeto com o depoimento do autor, as imagens de card e banner e o caso da Hibex, que aponta para a página `/hibex/`.

## ADDED Requirements

### Requirement: Projeto é um arquivo no repositório
Cada projeto SHALL ser um arquivo Markdown com uma ficha validada no build: título, resumo, período (início e fim opcional), papel do autor e situação (ativo, encerrado ou arquivado), além de tecnologias, site, código, imagem de card, banner, ordem e página própria, todos opcionais.

#### Scenario: Situação inválida
- **WHEN** a situação de um projeto não é ativo, encerrado nem arquivado
- **THEN** o build falha e aponta o arquivo e os valores válidos

#### Scenario: Projeto em andamento
- **WHEN** um projeto não tem data de fim
- **THEN** o período aparece como "desde <início>" ou "<início> até hoje"

### Requirement: Lista de projetos
A página `/projetos/` SHALL abrir com uma frase dizendo que ali estão projetos que o autor considera importantes e SHALL mostrar um card por projeto, com imagem, título, período, situação e resumo, inteiro clicável.

#### Scenario: Ordem dos cards
- **WHEN** projetos têm valor de ordem definido
- **THEN** aparecem primeiro, na ordem definida, seguidos dos demais do mais recente para o mais antigo

#### Scenario: Card acessível
- **WHEN** alguém navega pelos cards com o teclado ou com leitor de tela
- **THEN** cada card é um único link, anunciado pelo título do projeto

### Requirement: Página do projeto com depoimento
A página `/projetos/<slug>/` SHALL mostrar o banner, a ficha do projeto e o depoimento do autor em primeira pessoa, organizado em: do que se tratou, os desafios e o que aprendeu.

#### Scenario: Depoimento sem uma das seções
- **WHEN** o arquivo do projeto não tem uma das três seções do depoimento
- **THEN** o build falha e aponta a seção que falta

### Requirement: Links do projeto só quando existem
A página do projeto SHALL mostrar os botões "Visitar o site" e "Ver o código" apenas quando o projeto tiver esses endereços.

#### Scenario: Projeto sem código aberto
- **WHEN** um projeto tem site mas não tem repositório público
- **THEN** a página mostra só o botão do site

### Requirement: Imagens geradas quando faltam
Quando um projeto não tiver imagem de card ou banner próprios, o build SHALL gerar as duas a partir do modelo visual da marca, com o título do projeto. O banner, próprio ou gerado, SHALL ser a imagem de prévia da página do projeto.

#### Scenario: Projeto novo sem imagens
- **WHEN** o autor adiciona um projeto sem imagens
- **THEN** o card e o banner aparecem com o título do projeto sobre a paleta da marca, nos dois temas

#### Scenario: Imagem própria
- **WHEN** o projeto tem imagem de card própria
- **THEN** o card usa essa imagem, e nada é gerado para ela

### Requirement: Projeto com página própria
Um projeto com página própria definida SHALL ter o card apontando para essa página, e SHALL não ter página em `/projetos/<slug>/`.

#### Scenario: Card da Hibex
- **WHEN** alguém clica no card da Hibex Solutions em `/projetos/`
- **THEN** chega à página `/hibex/` do próprio site, e `/projetos/hibex/` não existe

### Requirement: Hibex é um projeto
A Hibex Solutions SHALL estar na lista de projetos, com página própria `/hibex/`, e a página `/hibex/` SHALL mostrar a mesma ficha de projeto (período, papel, situação e link para `https://hibex.co`), sem banner, antes do texto sobre a jornada. O banner gerado continua como imagem de prévia da página.

#### Scenario: Ficha na página da Hibex
- **WHEN** alguém abre `/hibex/`
- **THEN** vê a ficha do projeto Hibex no mesmo formato das páginas de projeto

### Requirement: Artigos relacionados ao projeto
A página de um projeto SHALL listar os artigos publicados que declaram esse projeto como relacionado, e SHALL omitir a seção quando não houver nenhum.

#### Scenario: Artigo sobre o projeto
- **WHEN** um artigo publicado declara o projeto como relacionado
- **THEN** o artigo aparece na página do projeto
