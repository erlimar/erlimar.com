# site/licencas-e-documentacao Specification

## Purpose

Define como o repositório público deixa claro o que cada parte permite (código em MIT, conteúdo em CC BY-NC-ND 4.0, marca reservada, fontes em OFL 1.1) e a documentação que apresenta o projeto e ensina a trabalhar nele: README, CONTRIBUTING e a documentação de apoio.

## Requirements

### Requirement: Código do site em MIT
O arquivo `LICENSE` na raiz SHALL conter a licença MIT em nome de Erlimar Silva Campos, e o próprio arquivo SHALL indicar que ela vale só para o código do site, e não para o conteúdo, a marca ou as fontes.

#### Scenario: Reúso do código
- **WHEN** alguém lê o `LICENSE` para saber se pode reaproveitar o código do site
- **THEN** encontra a licença MIT e o aviso apontando onde estão as licenças das outras partes

### Requirement: Conteúdo em CC BY-NC-ND 4.0
O arquivo `LICENSE-CONTENT` SHALL conter a licença CC BY-NC-ND 4.0 e SHALL dizer a quais pastas ela se aplica: artigos, páginas de conteúdo, projetos e as imagens que os acompanham.

#### Scenario: Republicação de um artigo
- **WHEN** alguém quer republicar um artigo do site
- **THEN** encontra no `LICENSE-CONTENT` as condições: citar o autor, sem uso comercial e sem modificações

### Requirement: Marca reservada
`brand/` inteiro, incluindo o gerador em `brand/src/`, SHALL continuar com todos os direitos reservados, conforme `brand/guia/licenca.md`, exceto `brand/fonts/`, que segue a OFL 1.1.

#### Scenario: Uso do gerador da marca
- **WHEN** alguém pergunta se pode usar o código de `brand/src/` sob a MIT
- **THEN** o `LICENSE`, o README e `brand/guia/licenca.md` deixam claro que não, porque o gerador contém o desenho da marca

### Requirement: Tabela de licenças
O README SHALL ter uma seção de licenças com uma tabela que relaciona cada parte do repositório (código do site, conteúdo, marca e fontes) à sua licença e ao arquivo que a contém.

#### Scenario: Dúvida sobre uma pasta
- **WHEN** alguém quer saber a licença de qualquer pasta do repositório
- **THEN** encontra a resposta na tabela do README

### Requirement: Licenças visíveis no site
O rodapé do site SHALL ter um link para a página `/licencas/`, que explica em linguagem simples as licenças do conteúdo, do código, da marca e das fontes, com links para os textos completos.

#### Scenario: Leitor quer saber se pode citar
- **WHEN** alguém procura no site se pode reproduzir um texto
- **THEN** encontra pelo rodapé a explicação das licenças

### Requirement: README apresenta o projeto
O `README.md` SHALL apresentar o projeto: imagem da marca, rótulo, o que o site é, a stack, como rodar localmente, a estrutura de pastas, como publicar um artigo e um projeto, o fluxo de trabalho com IA e OpenSpec, o link do site e as licenças.

#### Scenario: Visitante no GitHub
- **WHEN** alguém abre o repositório no GitHub pela primeira vez
- **THEN** entende em poucos segundos que é o site pessoal de Erlimar Silva Campos, feito do zero com IA e OpenSpec, e encontra o link para o site

#### Scenario: Primeiro build local
- **WHEN** alguém segue só o README numa máquina com os pré-requisitos
- **THEN** consegue rodar o site localmente

### Requirement: CONTRIBUTING com pré-requisitos e fluxo
O `CONTRIBUTING.md` SHALL listar os pré-requisitos para trabalhar no site, na marca e com agentes de IA, organizados por papel, como instalá-los, como preparar e verificar uma máquina nova, como validar uma mudança antes do push e como funciona o fluxo de mudanças com OpenSpec. SHALL deixar claro que o repositório é pessoal e não aceita contribuições de conteúdo.

#### Scenario: Alguém abre uma issue com correção
- **WHEN** alguém quer sugerir uma correção técnica no site
- **THEN** o CONTRIBUTING explica o que é aceito e como propor

#### Scenario: Máquina nova do autor
- **WHEN** o autor abre o repositório numa máquina nova para trabalhar com o agente
- **THEN** o CONTRIBUTING o leva ao script de preparo, à verificação do ambiente e aos passos manuais que restam

### Requirement: Documentação de manutenção
O repositório SHALL ter em `docs/` a documentação de manutenção que não cabe no README: pelo menos o domínio (`docs/dominio.md`), como escrever conteúdo (`docs/conteudo.md`, com os campos das fichas de artigo e de projeto) e o guia de editoração de artigos com o agente de IA (`docs/artigos.md`).

#### Scenario: Escrever um artigo novo
- **WHEN** o autor quer saber os campos obrigatórios de um artigo
- **THEN** encontra todos em `docs/conteudo.md`, com um exemplo

#### Scenario: Começar um artigo com o agente
- **WHEN** o autor quer escrever um artigo novo ou atualizar um publicado com o agente
- **THEN** encontra em `docs/artigos.md` como pedir, as fases, o que ele aprova em cada uma, como ver o rascunho no site e em PDF, inclusive numa sessão pelo celular, e como publicar
