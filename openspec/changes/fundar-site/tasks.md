# Tarefas

As aprovações do autor aparecem como tarefas próprias (design D15). Ao fim de cada sessão de trabalho, o diário de bordo ganha uma entrada (design D14). Esse registro contínuo não é uma tarefa marcável: é uma regra de todas as sessões.

## 1. Diário, limpeza e base do projeto

- [x] 1.1 Criar `openspec/changes/fundar-site/diario.md` com o método de medição (design D14) e a entrada retroativa da descoberta e da marca, medida a partir do `git log` e dos horários dos registros de sessão. Verificar que a entrada tem datas, horários, tempo de relógio, tempo ativo e número de interações, e nenhum dado pessoal dos materiais consultados
- [x] 1.2 Remover o site antigo (`src/`, configuração do Parcel e do Stylus, referências ao yarn, `README.md` e `LICENSE` antigos) num commit próprio, e verificar com `git ls-files` que sobram só `brand/`, `openspec/`, `.agents/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`, `.gitignore` e `package.json`
- [x] 1.3 Criar o projeto Astro na raiz (TypeScript estrito, saída estática, `trailingSlash: "always"`, `site: "https://erlimar.com"`), com `.nvmrc` e `engines` na LTS ativa, mantendo os scripts `brand` e `brand:setup` no `package.json`. Verificar que `npm ci && npm run build` gera `dist/` e que `npm run brand` continua funcionando
- [x] 1.4 Criar a estrutura de pastas do design D2 e `src/config/site.ts` com a URL, os três canais e os cinco temas (slug, nome e descrição provisória marcada com `TODO`). Verificar com `astro check` que não há erros de tipo
- [x] 1.5 Criar `LICENSE` (MIT com o escopo na linha de copyright, design D13) e `LICENSE-CONTENT` (cabeçalho de escopo e texto oficial da CC BY-NC-ND 4.0). Verificar que o texto MIT está idêntico ao modelo oficial, fora a linha de copyright
- [x] 1.6 Escrever a primeira versão de `README.md` (o que é o projeto, link do site, stack, como rodar, tabela de licenças) e de `CONTRIBUTING.md` (pré-requisitos do site, da marca e dos agentes de IA, e o que o repositório aceita de contribuição). Verificar seguindo o README numa cópia limpa até o `npm run dev` abrir o site

## 2. Marca no build

- [x] 2.1 Implementar a geração de `src/styles/tokens.css` a partir de `brand/tokens/tokens.json` (design D3), ignorada pelo git, e um teste que altera um token numa cópia temporária e confere que o CSS gerado muda
- [x] 2.2 Implementar o recorte das fontes em WOFF2 com `subset-font` para `public/fontes/`, com `@font-face` e `font-display: swap`, e uma verificação que falha se algum caractere do HTML gerado estiver fora dos intervalos recortados
- [x] 2.3 Copiar os ícones e o manifesto de `brand/dist/icons/` para a raiz do site e os arquivos de download para `public/marca/arquivos/`, sem escrever em `brand/`. Verificar com `git status` depois do build que `brand/` não mudou e que os arquivos estão em `dist/`
- [x] 2.4 Ligar as etapas da marca aos scripts `prebuild` e `dev`, e documentar no README e no CONTRIBUTING que o site lê a marca no build. Verificar que uma cópia limpa gera tudo com `npm run build`, sem passo manual

## 3. Layout, tema, navegação e "esc"

- [x] 3.1 Criar o layout base: `lang="pt-BR"`, link para pular ao conteúdo, cabeçalho com a marca (escolhendo a versão pelos tamanhos de `brand/dist/logo/limites.json`), navegação principal com `aria-current` e rodapé com canais, Marca, Licenças e o nome. Verificar em 320px, 768px e 1280px que nada é cortado nem rola na horizontal
- [x] 3.2 Implementar o tema sem piscar (design D4), com reserva em `prefers-color-scheme` sem JavaScript. Testes Playwright: primeira visita em modo escuro, escolha lembrada sem passar pelo outro tema e botão acessível
- [x] 3.3 Implementar o menu do celular, que se registra como camada aberta (design D8 e D9). Testes Playwright: abre e fecha pelo teclado, fecha com Esc, devolve o foco e não mostra a nota do "esc"
- [x] 3.4 Implementar os quatro detalhes do "esc" (design D9). Testes Playwright para cada cenário de `site/detalhes-esc`, incluindo o leitor de tela via região `aria-live`, o movimento reduzido e a comparação dos textos com `brand/guia/esc.md`
- [x] 3.5 Aplicar os papéis tipográficos e o movimento reduzido em todo o CSS, e verificar com um teste que, com `prefers-reduced-motion: reduce`, nenhuma transição ou animação tem duração maior que zero

