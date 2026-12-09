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

Testes de unidade: `npm run test:unidade`. Verificações sobre o site gerado: `npm run verificar` (depois de um build).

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
