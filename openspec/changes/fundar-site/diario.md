# Diário de bordo: fundar-site

Registro das sessões de trabalho da marca e do site. Este diário é a fonte dos números e dos exemplos do primeiro artigo ("Refiz meu site e marca usando IA"). Ele é arquivado junto com a mudança.

Os horários estão no horário de Brasília (UTC−3).

## Método de medição

- **Fonte:** os registros das sessões do Claude Code nesta máquina (data e hora de cada mensagem e de cada ação da IA) e o `git log` do repositório.
- **Tempo de relógio:** da primeira à última mensagem de uma sessão ou etapa.
- **Tempo ativo:** a soma dos intervalos entre mensagens consecutivas menores que 30 minutos. Um intervalo maior conta como pausa, mesmo que a IA estivesse rodando um comando longo ou que o autor estivesse revisando uma prévia no navegador. Por isso o tempo ativo é um **piso**, e não o tempo real de trabalho.
- **Interações do autor:** as mensagens escritas pelo autor, sem contar resumos automáticos de contexto.
- **Etapas:** uma sessão que atravessa duas etapas é dividida no momento do commit que fecha a etapa anterior.
- **Privacidade:** o diário registra horários, decisões e erros, e nada dos materiais pessoais consultados (currículo, perfil, contatos).

A medição é feita por um script descartável, que não é versionado porque lê registros locais. Só os números e o método ficam aqui.

## Entrada retroativa: preparação, descoberta e marca (08/12/2026)

### Números

| Etapa | Sessões | Relógio | Ativo (piso) | Interações do autor |
|---|---|---|---|---|
| Preparação (OpenSpec, AGENTS.md, branch `main`) | 2 | 16:16 → 16:46 (30 min) | 16 min | 11 |
| Descoberta e identidade visual | 3 | 17:02 → 22:30 (5 h 28 min) | 3 h 23 min | 37 |
| Planejamento da fundação do site | 1 (continuação) | 22:33 → 00:20 (1 h 47 min) | 1 h 02 min | 8 |

**Commits que marcam as etapas**
- 16:18 a 16:42: configuração do OpenSpec, `AGENTS.md` e merge do PR #1;
- 22:30: "Cria a identidade visual da marca" e "Arquiva a mudança criar-identidade-visual".

**Volume da marca**
- 50 tarefas (49 concluídas e uma movida para a mudança `registrar-marca`);
- 4 specs com 37 requisitos;
- 271 arquivos versionados em `brand/`, entre eles 230 imagens geradas;
- guia com 179 links de download conferidos no build.

### O que foi feito

- **Preparação:** instalação do OpenSpec no projeto, regra de responder em pt-BR via `AGENTS.md` (com o `CLAUDE.md` só incluindo esse arquivo) e troca da branch principal para `main`.
- **Descoberta:** posicionamento ("Do código à produção"), voz em primeira pessoa, fronteira com a Hibex (o site da Hibex fala "nós", o erlimar.com fala "eu"), pilares de conteúdo e o primeiro mapa do site.
- **Marca:**
  - tipografia: Geist, Newsreader e Geist Mono;
  - paleta: "Papel quente", com destaque em petróleo;
  - letreiro ERLIMAR construído só com retas;
  - joão-de-barro geométrico com as pernas formando o A;
  - versões e variações de cor, arquivos de impressão em CMYK, ícones e imagens para redes;
  - matriz de validação e simulações de bordado e estampa;
  - guia público e busca de anterioridade na web.
- **Planejamento do site:** a mudança `fundar-site`, com proposta, 10 specs, design e 50 tarefas.

### Decisões do autor que mudaram o rumo

- Rejeitou as direções de símbolo com "e." serifado e as variantes que lembravam marcas antigas de navegador. Isso levou ao letreiro de retas com o pássaro dentro do nome.
- Pediu títulos sem serifa, texto serifado e Geist Mono para código, combinando duas das opções apresentadas.
- Adiou a consulta ao INPI para uma mudança própria, no fim do site, porque ela não é necessária para construir o site.
- Definiu as licenças: código em MIT, conteúdo em CC BY-NC-ND 4.0, marca reservada e fontes em OFL.
- Descartou os canais e projetos antigos (E5R) do site novo e restringiu o contato a LinkedIn, GitHub e YouTube, sem e-mail.
- Escolheu estrear o site já com os textos e o primeiro artigo, e propôs o tema do artigo.

