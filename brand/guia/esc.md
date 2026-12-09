# "esc": os detalhes escondidos

E·S·C são as iniciais de **Erlimar Silva Campos**, e também o nome da tecla de "sair". As iniciais **não fazem parte da marca**: não há tecla desenhada, nem "esc" no logo, nem ícone de teclado. Elas aparecem só como pequenas descobertas no site, para quem presta atenção.

Este documento define os quatro detalhes, e a fundação do site implementa todos. Para cada um, estão definidos o comportamento, os textos, a acessibilidade e a prioridade em relação a diálogos e menus.

## 1. A tecla Esc em qualquer página

**Comportamento**
- Ao apertar Esc numa página do site, aparece uma nota discreta no canto inferior da tela.
- A nota some sozinha depois de 4 segundos. Ela também some ao apertar Esc de novo ou ao clicar fora dela.
- Apertar Esc de novo enquanto a nota está visível não abre uma segunda nota.
- A nota não tem botão, não muda a URL e não interrompe a leitura nem a rolagem.
- A tecla é ignorada quando o foco está num campo de texto, para não atrapalhar quem digita.

**Texto**
- `e·s·c — Erlimar Silva Campos.`
- O texto usa a Geist Mono, na cor de texto secundário. As três letras e·s·c ficam em petróleo.

**Acessibilidade**
- A nota fica numa região `aria-live="polite"`, que já existe no carregamento da página e começa vazia. O texto é inserido quando a tecla é apertada, e o leitor de tela anuncia sem interromper o que estiver lendo.
- A nota não recebe foco e não prende o teclado.
- A nota só aparece por ação de quem lê, nunca sozinha.
- Com `prefers-reduced-motion: reduce`, a nota aparece e some sem animação. Sem essa preferência, ela aparece e some com um esmaecimento curto, de até 200 ms.
- O contraste do texto atende o mínimo de 4,5:1 dos tokens, nos dois temas.

**Prioridade**
- Se houver um diálogo, um menu, uma busca ou qualquer camada aberta, **o Esc fecha essa camada, e a nota não aparece**. A nota só aparece quando não há nada aberto para o Esc fechar.
- O site trata a tecla depois dos componentes: se um componente já usou o Esc (por exemplo, cancelou o evento), a nota não aparece.

## 2. A página 404

**Comportamento**
- A página de "não encontrado" mostra uma instrução para voltar ao início com a tecla Esc, e a tecla funciona de fato: Esc leva para a página inicial.
- Nessa página, o Esc leva ao início **em vez de** mostrar a nota do detalhe 1.
- A mesma página tem um link comum para o início, para quem não usa teclado.

**Texto**
- Título: `Página não encontrada.`
- Instrução: `Aperte Esc para voltar ao início.` O "Esc" é mostrado como texto em Geist Mono, sem desenho de tecla.
- Link: `Voltar ao início`.

**Acessibilidade**
- A instrução não é a única forma de sair: o link "Voltar ao início" está sempre visível e pode ser alcançado pelo teclado.
- A navegação pelo Esc é uma ida comum para a página inicial, que entra no histórico do navegador. O botão "voltar" continua funcionando.

**Prioridade**
- Se houver um menu ou diálogo aberto na 404, o Esc fecha a camada primeiro, como no detalhe 1. Só o Esc seguinte leva ao início.

## 3. As iniciais no rodapé

**Comportamento**
- No rodapé, o nome completo aparece como `Erlimar Silva Campos`. Ao passar o cursor sobre o nome, ou ao focá-lo pelo teclado, as iniciais **E**, **S** e **C** acendem em petróleo, e o resto do nome continua como está.
- Ao tirar o cursor ou o foco, as letras voltam à cor normal.

**Texto**
- Nenhum texto novo. O destaque é só de cor, no próprio nome.

**Acessibilidade**
- O nome continua sendo lido normalmente pelo leitor de tela, sem soletrar e sem anunciar o destaque, que é decorativo.
- O destaque funciona com o foco do teclado, e não só com o mouse.
- Com `prefers-reduced-motion: reduce`, as letras mudam de cor na hora. Sem essa preferência, a transição é curta, de até 200 ms.
- O petróleo do tema mantém contraste de pelo menos 4,5:1 sobre o fundo do rodapé, nos dois temas.

**Prioridade**
- Não interage com diálogos nem menus.

## 4. A assinatura no console

**Comportamento**
- Ao carregar o site, o console do navegador mostra uma assinatura curta, uma vez por carregamento de página.
- Só texto: nenhum link rastreado, nenhum script extra e nenhuma mensagem de erro ou aviso.

**Texto**
```
e·s·c — Erlimar Silva Campos
erlimar.com · do código à produção. O código deste site é aberto: github.com/erlimar/erlimar.com
```
- A primeira linha usa estilo de console (`%c`) em petróleo e em negrito. A segunda é texto comum.

**Acessibilidade**
- Não se aplica à leitura da página: o console só é visto por quem o abre de propósito.

**Prioridade**
- Não interage com diálogos nem menus.

## Resumo para a implementação

| Detalhe | Gatilho | Resultado | Quando não acontece |
|---|---|---|---|
| Nota do Esc | Esc em qualquer página | Nota `e·s·c — Erlimar Silva Campos.`, anunciada de forma educada, que some sozinha | Há camada aberta (o Esc fecha a camada); o foco está num campo de texto; a página é a 404 |
| 404 | Esc na página 404 | Vai para a página inicial | Há camada aberta (o Esc fecha a camada primeiro) |
| Rodapé | Cursor ou foco no nome | E, S e C acendem em petróleo | — |
| Console | Carregamento da página | Assinatura de duas linhas | — |

Em todos os casos, com movimento reduzido, nada é animado.
