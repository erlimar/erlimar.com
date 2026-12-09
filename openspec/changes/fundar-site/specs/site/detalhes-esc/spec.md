# Spec Delta: site/detalhes-esc

## Purpose

Implementa no site os quatro detalhes escondidos do "esc" (as iniciais de Erlimar Silva Campos) definidos em `brand/guia/esc.md`: a nota da tecla Esc, a página de não encontrado, as iniciais no rodapé e a assinatura no console.

## ADDED Requirements

### Requirement: Nota da tecla Esc
Em qualquer página, exceto a de não encontrado, apertar Esc sem nenhuma camada aberta e sem foco num campo de texto SHALL mostrar a nota "e·s·c — Erlimar Silva Campos." no canto inferior, que some sozinha após 4 segundos.

#### Scenario: Esc numa página de artigo
- **WHEN** alguém lê um artigo e aperta Esc
- **THEN** a nota aparece no canto inferior e some depois de 4 segundos, sem mudar a URL nem a posição da leitura

#### Scenario: Esc repetido
- **WHEN** a nota está visível e a pessoa aperta Esc de novo
- **THEN** a nota some, e nenhuma segunda nota é aberta

#### Scenario: Clique fora da nota
- **WHEN** a nota está visível e a pessoa clica em outro ponto da página
- **THEN** a nota some

### Requirement: Esc respeita camadas abertas
Quando houver menu, diálogo ou outra camada aberta, ou quando um componente já tiver tratado a tecla, o Esc SHALL só fechar essa camada, e a nota SHALL não aparecer.

#### Scenario: Menu aberto no celular
- **WHEN** o menu de navegação está aberto e a pessoa aperta Esc
- **THEN** o menu fecha, e a nota não aparece

#### Scenario: Foco num campo de texto
- **WHEN** o foco está num campo de texto e a pessoa aperta Esc
- **THEN** a nota não aparece

### Requirement: Nota acessível
A nota SHALL ser anunciada por uma região `aria-live="polite"` que já existe vazia no carregamento, SHALL não receber foco e SHALL aparecer só por ação de quem lê. Com movimento reduzido, SHALL aparecer e sumir sem animação; sem ele, com esmaecimento de até 200 ms.

#### Scenario: Leitor de tela
- **WHEN** alguém com leitor de tela aperta Esc sem camada aberta
- **THEN** o leitor anuncia o texto da nota sem interromper a leitura em andamento, e o foco continua onde estava

### Requirement: Esc na página de não encontrado
Na página de não encontrado, o Esc SHALL levar à página inicial em vez de mostrar a nota, como uma navegação comum que entra no histórico. Se houver camada aberta, o primeiro Esc SHALL fechá-la, e só o seguinte leva ao início.

#### Scenario: Esc na 404
- **WHEN** alguém está na página de não encontrado, sem camada aberta, e aperta Esc
- **THEN** vai para a página inicial, e o botão "voltar" do navegador o traz de volta à 404

### Requirement: Iniciais no rodapé
O nome "Erlimar Silva Campos" no rodapé SHALL ser um elemento focável em que, com o cursor sobre ele ou com foco de teclado, as letras E, S e C acendem em petróleo, sem mudar o que o leitor de tela anuncia.

#### Scenario: Foco pelo teclado
- **WHEN** alguém chega ao nome no rodapé com Tab
- **THEN** as iniciais E, S e C ficam em petróleo, e o leitor de tela lê o nome normalmente, sem soletrar

#### Scenario: Movimento reduzido
- **WHEN** alguém com movimento reduzido passa o cursor sobre o nome
- **THEN** as letras mudam de cor na hora, sem transição

### Requirement: Assinatura no console
Cada carregamento de página SHALL escrever uma única vez no console a assinatura definida em `brand/guia/esc.md`, com a primeira linha estilizada em petróleo e negrito, sem erros, avisos nem links rastreados.

#### Scenario: Console aberto
- **WHEN** alguém abre o console do navegador numa página do site
- **THEN** vê a assinatura com o link para o repositório público do site, e nenhuma outra mensagem do site

### Requirement: Textos vêm do guia
Os textos dos quatro detalhes SHALL ser exatamente os definidos em `brand/guia/esc.md`.

#### Scenario: Conferência dos textos
- **WHEN** os textos exibidos pelo site são comparados com os de `brand/guia/esc.md`
- **THEN** são idênticos