### Erros da IA e quem os pegou

- **Fresta no bico (pego pelo autor):** na revisão da matriz de produção, o autor viu uma fresta entre as duas metades do bico. A IA corrigiu com um triângulo preenchido.
- **Canto do olho no símbolo reduzido (pego pelo autor):** o autor viu um canto faltando no losango do olho. A causa era um furo desenhado com orientação invertida, que não abria onde as peças se sobrepunham. A comparação automática de pixels da IA, com tolerância de 0,05%, **não detectou** o defeito. A correção foi subtrair o furo geometricamente.
- **`.gitignore` excluía o `brand/dist/` (pego pela própria IA, tarde):** a regra `dist/` do site antigo teria deixado o logo, os ícones e todos os arquivos gerados fora do repositório, contra o design da marca. A IA percebeu o problema só na hora do commit, depois de dar a marca como pronta.
- **Pontuação trocada (pego pela própria IA, ao revisar o guia gerado):** ao formatar números no padrão brasileiro, a IA trocou também os pontos finais das frases do guia por vírgulas. Corrigido com uma função específica para números.

## Implementação: grupos 1 a 4 (09/12/2026)

### Números

| Etapa | Sessões | Relógio | Ativo (piso) | Interações do autor |
|---|---|---|---|---|
| Base, marca no build, layout e conteúdo (tarefas 1.1 a 4.9) | 1 (continuação) | 00:20 → 00:50 (30 min) | 29 min | 1 |

A única interação foi o pedido para aplicar a mudança. Nesta etapa a IA trabalhou sozinha, seguindo as tarefas. Os textos do site continuam provisórios (`TODO`) e dependem do autor no grupo 8.

**Commits**
- 00:21: "Remove o site antigo";
- 00:25 a 00:28: base em Astro, licenças, documentação inicial e leitura da marca no build;
- 00:34: layout, tema, menu e detalhes do esc;
- 00:43: coleções, artigos, temas, RSS e projetos;
- o commit das páginas, de `/links/`, de `/marca/` e de `docs/conteudo.md` fecha esta etapa.

**Volume**
- 27 tarefas concluídas de 50;
- 18 testes de unidade e 77 testes de navegador, todos passando;
- os testes de navegador rodam sobre um site de teste com conteúdo de exemplo, servido do mesmo jeito que o GitHub Pages serve (pasta com `index.html`, redirecionamento para a barra final e `404.html`).

### O que foi feito

- **Base:** Astro estático com TypeScript estrito, `LICENSE` (MIT só para o código), `LICENSE-CONTENT` (CC BY-NC-ND 4.0), README e CONTRIBUTING.
- **Marca no build:** `tools/marca.ts` gera os tokens CSS, recorta as fontes e copia ícones e downloads de `brand/` a cada build, sem duplicar nada no repositório.
- **Layout:** temas claro e escuro sem piscar, menu de celular, link para pular ao conteúdo, foco visível e movimento reduzido.
- **Detalhes do esc:** a nota que aparece com a tecla Esc, a 404 que volta ao início com Esc, as iniciais E, S e C que acendem e a assinatura no console.
- **Conteúdo:** fichas validadas de artigo, projeto e página; artigos, temas e RSS que só existem quando há artigo publicado; rascunhos fora de qualquer saída de produção; cards e depoimentos de projetos; páginas Sobre, Hibex, Agora, Licenças, `/links/` e `/marca/` (lida direto do guia em `brand/guia/`).
- **Documentação:** `docs/conteudo.md` com todos os campos e exemplos, conferido criando um artigo e um projeto só com o que o documento diz.

### Erros da IA e quem os pegou

Todos foram pegos pela própria IA, por testes ou pelo build.