## 4. Conteúdo e páginas

- [x] 4.1 Criar as coleções `artigos`, `projetos`, `paginas` e `guia` com os esquemas do design D5, e testes que provam que o build falha com ficha incompleta, tema inválido, situação inválida e projeto relacionado inexistente
- [x] 4.2 Implementar o plugin remark que falha com imagem sem `alt` e com depoimento de projeto sem uma das três seções, e testes para os dois casos
- [x] 4.3 Implementar o filtro de publicados e as páginas de artigo, lista de artigos e temas (spec `site/artigos`): datas, tempo de leitura, código com Shiki nas cores dos tokens, licença no rodapé, navegação entre artigos e sem páginas vazias. Verificar com um artigo e um rascunho de teste que o rascunho não aparece em nenhuma saída de produção, e removê-los depois
- [x] 4.4 Implementar o RSS (anunciado no `<head>` só quando houver artigo) e verificar que o feed gerado é válido
- [x] 4.5 Implementar `/projetos/` e `/projetos/<slug>/` (spec `site/projetos`): cards inteiramente clicáveis, ordem, botões só quando existem, artigos relacionados e projeto com página própria sem rota em `/projetos/`. Verificar com testes que cobrem cada cenário da spec
- [x] 4.6 Implementar as páginas `/`, `/sobre/`, `/hibex/` (com a ficha do projeto Hibex), `/agora/` (com data de atualização), `/licencas/` e a de não encontrado, lendo os textos de `src/content/paginas/` com conteúdo provisório marcado com `TODO`. Verificar que todas as rotas do mapa existem e que `/en/` dá 404
- [x] 4.7 Implementar `/links/` com o layout próprio, o destaque do conteúdo mais recente e `noindex` (design D8). Verificar no celular que todos os botões aparecem sem rolar
- [x] 4.8 Implementar `/marca/` a partir da coleção `guia`, na ordem conceito, aplicação, downloads e licença, com os links reescritos. Verificar que todos os links e imagens da página respondem
- [x] 4.9 Escrever `docs/conteudo.md` com todos os campos das fichas de artigo e projeto, exemplos e como criar rascunhos, e acrescentar ao README a seção "Como publicar". Verificar criando um artigo de teste só com o que o documento diz, e removê-lo depois

## 5. Prévias, vídeos e SEO

- [x] 5.1 Implementar `tools/previas` com Playwright e o modelo `og-modelo.html` (design D6), com cache por hash, para artigos e projetos sem imagem própria nos dois temas. Verificar que um título longo segue a regra do modelo e que um segundo build sem mudanças não captura nada
- [x] 5.2 Descobrir o ID do canal `@erlimar` e implementar `tools/videos` (design D7): feed, miniaturas otimizadas servidas pelo site, cache e reserva. Testes com feed simulado: feed válido, feed fora do ar com cache, feed fora do ar sem cache e canal sem vídeos
- [x] 5.3 Implementar `/videos/`, o bloco de vídeo da home e o item "Vídeos" da navegação condicionados à existência de vídeos. Verificar que nenhuma requisição vai para domínios do YouTube ao abrir as páginas
- [x] 5.4 Implementar títulos, descrições, URL canônica, Open Graph, cartão do X/Twitter, JSON-LD (`Person` e `BlogPosting`), sitemap filtrado e `robots.txt` (spec `site/seo-e-compartilhamento`). Verificar com a checagem de títulos e descrições únicos e conferindo o sitemap
- [x] 5.5 Implementar o modo de prévia (`SITE_BASE` e `SITE_PREVIA`, design D10) e o utilitário de links com o `base`. Verificar que o build com prefixo não tem links quebrados e que todas as páginas têm `noindex`

## 6. Verificações e deploy na prévia

