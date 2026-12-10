# Design: preparar a máquina de trabalho

## Context

Ver `proposal.md` para a motivação. O estado atual:

- `CONTRIBUTING.md` lista Node 26 (via nvm, conforme `.nvmrc`) e o Chromium do Playwright para o site, e manda ao `brand/README.md` para a marca.
- `brand/README.md` lista Python 3.11+, `python3-fonttools`, `librsvg2-bin`, ImageMagick 7 (`magick`), `fontconfig`, Node e o Playwright da marca (`npm run brand:setup`), com o comando apt de tudo junto.
- Na máquina do autor (Ubuntu 26.10) há ainda `jq` e `ghostscript`, não documentados. Faltam `poppler-utils` (`pdftoppm`, `pdfinfo`), úteis para o agente conferir PDFs página a página.
- A CLI do OpenSpec está instalada como binário em `~/.local/bin/openspec`, enquanto o CONTRIBUTING manda instalar por `npm install -g @fission-ai/openspec`. O Claude Code está em `~/.local/bin/claude` (instalador nativo).
- As ferramentas em `tools/` são TypeScript rodado direto pelo Node (`node tools/x.ts`), com testes em `tests/unidade/`.

## Goals / Non-Goals

**Goals:**

- Uma fonte única dos pré-requisitos, usada tanto pela documentação quanto pela verificação.
- Uma máquina Ubuntu nova pronta com um script e alguns passos manuais explícitos.

**Non-Goals:**

- Suporte a macOS, Windows ou outras distribuições. A lista fica escrita de forma que dê para adaptar, mas só o Ubuntu é testado.
- Container ou devcontainer. Pode vir depois, se o autor quiser.
- Instalar ou configurar o agente de IA, plugins, conectores ou logins.
- Mudar o build, o deploy ou o workflow do GitHub Actions.

## Decisions

### A lista de pré-requisitos é um módulo de dados

Os pré-requisitos ficam num módulo em `tools/` (por exemplo `tools/ambiente/requisitos.ts`), com, para cada item: nome, papéis (`site`, `marca`, `agente`), se é obrigatório para cada papel, como detectar (comando e, se importar, versão mínima), para que serve e como instalar. A verificação (`tools/ambiente.ts`, script `npm run ambiente`) lê esse módulo.

A documentação é escrita à mão em `docs/maquina.md`, com uma tabela por papel, e um teste de unidade confere que todo item do módulo aparece na documentação. Assim a lista não se perde entre os dois lugares.

*Alternativa considerada:* gerar a documentação a partir do módulo. Foi descartada porque os textos explicativos ficariam presos a strings no código, e o teste já impede a divergência.

### O preparo é um script de shell

O preparo é `tools/preparar-maquina.sh`, em bash, porque precisa rodar antes de existir Node na máquina. Ele:

1. instala os pacotes apt da lista que faltam (confere com `dpkg-query` e faz uma única chamada `apt-get install`);
2. instala o nvm, se faltar, e o Node do `.nvmrc`, se nenhuma versão instalada atender;
3. roda `npm ci` na raiz e `npm run brand:setup`;
4. instala o Chromium do Playwright com as bibliotecas de sistema (`playwright install --with-deps chromium`);
5. roda `npm run ambiente` e mostra os passos manuais restantes.

Os pacotes apt do script vêm de uma lista no próprio script, e o teste de unidade confere que ela bate com os itens apt do módulo de requisitos.

*Alternativa considerada:* fazer o preparo em Node. Exigiria instalar o Node à mão antes, o que é justamente um dos passos que o script deve fazer.

### A verificação tem filtro por papel

`npm run ambiente` confere todos os papéis por padrão. Com `-- --papel site` (ou `marca`, ou `agente`), confere só aquele papel, e o que é exclusivo dos outros vira aviso. O código de saída é diferente de zero só quando falta um item obrigatório do papel conferido.

Versões que importam e serão conferidas: Node igual ao major do `.nvmrc`, ImageMagick 7 (o comando `magick` existe) e Python 3.11 ou maior. As demais ferramentas só precisam existir.

### Inventário inicial

| Item | Papéis | Instalação |
|---|---|---|
| git, curl | todos | apt |
| Node (major do `.nvmrc`) e npm | todos | nvm |
| Chromium do Playwright + bibliotecas | site, marca, agente | `npx playwright install --with-deps chromium` |
| Python 3.11+ | marca, agente | apt (já vem no Ubuntu) |
| `librsvg2-bin` (`rsvg-convert`) | marca, agente | apt |
| ImageMagick 7 (`magick`) | marca, agente | apt |
| `poppler-utils` (`pdftoppm`, `pdfinfo`) | agente | apt |
| `jq` | agente | apt |
| CLI do OpenSpec | agente | manual, método oficial |
| Claude Code | agente (recomendado) | manual, instalador oficial |

O `ghostscript` está na máquina do autor, mas nada no repositório o chama diretamente: ele chega como dependência do ImageMagick e por isso fica fora da lista.

O inventário da tarefa 1.1 mostrou que nenhum código do repositório usa `python3-fonttools` nem `fontconfig`, que estavam no `brand/README.md`. O gerador da marca só chama `rsvg-convert`, `magick`, `node` (svgo e Playwright) e o Chromium, e o `fontconfig` chega como dependência do Chromium (`--with-deps`) e do `librsvg2-bin`. Por decisão do autor, os dois saem da lista.

O papel agente inclui também os itens do site e da marca, porque a máquina do agente precisa de tudo ao mesmo tempo. O Claude Code é recomendado, e não obrigatório, porque outro agente compatível com as skills do OpenSpec também serve.

### Documentação por papel

- `docs/maquina.md` tem a lista completa, o script e os passos manuais.
- `CONTRIBUTING.md` troca a seção "Pré-requisitos" por um resumo por papel (site, marca e agente), aponta para `docs/maquina.md` e acrescenta o passo "máquina nova: rode o preparo e a verificação".
- `brand/README.md` mantém os comandos da marca, mas a tabela de pré-requisitos dá lugar a um link para `docs/maquina.md`.

## Risks / Trade-offs

- [O script usa `sudo` e baixa o nvm da internet] → O script mostra o que vai fazer antes de pedir `sudo`, fixa a versão do instalador do nvm e não faz nada além do que está na lista.
- [A versão do ImageMagick no apt muda entre versões do Ubuntu] → A verificação confere o comando `magick`, que só existe no 7, e a documentação explica o que fazer se o apt trouxer o 6.
- [O método oficial de instalação da CLI do OpenSpec pode mudar] → A documentação aponta para o repositório oficial em vez de copiar o comando, e a verificação só confere se o comando `openspec` existe.
- [Duas cópias do Playwright (raiz e `brand/`) podem pedir versões diferentes do Chromium] → O preparo instala o Chromium pelas duas, e a verificação confere o executável de cada uma.

## Open Questions

- Resolvida na tarefa 1.1: o método recomendado da CLI do OpenSpec é o instalador standalone (`curl -fsSL https://openspec.dev/cli/install.sh | sh`, em `~/.local/bin`, sem precisar de Node). O pacote npm continua existindo como alternativa.