- **Commit com 20 erros de tipo:** o commit "Lê a marca no build do site" foi feito sem rodar a checagem de tipos. A IA rodou a checagem logo depois e corrigiu no commit seguinte. Desde então, a checagem roda antes de cada commit.
- **Projeto relacionado inexistente não parava o build:** a IA supôs que uma referência inválida entre artigo e projeto falharia o build do Astro, mas ela só gerava um aviso no log. O teste mostrou o problema, e a validação passou a ser feita pelo próprio site.
- **Plugin de Markdown ignorado:** o Astro 7 usa outro processador de Markdown por padrão, e o plugin que exige texto alternativo nas imagens não rodava. O teste de build pegou, e o plugin foi ligado pelo processador `unified`.
- **Linhas de texto longas demais:** a largura de leitura inicial dava linhas de 86 caracteres, acima dos cerca de 75 da spec. O teste de navegador pegou, e a largura foi reduzida.
- **Espaços faltando:** "licençaCC BY" no rodapé do artigo e o "·" colado no nome no rodapé do site. Os dois foram vistos nas capturas de tela e corrigidos.
- **Comando que derrubou o próprio terminal:** um `pkill` para parar o servidor de teste casou com o próprio shell. A IA passou a parar servidores pelo comando próprio do Astro ou pelo número do processo.

## Implementação: grupos 5 a 7 e primeira publicação (09/12/2026)

**Sobre os horários:** o relógio desta máquina estava sem sincronização. No fim da etapa, ele marcava 04:09, enquanto a hora real era cerca de 17:40, ou seja, 13h31 de atraso. Os horários abaixo, assim como os dos commits, são os da máquina. As durações e o tempo ativo continuam válidos, porque foram medidos no mesmo relógio. Talvez as pausas estejam subestimadas, se a máquina ficou suspensa sem contar o tempo.

### Números

| Etapa | Sessões | Relógio (máquina) | Ativo (piso) | Interações do autor |
|---|---|---|---|---|
| Prévias, vídeos, SEO, verificações, deploy e guia do domínio (5.1 a 7.1) | 1 (continuação) | 00:50 → 01:35 (45 min) | ver total | 0 |
| Primeira publicação, correção do Lighthouse e revisão da estrutura (6.3 a 6.7) | 1 (continuação) | 02:35 → 04:09 (1h34) | ver total | 5 |
| **Total da etapa** | 1 | 00:50 → 04:09 | **1h52** | **5** |

**Volume**
- 37 tarefas concluídas de 50;
- 40 testes de unidade e 98 testes de navegador, todos passando também no GitHub Actions;
- Lighthouse no perfil móvel com nota mínima de 95 em todas as categorias;
- axe-core sem violações A ou AA nos dois temas.

### O que foi feito

- **Imagens de prévia** geradas a partir do modelo da marca, nos dois temas, com cache.
- **Vídeos** lidos do feed público do canal, com miniaturas servidas pelo próprio site. Nenhuma página carrega nada do YouTube.
- **SEO:** Open Graph, JSON-LD (`Person` e `BlogPosting`), sitemap próprio, robots e modo de prévia.
- **Verificações do site gerado:** links, contato, texto provisório, recursos externos, títulos e mapa do site.
- **Publicação:** `npm run check` como portão único, workflow do GitHub Pages com reconstrução diária e o `docs/dominio.md`.

### Decisões do autor que mudaram o rumo

- **Domínio antes dos textos:** o autor apontou o DNS e cadastrou `erlimar.com` no Pages antes da aprovação dos textos, que era a ordem planejada. Com isso, o endereço de prévia com prefixo passou a redirecionar para o domínio. A IA tirou o prefixo do build e manteve o `noindex`. A spec passou de "domínio só depois da aprovação" para "indexação só depois da aprovação".
- **Repositório público:** o primeiro deploy só pôde ser acompanhado depois que o autor tornou o repositório público.

### Erros da IA e quem os pegou

