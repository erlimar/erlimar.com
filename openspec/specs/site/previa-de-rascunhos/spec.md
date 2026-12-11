# site/previa-de-rascunhos Specification

## Purpose

Permite ver os artigos em rascunho como vão ficar no site, sem publicá-los: num build local que inclui os rascunhos e num PDF do artigo, que o agente pode enviar ao autor numa sessão remota.

## Requirements

### Requirement: Build de rascunhos
O repositório SHALL ter um comando que gera o site com os artigos em rascunho incluídos, numa pasta própria, separada da pasta do build de publicação, e um comando para servir essa pasta localmente.

#### Scenario: Revisar um rascunho como no site
- **WHEN** o autor ou o agente roda o build de rascunhos e serve a pasta gerada
- **THEN** o artigo em rascunho aparece na sua página, nas listas, no tema e na série, como apareceria depois de publicado

### Requirement: Rascunho nunca é publicado
O build de rascunhos SHALL nunca ser publicado. O build de publicação e o deploy SHALL continuar sem nenhum rascunho, e a pasta do build de rascunhos SHALL ficar fora do controle de versão.

#### Scenario: Build de rascunhos antes do deploy
- **WHEN** o build de rascunhos é gerado e depois o site é publicado
- **THEN** o site publicado não tem nenhuma página, link ou entrada de feed de rascunho

### Requirement: Rascunho identificado
No build de rascunhos e no servidor de desenvolvimento, toda página de artigo em rascunho SHALL mostrar uma faixa "RASCUNHO" visível no topo, e todas as páginas desse build SHALL ter `noindex`.

#### Scenario: Página impressa ou capturada
- **WHEN** alguém vê o PDF ou um screenshot de um artigo em rascunho
- **THEN** a faixa "RASCUNHO" aparece, sem chance de confundir com o artigo publicado

### Requirement: PDF do artigo
O repositório SHALL ter um comando que recebe o slug de um artigo e gera o PDF da página dele a partir do build de rascunhos, com a aparência do site no tema claro, o texto selecionável e os links clicáveis. O comando SHALL funcionar para artigos publicados e em rascunho e SHALL dizer o caminho do arquivo gerado.

#### Scenario: Revisão pelo celular
- **WHEN** o autor, numa sessão remota pelo celular, pede para ver um artigo em rascunho
- **THEN** o agente gera o PDF, informa o caminho local e envia o arquivo na própria sessão, sem subi-lo para nenhuma plataforma

#### Scenario: Slug inexistente
- **WHEN** o comando recebe um slug que não corresponde a nenhum artigo
- **THEN** termina com erro e lista os slugs existentes

### Requirement: PDFs ficam fora do repositório
Os PDFs gerados SHALL ficar numa pasta local fora do controle de versão, com um nome que identifica o artigo e o momento da geração, para que versões sucessivas de um rascunho não se sobrescrevam.

#### Scenario: Duas revisões no mesmo dia
- **WHEN** o PDF do mesmo artigo é gerado duas vezes
- **THEN** existem dois arquivos distintos, e nenhum deles aparece no `git status`
