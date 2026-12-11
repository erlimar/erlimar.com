# Como escrever um artigo com o agente

Todo artigo novo, e toda atualização relevante de um artigo publicado, passa por uma change do OpenSpec com o schema `artigo`. O agente faz o trabalho pesado: pauta, pesquisa, spec, texto, revisão e prévia. Você decide a tese, aprova cada fase e só publica depois de ver o artigo pronto.

Os campos da ficha de um artigo estão em [`docs/conteudo.md`](conteudo.md). A regra que este guia segue é a spec `conteudo/processo-editorial`.

## Como pedir

Diga ao agente a ideia, mesmo crua:

> Quero um artigo sobre por que eu testo a restauração do backup antes do primeiro cadastro.

O agente cria a change `artigo-<slug>` com `openspec new change artigo-<slug> --schema artigo` e começa pela pauta. Ele não escreve o texto antes de a pauta, a pesquisa e a spec estarem prontas.

Para atualizar um artigo publicado, diga qual é e o que muda. A change se chama `atualiza-<slug>`.

## As fases e o que você aprova

| Fase | Arquivo na change | O que o agente faz | O que você faz |
|---|---|---|---|
| Pauta | `pauta.md` | registra a ideia, a tese, o leitor, o que ele leva, o tema, a série e o slug | aprova a pauta. Sem a sua aprovação, o agente não segue |
| Pesquisa | `pesquisa.md` | lista as fontes, os dados com a origem de cada um e o que não foi confirmado | responde às perguntas e confirma o que só você sabe |
| Spec | `specs/conteudo/artigos/<slug>/spec.md` | escreve o contrato com o leitor: tese, o que ele leva, afirmações com fonte e limites | confere se a promessa é a que você quer fazer |
| Tarefas | `tasks.md` | escreve o texto como rascunho, revisa contra a spec e a pesquisa, gera a prévia e o PDF | lê o PDF ou a prévia e aprova, ou pede ajustes |
| Publicação | `tasks.md` | tira a marca de rascunho, ajusta a data, roda `npm run check`, envia à `main` e confere o deploy | nada, além de ter aprovado antes |

A sua aprovação do texto fica registrada na change, com a data. Sem ela, o artigo continua como rascunho.

A spec do artigo não é o texto. Ela diz o que o artigo promete ao leitor, de um jeito que dá para conferir no texto pronto. Quando o artigo vai ao ar e a change é arquivada, a spec passa a valer em `openspec/specs/conteudo/artigos/<slug>/`.

## Um exemplo enxuto

Num artigo curto de opinião, cada fase cabe em poucas linhas.

`pauta.md`:

```markdown
## Tese
Backup que nunca foi restaurado não é backup.

## Para quem
Quem começa um projeto e deixa a operação para depois.

## O que o leitor leva
Um roteiro de 15 minutos para testar a primeira restauração.

## Tema, série e parte
- Tema: infra-e-operacao
- Série: nenhuma

## Slug proposto
`backup-nao-restaurado-nao-e-backup`

Aprovada pelo autor em 2027-01-10.
```

`pesquisa.md`:

```markdown
## Dados e exemplos
- A restauração do banco do site levou 4 minutos. [autor]
- O comando de restauração do PostgreSQL é pg_restore. [fonte: https://www.postgresql.org/docs/current/app-pgrestore.html]

## Não confirmado
- "A maioria das empresas nunca testou o backup": sem fonte. Fica de fora.
```

`specs/conteudo/artigos/backup-nao-restaurado-nao-e-backup/spec.md`:

```markdown
### Requirement: Roteiro de restauração
O artigo SHALL trazer um roteiro curto para testar a primeira restauração.

#### Scenario: Leitor quer testar hoje
- **WHEN** alguém termina o artigo
- **THEN** consegue seguir o roteiro e restaurar um backup num servidor separado
```

## Ver o rascunho

O artigo fica com `rascunho: true` na ficha até você aprovar. Há três jeitos de vê-lo, e nenhum deles publica nada:

| Jeito | Comando | Quando usar |
|---|---|---|
| Servidor de desenvolvimento | `npm run dev` | enquanto o texto está sendo escrito; recarrega a cada mudança |
| Build de rascunhos | `npm run rascunhos` e depois `npm run rascunhos:servir` | para ver o site gerado como vai ao ar, em `http://localhost:4323/` |
| PDF | `npm run pdf -- <slug>` | para ler longe da máquina, inclusive pelo celular |

Nos três, o artigo em rascunho aparece com a faixa "RASCUNHO" no topo. O build de rascunhos fica em `.rascunhos/site/`, com `noindex` em todas as páginas, e os PDFs em `.rascunhos/pdf/<slug>-<AAAA-MM-DD-HHMM>.pdf`. A pasta `.rascunhos/` não vai para o git, e o deploy só publica o `dist/`.

O comando de PDF gera o build de rascunhos antes. Se ele já estiver atualizado, use `npm run pdf -- <slug> --sem-build`. O comando funciona também com artigos publicados.

## Pelo celular

Numa sessão remota, você não vê a tela da máquina que roda o site. Peça ao agente:

> Me mostra o PDF do artigo.

O agente roda `npm run pdf -- <slug>`, confere as páginas e envia o arquivo na própria sessão. O PDF não sobe para nenhuma outra plataforma. Você lê, responde com os ajustes ou com a aprovação, e o agente registra a aprovação na change.

## Publicar

Publicar é a última tarefa da change: o agente tira `rascunho: true`, põe a data do dia em `publicado`, roda `npm run check` e envia à `main`. O GitHub Actions publica o site, e o agente confere o deploy e a página no ar. Depois disso, a change é arquivada.

A verificação `npm run verificar`, que roda no `npm run check` e no deploy, falha se um artigo publicado não tiver spec em `openspec/specs/conteudo/artigos/<slug>/` nem numa change ativa. Assim nenhum artigo vai ao ar sem passar pelo processo.

## O que dispensa change

| Mudança | Precisa de change? | Data de atualização |
|---|---|---|
| Erro de digitação, link quebrado, formatação | não: vai direto para a `main` | não muda |
| Tese, seção nova ou retirada, dado corrigido | sim: `atualiza-<slug>`, que modifica a spec do artigo | o campo `atualizado` recebe a data do dia |
