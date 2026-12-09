# Guia da marca: conteúdo da página /marca

Esta pasta tem o conteúdo do guia público, que a fundação do site publica em `/marca`. Sugestão de ordem na página:

| Ordem | Arquivo | Conteúdo | Origem |
|---|---|---|---|
| 1 | [conceito.md](conceito.md) | Posicionamento, atributos, o letreiro, o joão-de-barro e por que ele está de pé no nome | escrito à mão |
| 2 | [aplicacao.md](aplicacao.md) | Versões, cores, área de proteção, tamanhos mínimos, tipografia, cores de tela e impressão, bordado, estampa, uso correto e incorreto | **gerado** por `npm run brand` |
| 3 | [downloads.md](downloads.md) | Mestres SVG e PDF, PDFs CMYK, PNGs, ícones e imagens para redes | **gerado** por `npm run brand` |
| 4 | [licenca.md](licenca.md) | Licença de uso da marca | escrito à mão |

Para a fundação do site, mas fora da página:

- [esc.md](esc.md): os quatro detalhes escondidos do "esc" (comportamento, textos, acessibilidade e prioridade);
- [joao-de-barro.md](joao-de-barro.md): as observações da espécie que deram base ao desenho.

As imagens em `img/` são geradas. Os links do guia são relativos a esta pasta e apontam para `../dist/` e `../tokens/`. Ao publicar, o site deve copiar esses arquivos e ajustar os caminhos.
