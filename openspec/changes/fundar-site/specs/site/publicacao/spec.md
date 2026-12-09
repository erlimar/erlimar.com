# Spec Delta: site/publicacao

## Purpose

Define como o site chega ao ar: o build e o deploy automáticos no GitHub Pages, a reconstrução agendada, as verificações antes de publicar, o domínio `erlimar.com` com HTTPS e a documentação de como o DNS é configurado.

## ADDED Requirements

### Requirement: Deploy automático no GitHub Pages
Cada push na branch `main` SHALL gerar e publicar o site no GitHub Pages por meio do GitHub Actions, sem passo manual.

#### Scenario: Push na main
- **WHEN** o autor faz push de uma mudança na `main`
- **THEN** o site publicado reflete a mudança ao fim do workflow

### Requirement: Verificações antes de publicar
O workflow SHALL rodar as verificações do site (build, validação de conteúdo, links internos quebrados e acessibilidade automática) e SHALL não publicar se alguma falhar.

#### Scenario: Link interno quebrado
- **WHEN** uma mudança cria um link para uma página que não existe no site
- **THEN** o workflow falha, e a versão publicada anterior continua no ar

### Requirement: Reconstrução agendada
O site SHALL ser reconstruído e publicado automaticamente uma vez por dia, para atualizar os vídeos, mesmo sem push.

#### Scenario: Vídeo publicado sem mudança no repositório
- **WHEN** o autor publica um vídeo no YouTube e não faz nenhum push
- **THEN** o vídeo aparece no site em até 24 horas

### Requirement: Publicação manual
O workflow SHALL poder ser disparado manualmente pela interface do GitHub.

#### Scenario: Reconstrução sob demanda
- **WHEN** o autor quer atualizar o site sem esperar o agendamento
- **THEN** dispara o workflow manualmente e o site é publicado

### Requirement: Domínio erlimar.com com HTTPS
O site SHALL ser servido em `https://erlimar.com`, com HTTPS obrigatório, e `www.erlimar.com` SHALL redirecionar para `https://erlimar.com`.

#### Scenario: Acesso por HTTP
- **WHEN** alguém acessa `http://erlimar.com`
- **THEN** é redirecionado para `https://erlimar.com`

#### Scenario: Acesso pelo www
- **WHEN** alguém acessa `https://www.erlimar.com/sobre/`
- **THEN** chega a `https://erlimar.com/sobre/`

### Requirement: Domínio verificado
O domínio `erlimar.com` SHALL ser verificado na conta do GitHub do autor, para que nenhum outro repositório possa publicar nele.

#### Scenario: Tentativa de uso por outra conta
- **WHEN** outra conta do GitHub tenta configurar `erlimar.com` num repositório
- **THEN** o GitHub recusa, porque o domínio está verificado na conta do autor

### Requirement: Indexação só depois da aprovação do conteúdo
O site SHALL ser liberado para indexação somente depois de o autor aprovar os textos de estreia. Até lá, toda página SHALL ter `noindex` e o `robots.txt` SHALL bloquear todos os robôs, esteja o site no domínio ou no endereço de prévia do GitHub Pages.

#### Scenario: Site em revisão
- **WHEN** os textos de estreia ainda não foram aprovados
- **THEN** toda página servida em `erlimar.com` tem `noindex`, e o `robots.txt` responde com `Disallow: /`

### Requirement: Documentação do domínio
O repositório SHALL ter `docs/dominio.md` com o passo a passo para configurar o domínio do zero: verificação no GitHub, registros DNS (A, AAAA e CNAME do `www`), ativação no GitHub Pages, HTTPS e como conferir cada etapa.

#### Scenario: Reconfigurar o domínio
- **WHEN** o autor precisa refazer o apontamento depois de trocar de registrador
- **THEN** consegue fazer tudo seguindo só `docs/dominio.md`, incluindo como conferir que funcionou