- **Caractere fora da fonte:** o guia da marca usa "Λ", que a Newsreader não tem. A verificação de caracteres pegou, e o símbolo passou a ser exibido em Geist.
- **Links do Markdown sem o prefixo da prévia:** o teste de build com prefixo pegou, e um plugin passou a aplicá-lo.
- **Verificação que ignorava o argumento:** `tools/verificar` sempre lia o `dist/`, mesmo quando recebia outra pasta. O teste pegou.
- **Cache do Astro com HTML velho:** o cache de conteúdo guardava o Markdown já renderizado e não percebia mudanças nos plugins. Os testes pegaram, e o cache foi isolado.
- **Imagem do tema errado:** a regra que esconde a imagem do outro tema perdia em especificidade. O teste de navegador pegou.
- **"todo" e "2019-2022" como falsos positivos:** a palavra "todo" era vista como texto provisório, e um intervalo de anos como telefone. Os testes de cada verificação pegaram.
- **Lighthouse com `noindex` em `/links/`:** a IA exigiu nota 95 de SEO também numa página que, de propósito, não deve ser indexada. Só a primeira execução no GitHub Actions pegou, porque o Lighthouse não roda bem nesta máquina. O autor trouxe o log.
- **Relógio da máquina:** a IA registrou horários sem conferir o relógio. O desvio só apareceu ao comparar a validade do certificado HTTPS com a hora do GitHub.

## Textos de estreia: perguntas ao autor (09/12/2026)

Horários já com o relógio da máquina sincronizado.

### Resumo das respostas (tarefa 8.1)

- **Trajetória:** primeiro contato com a web e o HTML em 1998, num curso de informática. Depois, aulas, redes e VBA. Por volta de 2002, a descoberta da programação ao ver um programador de Delphi na escola, e daí uma sucessão de linguagens até Rust. Mais adiante, um projeto de migração num órgão do governo em que o autor mediou o desenvolvimento e a infraestrutura. Desde 2019, uma govtech em crescimento, onde passou de desenvolvedor a coordenador de infraestrutura, lidando com escala, dados, segurança e certificações.
- **Diferencial:** entender o problema no seu contexto e chegar a um caminho prático. Estudar como destravar times, levando a visão de todas as áreas em forma de padrões, treinamentos e ferramentas.
- **Palestras:** só eventos internos. A seção sai do `/sobre` por enquanto, e a spec foi ajustada.
- **Hibex:** CNPJ desde 2009, usado só para prestar serviços. Em 2026, a decisão de torná-la uma empresa de produtos e serviços: software profissional para startups desde o primeiro dia, com ferramentas open source, MVP pronto para produção e formação de times.
- **Leitor:** profissionais de desenvolvimento (programadores, DBAs, infraestrutura, arquitetos, engenheiros e gerentes de TI) interessados em histórias reais e pontos de vista práticos.

### Decisões do autor que mudaram o rumo

- **Sem seção de palestras** no `/sobre`.
- **Hibex a partir de janeiro de 2026:** a ficha mostra o início do projeto da empresa, e não a data do CNPJ (2009), que aparece só no texto.
- **Textos aprovados sem ajustes:** apresentação da home, descrições dos cinco temas, `/sobre/` e `/hibex/` (tarefas 8.2 a 8.4).
- **Leitura em telas grandes:** ao revisar numa tela de 1920×1080, o autor achou o texto pequeno e a coluna estreita. O site passou a ter uma escala fluida: 16px de base até cerca de 1000px de tela, chegando a 19px em telas de 1800px ou mais. Larguras e espaços crescem junto, e a linha continua com cerca de 75 caracteres.
- **Textos aprovados sem ajustes:** `/agora/`, a frase de `/projetos/`, a descrição de `/links/` e `/licencas/`. O rodapé e a 404 ficaram como estavam, com os textos do guia (tarefa 8.5). A partir daqui, um texto provisório no site gerado bloqueia a publicação (8.6).

### Erros da IA e quem os pegou

- **Comando que apagaria um texto aprovado:** para testar a verificação, a IA montou um comando que colocava um `TODO` na página Agora e depois restaurava o arquivo com `git checkout`. Como o texto aprovado ainda não estava commitado, a restauração teria voltado à versão com `TODO` e apagado o texto. O classificador de permissões do Claude Code bloqueou o comando antes de ele rodar. O teste foi refeito numa cópia do site gerado.
- **`pkill` derrubou o terminal de novo:** o mesmo erro da etapa anterior. O padrão usado para parar o servidor de prévia casou com o próprio comando. As capturas foram salvas antes disso.
