# conteudo/processo-editorial Specification

## Purpose

Define como um artigo do site nasce, é pesquisado, especificado, escrito, aprovado, publicado e atualizado com o agente de IA e o OpenSpec, e garante que todo artigo publicado tenha um contrato registrado.

## Requirements

### Requirement: Artigo novo é uma change
Todo artigo novo SHALL ser produzido numa change do OpenSpec com o schema `artigo`, cujo nome identifica o artigo. A change SHALL passar pelas fases pauta, pesquisa, spec do artigo e tarefas, nessa ordem, antes de o texto ser escrito.

#### Scenario: Autor tem uma ideia de artigo
- **WHEN** o autor pede ao agente um artigo novo
- **THEN** o agente cria uma change com o schema `artigo` e começa pela pauta, sem escrever o texto do artigo

### Requirement: Pauta
A pauta SHALL registrar a ideia do artigo, a tese, para quem ele é escrito, o que o leitor leva ao final, por que agora, o tema, a série e a parte quando houver, e o slug proposto. A pauta SHALL ser aprovada pelo autor antes da pesquisa.

#### Scenario: Pauta sem tese
- **WHEN** a pauta não diz qual é a tese do artigo
- **THEN** o agente pergunta ao autor antes de seguir para a pesquisa

### Requirement: Pesquisa com fontes
A pesquisa SHALL listar as fontes consultadas, os dados e exemplos que o artigo pode usar e, para cada dado, de onde ele veio: fonte externa com link, experiência do autor ou registro do repositório. Afirmações que não puderem ser confirmadas SHALL ficar marcadas como não confirmadas.

#### Scenario: Número sem fonte
- **WHEN** a pesquisa encontra um número que não consegue confirmar numa fonte ou com o autor
- **THEN** o número fica marcado como não confirmado e não entra no artigo sem a confirmação do autor

### Requirement: Spec do artigo é o contrato com o leitor
Cada artigo SHALL ter uma spec em `conteudo/artigos/<slug>` com o que o artigo promete ao leitor: a tese, o que o leitor sabe ou consegue fazer ao terminar, as afirmações que exigem fonte e os limites do que o artigo não trata. A spec SHALL não conter o texto do artigo.

#### Scenario: Revisão do texto contra a spec
- **WHEN** o texto do artigo fica pronto
- **THEN** cada requisito da spec do artigo pode ser conferido no texto, e o que não for atendido volta para revisão

### Requirement: Voz do autor
Todo artigo SHALL estar em pt-BR, em primeira pessoa do singular e com tom direto, seguindo o posicionamento "Do código à produção". O texto SHALL ser escrito para o site, e materiais antigos do autor SHALL servir só como referência, sem ser copiados.

#### Scenario: Agente escreve o primeiro rascunho
- **WHEN** o agente escreve o texto a partir da pauta, da pesquisa e da spec
- **THEN** o texto fala como o autor, em primeira pessoa, e não reaproveita trechos de blogs ou textos antigos

### Requirement: Aprovação explícita do autor
Nenhum artigo SHALL ser publicado sem a aprovação explícita do autor, dada depois de ele ver o artigo na prévia de rascunhos ou no PDF, e registrada com a data na tarefa de aprovação da change.

#### Scenario: Agente termina o texto
- **WHEN** o agente termina o texto e as revisões
- **THEN** o artigo continua como rascunho até o autor aprovar, e a aprovação fica registrada na change

### Requirement: Publicação e arquivamento
Publicar um artigo SHALL ser a última tarefa da change: tirar a marca de rascunho, ajustar a data de publicação e enviar à main. Depois de o artigo estar no ar, a change SHALL ser arquivada, e a spec do artigo passa a valer em `openspec/specs/conteudo/artigos/<slug>/`.

#### Scenario: Artigo no ar
- **WHEN** o deploy com o artigo termina com sucesso
- **THEN** a change é arquivada e a spec do artigo aparece entre as specs do projeto

### Requirement: Atualização relevante é uma change
Uma atualização relevante de um artigo publicado, que mude a tese, acrescente ou retire uma seção ou corrija um dado, SHALL ser feita numa change com o schema `artigo` que modifica a spec do artigo, e SHALL atualizar a data de atualização da ficha. Correções de digitação, de links ou de formatação SHALL poder ser feitas sem change.

#### Scenario: Dado corrigido
- **WHEN** o autor descobre que um número de um artigo publicado está errado
- **THEN** a correção passa por uma change que modifica a spec do artigo, e a página mostra a data de atualização

#### Scenario: Erro de digitação
- **WHEN** o autor encontra um erro de digitação num artigo publicado
- **THEN** a correção vai direto para a main, sem change e sem mudar a data de atualização

### Requirement: Todo artigo publicado tem spec
A verificação antes de publicar SHALL falhar quando um artigo publicado (sem a marca de rascunho) não tiver spec correspondente em `openspec/specs/conteudo/artigos/<slug>/` nem numa change ativa em `openspec/changes/`.

#### Scenario: Artigo publicado sem passar pelo processo
- **WHEN** alguém tira a marca de rascunho de um artigo que não tem spec
- **THEN** a verificação falha, aponta o artigo e explica que ele precisa de uma spec, e o site não é publicado
