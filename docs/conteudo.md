# Como escrever conteúdo

Todo o conteúdo do site fica em `src/content/`, em Markdown com uma ficha (frontmatter YAML) no topo. O build valida cada ficha: se faltar um campo obrigatório ou um valor estiver errado, o build para e a mensagem diz o arquivo e o campo.

```
src/content/
  artigos/<slug>/index.md     um artigo por pasta; as imagens dele ficam na mesma pasta
  projetos/<slug>/index.md    um projeto por pasta; card e banner na mesma pasta
  paginas/<id>.md             os textos das páginas fixas (início, sobre, hibex, agora...)
```

O nome da pasta é o endereço: `src/content/artigos/meu-artigo/index.md` vira `/artigos/meu-artigo/`. Use só letras minúsculas sem acento, números e hífens.

## Artigos

### Campos

| Campo | Obrigatório | O que é |
|---|---|---|
| `titulo` | sim | Título do artigo. |
| `resumo` | sim | Uma ou duas frases. Aparece nas listas, no RSS e nas prévias de compartilhamento. |
| `publicado` | sim | Data de publicação, `AAAA-MM-DD`. Define a ordem das listas. |
| `atualizado` | não | Data da última revisão relevante, `AAAA-MM-DD`. |
| `tema` | sim | Um destes: `codigo`, `arquitetura`, `infra-e-operacao`, `times-e-lideranca`, `jornada-hibex`. |
| `rascunho` | não | `true` para não publicar. O padrão é `false`. |
| `imagem` | não | Caminho relativo de uma imagem da pasta do artigo, usada na prévia de compartilhamento. Sem ela, a prévia é gerada a partir do título. |
| `projetos` | não | Lista de slugs de projetos relacionados, por exemplo `[hibex]`. Cada um precisa existir em `src/content/projetos/`. |
| `serie` | não | A série e a parte, por exemplo `{ id: como-penso-engenharia-de-software-em-2026, parte: 2 }`. Veja [Séries](#séries). |

### Exemplo

`src/content/artigos/deploy-sem-medo/index.md`:

````markdown
---
titulo: Deploy sem medo
resumo: O que mudou quando passamos a publicar várias vezes por dia.
publicado: 2027-01-15
tema: infra-e-operacao
projetos: [hibex]
---

Primeiro parágrafo do artigo.

## Uma seção

Texto, `código em linha` e um bloco:

```ts
export const publicar = () => "sem medo";
```

![Diagrama do pipeline de deploy](./pipeline.png)
````

### Regras do texto

- Toda imagem precisa de texto alternativo: `![descrição](./arquivo.png)`. Sem ele, o build falha. Imagens só decorativas não entram no artigo.
- Guarde as imagens na pasta do artigo e use caminho relativo (`./arquivo.png`). O build gera os tamanhos e formatos e declara as dimensões.
- Comece as seções com `##`. O `#` é o título, que vem da ficha.
- Indique a linguagem dos blocos de código (` ```ts `, ` ```bash `...) para ter destaque de sintaxe.

## Rascunhos

Marque `rascunho: true` na ficha. O rascunho:

- aparece em `npm run dev` e no build de rascunhos, para você revisar, com a faixa "RASCUNHO" no topo do artigo;
- não gera página, não entra em listas, temas, RSS, mapa do site nem na página `/links/` em `npm run build`.

O build de rascunhos é o site gerado como vai ao ar, mas com os rascunhos incluídos, `noindex` em todas as páginas e o `robots.txt` bloqueado. Ele fica em `.rascunhos/site/`, fora do controle de versão, e nunca é publicado: o deploy só publica o `dist/`.

```sh
npm run rascunhos           # gera o build de rascunhos em .rascunhos/site/
npm run rascunhos:servir    # serve em http://localhost:4323/ (Ctrl+C para parar)
```

Para servir em outra porta: `npm run rascunhos:servir -- 4400`.

Como escrever, revisar e aprovar um artigo com o agente, e como gerar o PDF do rascunho, está em [`docs/artigos.md`](artigos.md).

Para publicar, remova a linha `rascunho` (ou troque por `false`) e ajuste `publicado` para a data do dia.

## Séries

Uma série agrupa artigos que se leem em sequência. Cada série é um arquivo em `src/content/series/<slug>.md`, e o slug vira o endereço `/series/<slug>/`.

| Campo | Obrigatório | O que é |
|---|---|---|
| `titulo` | sim | Nome da série. |
| `descricao` | sim | Uma ou duas frases. Aparece na página da série e no fim da parte 1, enquanto ela for a única. |
| `concluida` | não | `true` quando a série terminar. O padrão é `false`. |

Para pôr um artigo numa série, use o campo `serie` na ficha do artigo, com o slug da série e o número da parte. Então:

- o topo do artigo mostra a série e a parte, e o fim lista as partes publicadas, com o link para a próxima quando ela já estiver no ar;
- as listas de artigos mostram a série ao lado do artigo, sem mudar a ordem por data;
- a página da série só existe quando ela tem ao menos uma parte publicada, e rascunhos nunca aparecem em nada da série.

Enquanto a série está aberta, o site mostra só "Parte 2". Quando você marcar `concluida: true`, passa a mostrar "Parte 2 de 5". Assim dá para mudar a ordem das partes seguintes sem deixar números errados no site. O build falha se a série não existir ou se duas partes publicadas tiverem o mesmo número.

Não mude o slug de uma série publicada: ele é o endereço da página. O título pode mudar à vontade.

## Projetos

### Campos

| Campo | Obrigatório | O que é |
|---|---|---|
| `titulo` | sim | Nome do projeto. |
| `resumo` | sim | Uma frase sobre o projeto, mostrada no card. |
| `periodo.inicio` | sim | Início, `AAAA-MM-DD` (o site mostra mês e ano). |
| `periodo.fim` | não | Fim. Sem ele, o site mostra "desde ...". |
| `papel` | sim | O seu papel: "fundador", "autor e mantenedor", "arquiteto"... |
| `situacao` | sim | Um destes: `ativo`, `encerrado`, `arquivado`. |
| `tecnologias` | não | Lista, por exemplo `[C#, Rust]`. |
| `site` | não | Endereço público do projeto. Gera o botão "Visitar o site". |
| `codigo` | não | Endereço do código. Gera o botão "Ver o código". |
| `card` | não | Imagem do card na lista, na proporção 1200 × 630. Sem ela, usa o banner. |
| `banner` | não | Imagem larga do topo da página do projeto. |
| `ordem` | não | Número inteiro. Projetos com ordem vêm primeiro, do menor para o maior; os demais, do mais recente ao mais antigo. |
| `pagina` | não | Página própria do projeto, como `/hibex/`. O card leva para ela e `/projetos/<slug>/` não é gerada. |

### O depoimento

O texto do projeto é o seu depoimento e precisa destas três seções, com estes títulos exatos (sem elas, o build falha):

```markdown
## Do que se tratou

## Os desafios

## O que aprendi
```

Projetos com `pagina` não precisam das seções: o texto fica na página própria.

### Exemplo

`src/content/projetos/meu-projeto/index.md`:

```markdown
---
titulo: Meu projeto
resumo: Uma ferramenta de linha de comando para publicar sites estáticos.
periodo:
  inicio: 2019-03-01
  fim: 2022-06-30
papel: autor e mantenedor
situacao: encerrado
tecnologias: [Rust]
codigo: https://github.com/erlimar/meu-projeto
card: ./card.png
banner: ./banner.png
---

## Do que se tratou

...

## Os desafios

...

## O que aprendi

...
```

Artigos que listam o projeto em `projetos` aparecem no fim da página dele.

## Páginas fixas

Os textos de `/`, `/sobre/`, `/hibex/`, `/agora/`, `/licencas/`, `/projetos/` e `/links/` ficam em `src/content/paginas/<id>.md`:

| Campo | Obrigatório | O que é |
|---|---|---|
| `titulo` | sim | Título da página. |
| `descricao` | sim | Descrição para buscadores e prévias. |
| `atualizado` | só em `agora.md` | Data mostrada como "Atualizado em". Atualize sempre que mudar o texto. |

## Temas

Os nomes e as descrições dos temas ficam em `src/config/site.ts`. Um tema só ganha página quando tem pelo menos um artigo publicado.

## Antes de publicar

```bash
npm run dev      # revise o texto em http://localhost:4321
npm run build    # confirma que as fichas e as imagens estão válidas
```

Depois, faça o commit e o push na `main`: o site é publicado em seguida.
