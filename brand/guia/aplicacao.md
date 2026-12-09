# Aplicação da marca

<!-- Gerado por `npm run brand` (brand/src/step_guia.py). Não edite à mão: os valores vêm de brand/tokens/tokens.json e brand/dist/logo/limites.json. -->

## Versões

A marca tem quatro versões. Use a completa sempre que couber.

| Versão | Quando usar |
|---|---|
| Versão completa | A marca inteira. Primeira escolha: cabeçalho do site, imagem de prévia, capas, camisetas. |
| Letreiro | Só o nome, com o A comum. Faixas estreitas, rodapés, etiquetas e assinaturas, onde o pássaro não cabe. |
| Símbolo | Só o pássaro. Avatar, estampa pequena, bordado, onde o nome já está por perto. |
| Símbolo reduzido | Silhueta simplificada do pássaro. Favicon, ícones pequenos e bordado pequeno. |

## Variações de cor

Cada versão existe em cinco variações. Nenhuma outra combinação de cores é permitida.

| Variação | Cores | Onde usar |
|---|---|---|
| `principal` | pássaro em petróleo e letreiro na cor do texto | fundos claros: o fundo e a superfície do tema claro, branco e papel claro |
| `fundo-escuro` | pássaro em petróleo claro e letreiro em papel | fundos escuros: o fundo e a superfície do tema escuro |
| `preta` | tudo em preto | impressão em uma cor sobre fundo claro, carimbo, gravação, documentos em preto e branco |
| `branca` | tudo em branco | uma cor sobre fundo escuro ou foto escura, tecido escuro, tinta branca |
| `petroleo` | tudo em petróleo | uma cor sobre fundo claro, tecido claro, brindes |

Sobre fundo escuro, use sempre a variação para fundo escuro ou a branca, **nunca a principal**, cujo letreiro escuro some no fundo.

## Área de proteção

Em volta da marca há uma margem livre, onde nenhum texto, imagem ou borda pode entrar. A margem é medida a partir da área ocupada pelo desenho inteiro, incluindo as pontas e, na versão completa, o pássaro acima das letras.

| Versão | Margem | Unidade x |
|---|---|---|
| Versão completa | 1x | metade da altura das letras |
| Letreiro | 1x | metade da altura das letras |
| Símbolo | 1x | 1/4 da altura do desenho |
| Símbolo reduzido | 1x | 1/4 da altura do desenho |

![Área de proteção da versão completa: margem de 1x, com x igual à metade da altura das letras](img/protecao.png)

## Tamanhos mínimos

Abaixo do mínimo de uma versão, use a versão indicada no lugar dela. Não encolha a versão além do limite. Os mínimos em milímetros são calculados a partir do traço, do vão e do ponto mais finos de cada versão.

| Versão | Medida | Tela | Estampa | Bordado | Abaixo do mínimo, use |
|---|---|---|---|---|---|
| Versão completa | largura | 120 px | 24 mm | 68 mm | Símbolo reduzido |
| Letreiro | largura | 80 px | 22 mm | 51 mm | Símbolo reduzido |
| Símbolo | altura | 48 px | 7 mm | 17 mm | Símbolo reduzido |
| Símbolo reduzido | altura | 16 px | 4 mm | 12 mm | é o menor tamanho da marca |

## Tipografia

O site e os materiais usam três famílias, todas com licença SIL OFL 1.1 e com os arquivos em `brand/fonts/`. **O letreiro não usa nenhuma delas**: é um desenho próprio.

| Papel | Família | Alternativa |
|---|---|---|
| Títulos e interface | Geist | `system-ui, sans-serif` |
| Texto corrido dos artigos | Newsreader | `Georgia, serif` |
| Código | Geist Mono | `ui-monospace, monospace` |

## Cores para tela

Paleta "P3.4 Papel quente". Todo texto tem contraste de pelo menos 4,5:1 (WCAG AA) contra o fundo e a superfície do tema.

| Token | Tema claro | Tema escuro |
|---|---|---|
| fundo | `#fbfaf7` | `#141312` |
| superficie | `#f3f1ec` | `#1d1c1a` |
| borda | `#e6e2da` | `#2b2926` |
| texto | `#1d1c1a` | `#ece8e2` |
| texto-secundario | `#67645e` | `#a09b93` |
| destaque | `#0b6e66` | `#4fc7b6` |
| codigo-palavra-chave | `#8b3a7e` | `#e0a0d4` |
| codigo-tipo | `#285fa8` | `#9dbcf2` |
| codigo-string | `#7a5a12` | `#e2c27a` |

## Cores para impressão

CMYK calculado pelo perfil **PSO Coated v3 (FOGRA51), intenção colorimétrica relativa com compensação de ponto preto**. As referências Pantone são candidatos para comparar com um guia físico. A escolha final depende de prova física.