- [x] 6.1 Implementar `tools/verificar` (design D11): links e âncoras internos, e-mail, telefone e `mailto:`, texto provisório (avisando nesta fase), recursos externos, títulos únicos e páginas fora do mapa. Fazer cada verificação falhar uma vez com um caso proposital
- [x] 6.2 Integrar o axe-core aos testes Playwright em todas as páginas geradas, nos dois temas, e corrigir as violações até a verificação passar sem nenhuma de nível A ou AA
- [x] 6.3 Configurar o Lighthouse CI na home, num artigo de teste, em `/projetos/` e em `/links/`, em perfil móvel, com limite de 95 por categoria, e ajustar o site até passar
- [x] 6.4 Reunir tudo em `npm run check` e verificar que ele passa do zero numa cópia limpa
- [x] 6.5 Criar `.github/workflows/deploy.yml` (design D12) com push, agendamento diário e disparo manual, caches e permissões mínimas, em modo de prévia. Verificar que o site abre na prévia com `noindex` (em `erlimar.com`, porque o domínio foi adiantado; ver design D10) e que um link quebrado proposital impede a publicação
- [x] 6.6 Documentar no README e no CONTRIBUTING o `npm run check`, o deploy, a prévia e a reativação do agendamento depois de 60 dias sem atividade
- [x] 6.7 **Aprovação do autor:** revisar a estrutura do site na prévia (layout, navegação, tema, páginas e "esc") antes de começar os textos

## 7. Documentação do domínio

- [x] 7.1 Escrever `docs/dominio.md` (spec `site/publicacao`): verificação do domínio no GitHub, registros A e AAAA do GitHub Pages, CNAME do `www`, ativação nas opções do Pages, espera do certificado, "Enforce HTTPS", troca do workflow para fora do modo de prévia, renovação de prévias no LinkedIn e como conferir cada passo com `dig` e `curl`. Verificar que todos os valores conferem com a documentação oficial atual do GitHub Pages

## 8. Textos de estreia

Cada texto é escrito a partir do que já se sabe sobre o autor, sem copiar os materiais de referência, e só é marcado depois de aprovado.

- [x] 8.1 Fazer ao autor as perguntas para o `/sobre` e a `/hibex` (momentos da trajetória, por que fundou a Hibex, palestras, o que o leitor deve levar) e registrar as respostas no diário só como resumo
- [x] 8.2 Escrever a apresentação da home e as descrições dos cinco temas, e verificar com o autor. **Aprovação do autor**
- [x] 8.3 Escrever o `/sobre` (sem seção de palestras, por decisão do autor na 8.1) e verificar que não há lista de cargos com datas nem trechos copiados. **Aprovação do autor**
- [x] 8.4 Escrever a ficha e o texto da Hibex (`/hibex/` e o card em `/projetos/`), e verificar que não há trechos copiados do site nem do blog da Hibex. **Aprovação do autor**
- [x] 8.5 Escrever o `/agora`, a frase de `/projetos/`, os textos de `/links/`, o rodapé e `/licencas/`. **Aprovação do autor**
- [x] 8.6 Passar a verificação de texto provisório para modo de bloqueio e verificar que `npm run check` passa sem nenhum `TODO`, "lorem" ou "em breve" no site gerado

## 9. Primeiro artigo

- [x] 9.1 Fechar no diário os números finais da marca e do site (tempo de relógio, tempo ativo, interações, sessões, commits, tarefas) e a lista de exemplos dos dois lados: o que a IA acelerou e os erros que só a revisão do autor pegou
- [x] 9.2 Escrever "Refiz meu site e marca usando IA": a decisão, a jornada, o estudo, o tempo gasto com o método declarado e a reflexão sobre IA em 2026 ("mais pior"). Verificar que todo número do texto existe no diário ou no `git log` e que a prévia do artigo foi gerada. **Aprovação do autor**

## 10. Aprovação final e domínio

- [x] 10.1 Rodar `npm run check` numa cópia limpa e conferir na prévia todas as páginas no celular e no computador, nos dois temas
- [x] 10.2 **Aprovação final do autor:** dar o site como pronto para ir ao ar
- [x] 10.3 Com o autor, seguir `docs/dominio.md`: conferir a verificação do domínio no GitHub, o DNS, o certificado e o HTTPS forçado (adiantados pelo autor), e tirar o modo de prévia do workflow. Corrigir no documento qualquer passo que não correspondeu à realidade
- [x] 10.4 Conferir em produção: `http://` e `www` levam a `https://erlimar.com`, as páginas não têm `noindex`, o sitemap e o RSS respondem, a prévia de um link no LinkedIn mostra a imagem correta e o validador de dados estruturados reconhece `Person` e `BlogPosting`
- [x] 10.5 Fechar o diário com a entrada final e conferir que os números do artigo continuam corretos depois da publicação

## Workflow follow-up

- Arquivar a mudança depois da aprovação final, sincronizando as specs de `site/*` para `openspec/specs/`. O diário vai junto para o arquivo.
- A mudança `registrar-marca` (consulta ao INPI e pedido de registro) vem depois do site no ar.
