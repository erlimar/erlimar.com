# site/paginas Specification

## Purpose

Define o mapa de páginas do site e o que cada página institucional mostra (início, sobre, hibex, agora, links, marca e não encontrado), além da regra de contato só por canais públicos e da ausência de currículo.

## Requirements

### Requirement: Mapa de páginas
O site SHALL publicar as rotas `/`, `/artigos/`, `/temas/<pilar>/`, `/series/<série>/`, `/sobre/`, `/hibex/`, `/projetos/`, `/videos/`, `/agora/`, `/links/`, `/marca/` e `/licencas/`, além da página de não encontrado. As URLs SHALL ser em pt-BR, sem data e terminadas em barra.

#### Scenario: Rota sem barra final
- **WHEN** alguém acessa `/sobre` sem a barra final
- **THEN** chega à página `/sobre/`

#### Scenario: Rota inexistente
- **WHEN** alguém acessa um endereço que não existe no site
- **THEN** recebe a página de não encontrado com status 404

#### Scenario: Página de série
- **WHEN** uma série tem ao menos uma parte publicada
- **THEN** a página `/series/<série>/` existe e é aceita pela verificação do mapa de páginas

### Requirement: Rotas reservadas para inglês
O prefixo `/en/` SHALL ficar reservado para uma versão futura em inglês, sem nenhuma página publicada nele e sem link para ele no site.

#### Scenario: Acesso a /en/
- **WHEN** alguém acessa `/en/`
- **THEN** recebe a página de não encontrado

### Requirement: Página inicial
A página inicial SHALL mostrar o nome, o rótulo "Do código à produção", uma apresentação de duas a três linhas em primeira pessoa, os artigos mais recentes e o vídeo mais recente, nessa ordem de importância.

#### Scenario: Primeira visita
- **WHEN** alguém abre a página inicial no celular
- **THEN** vê o nome, o rótulo e a apresentação sem rolar, e logo abaixo os artigos mais recentes

#### Scenario: Sem vídeo disponível
- **WHEN** o feed de vídeos não tem nenhum vídeo no momento do build
- **THEN** a página inicial é gerada sem o bloco de vídeo, sem espaço vazio nem mensagem de erro

### Requirement: Página Sobre
A página `/sobre/` SHALL contar a trajetória profissional do autor como uma história em primeira pessoa e SHALL terminar com os canais de contato.

#### Scenario: Leitura da trajetória
- **WHEN** alguém lê a página Sobre
- **THEN** entende o caminho do autor do código à produção, sem encontrar uma lista de cargos com datas de entrada e saída

### Requirement: Sem currículo
O site SHALL não publicar currículo em nenhuma forma: nem página, nem arquivo para download, nem lista cronológica de empregos.

#### Scenario: Procura por currículo
- **WHEN** alguém procura no site por "currículo", "CV" ou um arquivo PDF de currículo
- **THEN** não encontra nenhum

### Requirement: Contato só por canais públicos
O site SHALL oferecer como contato apenas os links para LinkedIn, GitHub e YouTube do autor. O site SHALL não publicar endereço de e-mail, telefone nem formulário de contato.

#### Scenario: Procura por contato
- **WHEN** alguém procura como falar com o autor
- **THEN** encontra no rodapé e na página Sobre os links para LinkedIn, GitHub e YouTube

#### Scenario: Nenhum e-mail publicado
- **WHEN** alguém procura um padrão de endereço de e-mail ou um link `mailto:` em todas as páginas e arquivos gerados
- **THEN** não encontra nenhum

### Requirement: Canais apontam para perfis atuais
Os links de contato SHALL apontar para `https://www.linkedin.com/in/erlimar`, `https://github.com/erlimar` e `https://www.youtube.com/@erlimar`, definidos num único lugar do código. O site SHALL não citar os canais e projetos antigos E5R.

#### Scenario: Troca de um canal
- **WHEN** o endereço de um canal muda
- **THEN** basta alterar um único valor para que todas as páginas usem o novo endereço

### Requirement: Página Hibex
A página `/hibex/` SHALL apresentar o que o autor faz na Hibex Solutions e a jornada de fundar a empresa, em primeira pessoa, com links para `https://hibex.co`. Ela SHALL não copiar textos publicados no site ou no blog da Hibex.

#### Scenario: Visitante interessado na empresa
- **WHEN** alguém lê a página Hibex e quer saber mais sobre os serviços
- **THEN** encontra o link para o site da Hibex

### Requirement: Página Agora
A página `/agora/` SHALL dizer em poucos parágrafos o que o autor está fazendo no momento e SHALL mostrar a data da última atualização.

#### Scenario: Página desatualizada
- **WHEN** alguém lê a página Agora
- **THEN** vê quando ela foi atualizada pela última vez

### Requirement: Página de links
A página `/links/` SHALL funcionar como "link na bio": avatar, nome, rótulo, um destaque para o conteúdo mais recente e botões grandes para o site, LinkedIn, GitHub e YouTube. Ela SHALL não ter o cabeçalho nem a navegação do site.

#### Scenario: Visita vinda de uma rede social
- **WHEN** alguém abre `/links/` no celular a partir de um perfil numa rede social
- **THEN** vê todos os botões sem rolar a tela, em tamanho fácil de tocar

#### Scenario: Destaque do conteúdo mais recente
- **WHEN** o build encontra um artigo ou vídeo publicado
- **THEN** o primeiro botão leva ao conteúdo mais recente entre os dois, com o título dele

#### Scenario: Volta para o site
- **WHEN** alguém em `/links/` quer conhecer o site
- **THEN** o botão do site leva à página inicial

### Requirement: Página da marca
A página `/marca/` SHALL publicar o guia da marca a partir de `brand/guia/`, na ordem conceito, aplicação, downloads e licença, com as imagens e os downloads servidos pelo próprio site e todos os links funcionando.

#### Scenario: Download de um arquivo da marca
- **WHEN** alguém clica num link da seção de downloads
- **THEN** recebe o arquivo correspondente de `brand/dist/`, servido pelo site

#### Scenario: Guia atualizado
- **WHEN** o conteúdo de `brand/guia/` muda e o site é reconstruído
- **THEN** a página `/marca/` mostra o conteúdo novo, sem cópia manual

### Requirement: Página de não encontrado
A página de não encontrado SHALL seguir o texto e o comportamento definidos em `brand/guia/esc.md`, com o link "Voltar ao início" sempre visível.

#### Scenario: Endereço errado
- **WHEN** alguém chega à página de não encontrado
- **THEN** vê "Página não encontrada.", a instrução do Esc e o link para o início
