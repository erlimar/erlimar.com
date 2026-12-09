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

- aparece em `npm run dev`, para você revisar;
- não gera página, não entra em listas, temas, RSS, mapa do site nem na página `/links/` em `npm run build`.

Para publicar, remova a linha `rascunho` (ou troque por `false`) e ajuste `publicado` para a data do dia.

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
