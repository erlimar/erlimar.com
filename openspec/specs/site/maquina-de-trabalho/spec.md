# site/maquina-de-trabalho Specification

## Purpose

Define o que uma máquina precisa ter para trabalhar neste repositório (no site, na marca e com o agente de IA), como preparar uma máquina nova e como conferir se o ambiente está completo.

## Requirements

### Requirement: Lista única de pré-requisitos
O repositório SHALL ter uma única lista dos pré-requisitos da máquina de trabalho, cobrindo o site, a marca e o agente de IA. Cada item SHALL dizer para que serve, qual papel precisa dele e como instalá-lo no Ubuntu.

#### Scenario: Ferramenta usada só pelo agente
- **WHEN** o agente precisa de uma ferramenta para ver ou gerar imagens ou PDFs, como renderizar páginas de um PDF
- **THEN** essa ferramenta está na lista, com o motivo e o comando de instalação

#### Scenario: Pré-requisito da marca
- **WHEN** alguém procura o que instalar para regerar a marca
- **THEN** encontra a resposta na lista única, e o `brand/README.md` aponta para ela em vez de repetir a lista

### Requirement: Preparo de uma máquina nova
O repositório SHALL ter um script que prepara uma máquina Ubuntu nova a partir de um clone do repositório: pacotes do sistema, Node na versão do `.nvmrc`, dependências do site e da marca e o Chromium usado pelo Playwright com as bibliotecas de sistema dele. O script SHALL poder ser rodado de novo sem estragar uma máquina já preparada.

#### Scenario: Máquina recém-instalada
- **WHEN** o autor clona o repositório num Ubuntu novo e roda o script de preparo
- **THEN** ao final o site gera com `npm run build`, a marca regera com `npm run brand` e a verificação do ambiente não acusa nenhuma falta, exceto o que o script declara que não instala

#### Scenario: Segunda execução
- **WHEN** o script é rodado numa máquina já preparada
- **THEN** ele termina sem erro e sem reinstalar o que já está na versão certa

### Requirement: O que o preparo não instala
O script de preparo SHALL não instalar o agente de IA nem a CLI do OpenSpec, nem fazer login em contas. Ao final, ele SHALL listar o que ficou para o autor, com o link ou o comando oficial de cada item.

#### Scenario: Fim do preparo
- **WHEN** o script termina
- **THEN** mostra os passos manuais restantes (instalar e entrar no agente, instalar a CLI do OpenSpec) e como fazer cada um

### Requirement: Verificação do ambiente
O comando `npm run ambiente` SHALL conferir cada pré-requisito da lista única e mostrar, para cada um, se está presente, a versão encontrada quando ela importa e, se faltar, como instalar. O comando SHALL não instalar nem alterar nada e SHALL terminar com erro quando faltar um pré-requisito obrigatório.

#### Scenario: Falta uma ferramenta
- **WHEN** a máquina não tem uma ferramenta obrigatória da lista
- **THEN** o comando aponta a ferramenta, o papel que precisa dela e o comando de instalação, e termina com código de erro

#### Scenario: Ambiente completo
- **WHEN** todos os pré-requisitos estão presentes
- **THEN** o comando termina com sucesso e mostra um resumo por papel (site, marca e agente)

#### Scenario: Início de uma sessão do agente
- **WHEN** o agente começa a trabalhar numa máquina que ele não conhece
- **THEN** pode rodar `npm run ambiente` para saber, sem instalar nada, se consegue gerar imagens, PDFs e o site

### Requirement: Pré-requisitos por papel
A lista e a verificação SHALL separar o que é obrigatório para cada papel (rodar o site, regerar a marca, trabalhar com o agente), para que quem só roda o site não seja obrigado a instalar as ferramentas da marca.

#### Scenario: Só o site
- **WHEN** alguém quer apenas rodar o site e pede a verificação só desse papel
- **THEN** a falta de ferramentas exclusivas da marca ou do agente aparece como aviso, e não como erro
