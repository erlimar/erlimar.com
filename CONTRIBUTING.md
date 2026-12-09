# Como trabalhar neste repositório

Este é o repositório do site pessoal de Erlimar Silva Campos. Ele é público para que qualquer pessoa possa ver como o site foi feito e reaproveitar o código, mas é um projeto pessoal.

## O que é aceito

- **Correções técnicas:** um link quebrado, um problema de acessibilidade, um erro de build, um bug de layout. Abra uma issue descrevendo o problema. Se quiser, mande um pull request pequeno e focado.
- **Conteúdo não é aceito:** artigos, textos das páginas e a marca são escritos e decididos só pelo autor. Erros de digitação podem ser apontados numa issue.

## Pré-requisitos

### Para o site

| Ferramenta | Versão | Instalação |
|---|---|---|
| Node.js | 26 (LTS), conforme `.nvmrc` | via [nvm](https://github.com/nvm-sh/nvm): `nvm install` na raiz do repositório |
| npm | o que vem com o Node | — |

Depois disso, basta rodar `npm ci` na raiz.

O site lê a marca no build: `npm run dev` e `npm run build` rodam antes o `npm run marca` ([`tools/marca.ts`](tools/marca.ts)), que gera o CSS dos tokens, as fontes WOFF2 e as cópias dos ícones e downloads a partir de `brand/`. Esse passo não escreve em `brand/` e não precisa das ferramentas da marca.

O build também roda `npm run previas` ([`tools/previas.ts`](tools/previas.ts)), que captura as imagens de prévia dos artigos e projetos com o Chromium do Playwright (instale com `npx playwright install chromium`), e `npm run videos` ([`tools/videos.ts`](tools/videos.ts)), que lê o feed do canal no YouTube. Os dois guardam cache em `node_modules/.cache/`; sem internet, o build sai com os últimos vídeos conhecidos ou sem vídeos.

## Antes do push: `npm run check`

`npm run check` é a mesma verificação que o GitHub Actions roda antes de publicar. Se ela falhar, nada é publicado:

| Etapa | Comando sozinho | O que confere |
|---|---|---|
| Tipos e fichas | `npm run tipos` | TypeScript estrito e as fichas de conteúdo |
| Build | `npm run build` | o site inteiro em `dist/` |
| Verificações | `npm run verificar` | links e âncoras internos, e-mail e telefone, texto provisório, recursos externos, títulos únicos e páginas fora do mapa |
| Unidade | `npm run test:unidade` | ferramentas, validações e o build com prefixo de prévia |
| Navegador | `npm run test:navegador` | tema, menu, detalhes do esc, páginas, SEO, vídeos e acessibilidade (axe-core, WCAG A e AA, nos dois temas) |
| Lighthouse | `npm run lighthouse` | desempenho, acessibilidade, boas práticas e SEO acima de 95, em perfil móvel |

Os testes de navegador e o Lighthouse usam um site de teste montado em `tests/.site-teste/`, com o conteúdo real mais os exemplos de `tests/fixtures/` e um YouTube simulado. Ele é servido do mesmo jeito que o GitHub Pages serve.

O Lighthouse mede o desempenho com a CPU limitada. Numa máquina com pouca memória ou poucos núcleos, as notas de desempenho saem baixas e não dizem nada sobre o site. A medição que vale é a do GitHub Actions.

Se você mudar um plugin de Markdown em `src/lib/remark-*.ts`, apague `.astro/cache/data-store.json` antes do build: o Astro guarda o conteúdo já renderizado e não percebe a mudança no plugin.

### Para a marca

Só é preciso para alterar a marca em `brand/`. O site usa os arquivos já gerados e versionados, então não depende dessas ferramentas. A lista completa e os comandos de instalação estão no [README da marca](brand/README.md): Python 3 com `fonttools`, `librsvg2-bin`, ImageMagick 7, `fontconfig` e o Playwright com Chromium (`npm run brand:setup`).

### Para trabalhar com agentes de IA

O projeto é construído com agentes de IA guiados pelo [OpenSpec](https://github.com/Fission-AI/OpenSpec):

- **[`AGENTS.md`](AGENTS.md):** as instruções gerais para qualquer agente, como responder sempre em português brasileiro. O [`CLAUDE.md`](CLAUDE.md) só inclui esse arquivo.
- **`openspec/`:** as especificações (`specs/`), as mudanças em andamento (`changes/`) e o histórico das mudanças já concluídas (`changes/archive/`).
- **`.agents/skills/` e `.claude/skills/`:** as skills do OpenSpec usadas pelos agentes.

Para usar o mesmo fluxo, instale a CLI do OpenSpec (`npm install -g @fission-ai/openspec`) e um agente compatível.

## Fluxo de uma mudança

Toda mudança relevante passa pelo OpenSpec:

1. **Explorar** a ideia e decidir o escopo.
2. **Propor** a mudança: proposta, specs, design e tarefas em `openspec/changes/<nome>/`.
3. **Implementar** tarefa por tarefa, cada uma com sua verificação.
4. **Arquivar:** as specs da mudança passam para `openspec/specs/`, e a mudança vai para `openspec/changes/archive/`.

Correções pequenas, como um link ou um erro de digitação, não precisam passar por esse fluxo.

## Publicação

O workflow [`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) publica o site no GitHub Pages:

- a cada push na `main`;
- todo dia às 6h de Brasília, para trazer os vídeos novos do canal;
- quando disparado à mão, em **Actions → Publicar o site → Run workflow**.

Ele roda o `npm run check` e só publica se tudo passar. Se falhar, a versão anterior continua no ar.

**Prévia:** até a aprovação final dos textos, o site fica em `https://erlimar.com` com `noindex` em todas as páginas e o `robots.txt` bloqueando tudo. Isso vem da variável `SITE_PREVIA` do workflow. O build também aceita `SITE_BASE`, para publicar com prefixo de caminho (por exemplo em `erlimar.github.io/erlimar.com/`, sem domínio). Para testar o prefixo localmente:

```bash
SITE_BASE=/erlimar.com SITE_PREVIA=1 npm run build
SITE_BASE=/erlimar.com npm run verificar
```

Todo link interno passa por `caminho()` ([`src/lib/url.ts`](src/lib/url.ts)), e os links do Markdown recebem o prefixo por um plugin. Assim, o mesmo código funciona com e sem prefixo. O passo a passo para apontar o domínio e tirar o modo de prévia está em [`docs/dominio.md`](docs/dominio.md).

**Agendamento parado:** o GitHub desativa o agendamento de workflows de repositórios públicos depois de 60 dias sem atividade no repositório, e avisa por e-mail. Para reativar, abra **Actions → Publicar o site** e clique em **Enable workflow**. Um push qualquer na `main` também conta como atividade.

**Configuração única do Pages:** em **Settings → Pages**, a origem (**Source**) deve ser **GitHub Actions**.