| Cor | Hex | RGB | CMYK | Pantone (candidatos) | Status do Pantone | Uso |
|---|---|---|---|---|---|---|
| petroleo | `#0b6e66` | R11 G110 B102 | C79 M22 Y49 K33 | PANTONE 7714 C, PANTONE 7715 C, PANTONE 3292 C, PANTONE 323 C | a definir na prova física | pássaro na versão principal; versão uma cor petróleo |
| petroleo-claro | `#4fc7b6` | R79 G199 B182 | C61 M0 Y36 K0 | PANTONE 3255 C, PANTONE 7465 C, PANTONE 3265 C | a definir na prova física | pássaro na versão para fundo escuro; uma cor sobre tecido escuro |
| tinta | `#1d1c1a` | R29 G28 B26 | C67 M59 Y51 K83 | PANTONE Black 6 C, PANTONE Neutral Black C | a definir na prova física | letreiro na versão principal |
| papel | `#ece8e2` | R236 G232 B226 | C8 M8 Y10 K0 | PANTONE Warm Gray 1 C, PANTONE 9224 C | a definir na prova física | letreiro na versão para fundo escuro |

- Em impressão de uma cor, o preto da marca é **preto puro K100**. Traço fino em preto composto depende de registro perfeito.
- O branco é uma cor especial (tinta branca em serigrafia ou transfer), e não a ausência de tinta.
- Os PDFs em `dist/print/` já trazem esses valores, e cada versão tem uma ficha técnica (`dist/print/ficha-<versão>.md`).

## Bordado

- Traço de pelo menos **1,2 mm**, vão entre traços de pelo menos **1 mm** e nenhum ponto isolado menor que **1,5 mm**, no tamanho de aplicação.
- **Boné** (frente com cerca de 55 mm de largura): use o **símbolo**. Nesse tamanho, ele tem traço de 3,33 mm, vão de 3,5 mm e olho de 3,66 mm.
- Versão completa: a partir de **68 mm** de largura.
- Letreiro: a partir de **51 mm** de largura.
- Símbolo: a partir de **17 mm** de altura.
- Símbolo reduzido: a partir de **12 mm** de altura.
- Use no máximo duas cores de linha: petróleo e a cor do texto (ou do papel, em tecido escuro), ou uma cor só.
- O digitalizador de bordado adapta o vetor ao ponto. As formas, as proporções e as cores não mudam.

## Estampa

- Traço de pelo menos **0,5 mm** no tamanho de aplicação.
- No máximo **duas cores sólidas**, sem degradê, sem meio-tom e sem sombra.
- **Tecido claro:** variação principal, preta ou petróleo.
- **Tecido escuro:** variação para fundo escuro ou branca. Em uma cor, branco ou petróleo claro (`#4fc7b6`).
- Versão completa: a partir de **24 mm** de largura.
- Letreiro: a partir de **22 mm** de largura.
- Símbolo: a partir de **7 mm** de altura.
- Símbolo reduzido: a partir de **4 mm** de altura.

## Uso correto

![Correto: A versão principal sobre o fundo claro da paleta, com a área de proteção livre.](img/certo-claro.png)

A versão principal sobre o fundo claro da paleta, com a área de proteção livre.

![Correto: Sobre fundo escuro, use a variação para fundo escuro, com o letreiro claro.](img/certo-escuro.png)

Sobre fundo escuro, use a variação para fundo escuro, com o letreiro claro.

![Correto: Em impressão de uma cor, use a variação preta, branca ou petróleo, sem misturar.](img/certo-uma-cor.png)

Em impressão de uma cor, use a variação preta, branca ou petróleo, sem misturar.

## Uso incorreto

Cada imagem abaixo mostra uma aplicação **errada**. Não faça assim.

![Incorreto: Não distorça a marca. Amplie e reduza sempre mantendo a proporção original.](img/nao-distorcer.png)

**Incorreto.** Não distorça a marca. Amplie e reduza sempre mantendo a proporção original.

![Incorreto: Não troque as cores. Use só as cinco variações: principal, fundo escuro, preta, branca e petróleo.](img/nao-cores.png)

**Incorreto.** Não troque as cores. Use só as cinco variações: principal, fundo escuro, preta, branca e petróleo.

![Incorreto: Não separe o pássaro do nome nem mude ele de lugar. Na versão completa, as pernas dele são o A.](img/nao-separar.png)

**Incorreto.** Não separe o pássaro do nome nem mude ele de lugar. Na versão completa, as pernas dele são o A.

![Incorreto: Não aplique a marca sobre um fundo sem contraste. Em fundo escuro, use a variação para fundo escuro ou a branca.](img/nao-contraste.png)

**Incorreto.** Não aplique a marca sobre um fundo sem contraste. Em fundo escuro, use a variação para fundo escuro ou a branca.

![Incorreto: Não adicione efeitos: sombra, contorno, degradê, brilho, relevo ou 3D. A marca é sempre plana e sólida.](img/nao-efeitos.png)

**Incorreto.** Não adicione efeitos: sombra, contorno, degradê, brilho, relevo ou 3D. A marca é sempre plana e sólida.

![Incorreto: Não recrie o letreiro com uma fonte, nem com a Geist do site. Use sempre os arquivos da marca.](img/nao-fonte.png)

**Incorreto.** Não recrie o letreiro com uma fonte, nem com a Geist do site. Use sempre os arquivos da marca.
