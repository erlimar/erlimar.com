# site/conteudo-de-estreia Specification

## Purpose

Define o conteúdo com que o site estreia (os textos das páginas institucionais, o depoimento da Hibex e o primeiro artigo), como ele é escrito e aprovado, e o diário de bordo que dá base aos números e exemplos do primeiro artigo.

## Requirements

### Requirement: Voz e posicionamento
Todos os textos de estreia SHALL estar em pt-BR, em primeira pessoa do singular, com tom direto, e SHALL seguir o posicionamento "Do código à produção" e os atributos da marca (convidativo, humano, direto).

#### Scenario: Revisão de voz
- **WHEN** o autor lê qualquer texto de estreia
- **THEN** o texto fala como "eu", e não como empresa nem como terceira pessoa

### Requirement: Textos originais
Os textos de estreia SHALL ser escritos para este site. Materiais antigos (currículo, perfil do LinkedIn, blogs antigos, blog da Hibex, canais e projetos antigos) SHALL servir só como referência e SHALL não ser copiados nem citados como fonte.

#### Scenario: Comparação com o blog da Hibex
- **WHEN** um texto de estreia é comparado com os artigos do blog da Hibex
- **THEN** não há trechos copiados

### Requirement: Aprovação do autor
Nenhum texto de estreia SHALL ir ao ar sem a aprovação explícita do autor, registrada na tarefa correspondente.

#### Scenario: Texto rejeitado
- **WHEN** o autor pede ajustes num texto
- **THEN** o texto é revisado e volta para aprovação antes de ser publicado

### Requirement: Textos de estreia
O site SHALL estrear com textos aprovados para a página inicial, `/sobre/`, `/hibex/`, `/agora/`, o depoimento da Hibex, a frase de `/projetos/`, `/links/`, o rodapé, a página de não encontrado e as descrições dos cinco temas.

#### Scenario: Procura por texto provisório
- **WHEN** alguém procura nas páginas publicadas por textos de exemplo ou provisórios, como "lorem ipsum", "TODO" ou "em breve"
- **THEN** não encontra nenhum

### Requirement: Primeiro artigo
O site SHALL estrear com o artigo "Refiz meu site e marca usando IA". O que esse artigo precisa contar e cumprir SHALL estar na spec `conteudo/artigos/refiz-meu-site-e-marca-usando-ia`.

#### Scenario: Tese do artigo
- **WHEN** alguém quer saber o que o primeiro artigo precisa cumprir
- **THEN** encontra o contrato completo na spec do artigo, e esta spec registra só que ele fez parte da estreia

### Requirement: Diário de bordo
Durante a mudança, SHALL existir um diário na pasta da mudança, atualizado a cada sessão de trabalho, com datas e horários, o que foi feito, as decisões do autor que mudaram o rumo e os erros da IA encontrados na revisão. O diário é arquivado junto com a mudança.

#### Scenario: Fim de uma sessão
- **WHEN** uma sessão de trabalho na mudança termina
- **THEN** o diário tem uma entrada com o início, o fim e os acontecimentos relevantes da sessão

### Requirement: Artigo escrito por último
O primeiro artigo SHALL ser escrito depois de o site estar completo no endereço de prévia, para cobrir a jornada inteira, e SHALL ser o último texto aprovado antes do apontamento do domínio.

#### Scenario: Ordem da estreia
- **WHEN** o autor aprova o primeiro artigo
- **THEN** todos os outros textos de estreia já estão aprovados, e o próximo passo é apontar o domínio
