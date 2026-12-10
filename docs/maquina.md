# Máquina de trabalho

O que uma máquina precisa ter para trabalhar neste repositório, como preparar uma máquina nova e como conferir o ambiente. Só o Ubuntu é testado. Os nomes dos pacotes servem de pista para adaptar a outras distribuições.

A lista está em [`tools/ambiente/requisitos.ts`](../tools/ambiente/requisitos.ts), que é a fonte única: a verificação lê esse arquivo e um teste de unidade confere que todo item dele aparece neste documento.

## Máquina nova

Siga estes passos na ordem, num terminal:

1. Traga o repositório para a máquina, com `git clone` ou copiando a pasta, e entre nela.
2. Rode o preparo:

   ```bash
   bash tools/preparar-maquina.sh
   ```

   Ele pede a senha do `sudo` para instalar os pacotes do sistema. No fim, ele mesmo roda a verificação e mostra o que ainda falta.
3. **Feche o terminal e abra outro.** O Node é instalado pelo nvm, e só um terminal novo o encontra. Até lá, `node` e `npm` dão "command not found".
4. Faça os [passos manuais](#passos-manuais) que o script mostrou no fim.
5. No terminal novo, na pasta do repositório, confira:

   ```bash
   npm run ambiente
   ```

Se o script parar no meio, por falta de internet ou por um erro, corrija o que a mensagem disser e rode-o de novo. Ele pode ser rodado quantas vezes for preciso: só instala o que falta e pula o resto.

O que o script faz, em ordem:

1. instala com apt os pacotes do sistema que faltam (pede `sudo`);
2. instala o [nvm](https://github.com/nvm-sh/nvm), se faltar, e o Node do `.nvmrc`, se nenhuma versão instalada atender;
3. roda `npm ci`, se as dependências do site faltarem ou não baterem com o `package-lock.json`;
4. roda `npm run brand:setup` (dependências e Chromium da marca);
5. instala o Chromium do Playwright do site e as bibliotecas de sistema dele (`npx playwright install --with-deps chromium`, que também pede `sudo`);
6. roda `npm run ambiente` e mostra os passos manuais.

### Passos manuais

O script não instala o agente de IA nem a CLI do OpenSpec e não faz login em nada:

- **CLI do OpenSpec:** use o instalador standalone descrito na [documentação oficial](https://openspec.dev/docs/installation). Ele instala em `~/.local/bin` e não precisa de Node. O pacote npm `@fission-ai/openspec` também funciona.
- **Claude Code:** instale pelo [guia oficial](https://code.claude.com/docs/en/setup) e faça login. Outro agente compatível com as skills do OpenSpec também serve, por isso o item é só recomendado.

## Verificação

`npm run ambiente` confere os três papéis de uma vez. Para conferir um papel só, escolha **um** destes comandos:

| Papel | Comando |
|---|---|
| todos | `npm run ambiente` |
| site | `npm run ambiente -- --papel site` |
| marca | `npm run ambiente -- --papel marca` |
| agente | `npm run ambiente -- --papel agente` |

O comando não instala nem altera nada. Para cada item, mostra se está presente, a versão quando ela importa e, se faltar, para que serve e como instalar. No fim, mostra um resumo por papel. Termina com erro só quando falta um item obrigatório do papel conferido. O que é exclusivo de outro papel, ou só recomendado, aparece como aviso.

Se ele acusar falta de algo que o script instala, como o Chromium, rode o script de novo em vez de instalar o item à mão.

Um agente que começa a trabalhar numa máquina que não conhece pode rodar `npm run ambiente` para saber, sem instalar nada, se consegue gerar o site, a marca, imagens e PDFs.

## Papéis

- **site:** rodar, gerar e testar o site (`npm run dev`, `npm run build`, `npm run check`).
- **marca:** regerar a marca em `brand/` (`npm run brand`). O site não precisa disso: ele usa os arquivos da marca já gerados e versionados.
- **agente:** a máquina onde o agente de IA trabalha. Precisa de tudo, porque o agente analisa e gera imagens, roda o build, regera a marca, confere PDFs e usa o OpenSpec.

### Para todos os papéis

| Item | Para quê | Instalação |
|---|---|---|
| git | clonar o repositório e versionar as mudanças | `sudo apt install git` |
| curl | baixar o instalador do nvm e da CLI do OpenSpec | `sudo apt install curl` |
| Node.js | rodar o Astro, as ferramentas de `tools/` e os scripts da marca. O major tem de ser o do `.nvmrc` | `nvm install` na raiz do repositório |
| npm | instalar as dependências e rodar os scripts | vem com o Node.js |

### Site (e agente)

| Item | Para quê | Instalação |
|---|---|---|
| dependências do site | Astro, Playwright e as demais dependências Node | `npm ci` |
| Chromium do Playwright (site) | capturar as prévias dos artigos, rodar os testes de navegador e o Lighthouse | `npx playwright install --with-deps chromium` |

### Marca (e agente)

| Item | Para quê | Instalação |
|---|---|---|
| dependências da marca | svgo e Playwright do gerador | `npm run brand:setup` |
| Chromium do Playwright (marca) | gerar imagens a partir de HTML (Open Graph, banners, estudos) e conferir o favicon | `npm run brand:setup`; se faltarem bibliotecas do sistema, `npx --prefix brand playwright install-deps chromium` |
| Python 3.11+ | executar o gerador (`brand/src/build.py`) | `sudo apt install python3` (já vem no Ubuntu) |
| librsvg2-bin | converter SVG em PNG e PDF (`rsvg-convert`) | `sudo apt install librsvg2-bin` |
| ImageMagick 7 | gerar o `favicon.ico`, compor, comparar e analisar imagens (`magick`) | `sudo apt install imagemagick` |

O gerador da marca chama `magick`, que só existe no ImageMagick 7. Se o apt da sua versão do Ubuntu trouxer o ImageMagick 6 (só `convert`), instale o 7 pelo [site oficial](https://imagemagick.org/script/download.php). A verificação acusa a falta nesse caso.

### Só o agente

| Item | Para quê | Instalação |
|---|---|---|
| poppler-utils | ver PDFs página a página e ler suas informações (`pdftoppm`, `pdfinfo`) | `sudo apt install poppler-utils` |
| jq | ler e filtrar JSON no terminal, como a saída da CLI do OpenSpec | `sudo apt install jq` |
| CLI do OpenSpec | propor, implementar e arquivar mudanças em `openspec/` | manual, veja [Passos manuais](#passos-manuais) |
| Claude Code (recomendado) | o agente de IA usado no projeto | manual, veja [Passos manuais](#passos-manuais) |

## Fora da lista

- **`ghostscript`:** chega como dependência do ImageMagick. Nada no repositório o chama diretamente.
- **`fontconfig` e `python3-fonttools`:** já constaram dos pré-requisitos da marca, mas o gerador não os usa. O `fontconfig` chega como dependência do Chromium e do `librsvg2-bin`.
