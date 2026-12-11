# conteudo/artigos/infraestrutura-e-requisito-desde-o-primeiro-dia Specification

## Purpose

Contrato do artigo "Infraestrutura é requisito desde o primeiro dia" (`/artigos/infraestrutura-e-requisito-desde-o-primeiro-dia/`), publicado em 2026-12-09 no tema Infra e Operação, parte 1 da série "Como penso engenharia de software em 2026".

## Requirements

### Requirement: Tese
O artigo SHALL defender que a infraestrutura faz parte do desenvolvimento e precisa nascer junto com o código, porque software que não sobrevive à produção não está pronto.

#### Scenario: Leitor termina o artigo
- **WHEN** alguém lê o artigo até o fim
- **THEN** entende por que a infraestrutura não é algo que outra equipe faz depois da implantação

### Requirement: Origem na experiência do autor
O artigo SHALL partir da experiência do autor numa auditoria de ISO 27001, que mudou sua visão sobre processo, sem apresentá-la como guia da norma.

#### Scenario: Leitor procura a norma
- **WHEN** alguém lê o artigo esperando um passo a passo da ISO 27001
- **THEN** encontra a norma como contexto da experiência, e não como assunto do artigo

### Requirement: Continuidade com RPO e RTO
O artigo SHALL explicar RPO e RTO em linguagem simples e defender que o plano de retomada só vale se for testado e se o teste for registrado.

#### Scenario: Leitor sem plano de continuidade
- **WHEN** alguém que nunca definiu RPO e RTO lê a seção
- **THEN** sabe o que cada número significa e que um backup nunca restaurado não conta como backup

### Requirement: Script e runbook
O artigo SHALL defender que toda ação recorrente vira script e toda ação rara vira runbook, e SHALL trazer um exemplo de runbook curto, com a data do último teste.

#### Scenario: Leitor quer começar um runbook
- **WHEN** alguém quer escrever o primeiro runbook da equipe
- **THEN** encontra no artigo um exemplo que pode usar como modelo

### Requirement: O que entra no primeiro dia
O artigo SHALL separar o que entra no primeiro dia, quando o sistema cresce e quando é auditado, e SHALL listar o mínimo do primeiro dia de forma concreta.

#### Scenario: Projeto novo
- **WHEN** alguém começa um projeto e lê a lista do primeiro dia
- **THEN** encontra itens concretos e baratos, como backup restaurável, migrations e logs desde o primeiro deploy

### Requirement: IA muda o custo e também opera
O artigo SHALL mostrar que a IA barateou a documentação e a automação de operação e que, em 2026, a IA também opera, por isso precisa seguir scripts revisados e runbooks, e nunca improvisar em produção.

#### Scenario: Leitor usa agentes em produção
- **WHEN** alguém que deixa agentes de IA acessarem produção lê a seção
- **THEN** entende que a mesma disciplina que protege pessoas protege a operação feita por IA

### Requirement: Lugar na série
O artigo SHALL se apresentar como a parte 1 da série e anunciar os próximos assuntos sem fixar a ordem das partes seguintes.

#### Scenario: Ordem da série muda
- **WHEN** o autor muda a ordem das próximas partes
- **THEN** o artigo continua correto, porque não promete números de parte para os assuntos seguintes
