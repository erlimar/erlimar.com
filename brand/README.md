# Marca Erlimar

Esta pasta contém a identidade visual de **Erlimar Silva Campos**: o símbolo, o letreiro, os tokens de cor e tipografia, os ícones, as imagens para redes sociais e o guia da marca.

Tudo o que está em `dist/` e em `mockups/` é **gerado** a partir dos arquivos-fonte. No guia, `aplicacao.md`, `downloads.md` e `img/` também são gerados. Nunca edite esses arquivos à mão: altere os fontes e regere.

## Estrutura

```
brand/
  src/        gerador e parâmetros (geometria, versões, cores)
  fonts/      Geist, Newsreader e Geist Mono + licenças OFL 1.1
  tokens/     tokens visuais (cores, tipografia), fonte única de valores
  dist/
    logo/     SVG e PDF de cada versão e variação de cor, além de PNGs
    icons/    favicon.ico, favicon.svg, apple-touch-icon, ícones PWA, manifesto
    social/   imagem Open Graph, avatar e banners
    print/    vetores com cores de impressão e fichas técnicas
  mockups/    matriz de validação e simulações de produção
  guia/       conteúdo da página /marca do site (veja guia/README.md)
  anterioridade.md  registro da busca de marcas parecidas
```

## Pré-requisitos

Os comandos de instalação abaixo são para Ubuntu ou Debian.

| Ferramenta | Para quê | Instalação |
|---|---|---|
| Python 3.11+ | executar o gerador | já vem no Ubuntu |
| `python3-fonttools` | ler métricas e contornos das fontes | `sudo apt install python3-fonttools` |
| `librsvg2-bin` (`rsvg-convert`) | converter SVG em PNG e PDF | `sudo apt install librsvg2-bin` |
| ImageMagick 7 (`magick`) | gerar o `favicon.ico`, compor e comparar imagens | `sudo apt install imagemagick` |
| `fontconfig` | listar as fontes do sistema | `sudo apt install fontconfig` |
| Node.js LTS (22+) | otimizar SVGs e renderizar páginas HTML | via [nvm](https://github.com/nvm-sh/nvm): `nvm install --lts` |
| Playwright + Chromium | gerar imagens a partir de HTML (Open Graph, banners, estudos) | `npm run brand:setup` (veja abaixo) |

Tudo de uma vez:

```bash
sudo apt update && sudo apt install -y python3-fonttools librsvg2-bin imagemagick fontconfig
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.40.3/install.sh | bash
# abra um novo terminal
nvm install --lts
```

Na raiz do repositório, instale as dependências Node da marca (svgo e Playwright) e o Chromium usado pelo Playwright:

```bash
npm run brand:setup
```

Se o Chromium reclamar de bibliotecas do sistema, rode `npx --prefix brand playwright install-deps chromium`, que usa sudo.

## Como regerar tudo

Na raiz do repositório:

```bash
npm run brand
```

O comando refaz `dist/`, `mockups/` e as partes geradas do guia e roda as verificações automáticas, como o contraste dos tokens. Se uma verificação falha, o comando termina com erro e mostra o que reprovou. Para ver a pilha completa de um erro, use `BRAND_DEBUG=1 npm run brand`.

Os arquivos gerados são versionados. Depois de regerar, `git status` mostra exatamente o que a mudança nos fontes alterou.

## Licença

**Marca:** o símbolo, o letreiro e todos os arquivos em `dist/`, `mockups/` e `guia/` são de **uso reservado de Erlimar Silva Campos. Todos os direitos reservados.** O repositório ser público não concede licença de uso da marca. Terceiros podem usar a marca só para referenciar ou divulgar o autor e o site erlimar.com, sem alterá-la. Usar a marca em produtos, serviços ou materiais à venda exige autorização.

**Fontes:** os arquivos em `fonts/` são distribuídos sob a [SIL Open Font License 1.1](https://openfontlicense.org/). O texto de cada licença está ao lado do arquivo da fonte. O letreiro da marca é um desenho próprio e não deriva dessas fontes.
