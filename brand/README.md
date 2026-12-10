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

O que instalar para regerar a marca (papel **marca**) está na lista única de pré-requisitos, em [`docs/maquina.md`](../docs/maquina.md). Numa máquina nova, `bash tools/preparar-maquina.sh` instala tudo, e `npm run ambiente -- --papel marca` confere o que falta sem instalar nada.

Na raiz do repositório, este comando instala as dependências Node da marca (svgo e Playwright) e o Chromium usado pelo Playwright:

```bash
npm run brand:setup
```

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
