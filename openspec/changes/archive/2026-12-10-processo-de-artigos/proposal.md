# Proposta: processo de artigos

## Why

Os artigos hoje vão ao ar sem processo registrado. O segundo artigo foi escrito numa conversa e publicado direto na main, e a pauta, a pesquisa e a aprovação ficaram só na sessão. O primeiro artigo teve um contrato próprio (requisitos na `site/conteudo-de-estreia`) e um fluxo de aprovação, e foi o que deu mais segurança ao resultado. O autor quer repetir esse modelo em todo artigo: explorar, pesquisar, refinar e aprovar antes de publicar, com cada artigo e cada atualização relevante registrados no OpenSpec. Ele também quer ver o artigo pronto sem publicá-lo, inclusive numa sessão pelo celular, em que não há acesso direto à máquina que roda o site.

## What Changes

- Um schema próprio do OpenSpec, `artigo`, com as fases pauta, pesquisa, spec do artigo e tarefas (escrita, revisão, aprovação e publicação). Toda change de artigo novo ou de atualização relevante usa esse schema.
- Cada artigo passa a ter uma spec em `openspec/specs/conteudo/artigos/<slug>/`: o contrato com o leitor (tese, o que o leitor leva, afirmações que precisam de fonte, limites), e não o texto.
- Atualizar um artigo publicado de forma relevante (tese, seção, dado) é uma change que modifica a spec dele. Correções pequenas, como digitação ou link, não precisam de change.
- Um build de rascunhos, separado do build de publicação, que gera o site com os rascunhos, uma faixa "RASCUNHO" e `noindex`, e que nunca é publicado.
- Um comando que gera o PDF de um artigo a partir do build de rascunhos, num caminho local conhecido, para o agente enviar o arquivo na própria sessão.
- Uma verificação que impede publicar um artigo sem spec.
- Specs retroativas para os dois artigos já publicados. As exigências específicas do primeiro artigo saem de `site/conteudo-de-estreia` e vão para a spec dele.
- `docs/artigos.md`: um guia de editoração com o agente, escrito para o autor.

## Capabilities

### New Capabilities

- `conteudo/processo-editorial`: como um artigo nasce, é pesquisado, especificado, escrito, aprovado, publicado e atualizado, e a regra de que todo artigo publicado tem spec.
- `site/previa-de-rascunhos`: o build de rascunhos e a exportação do artigo em PDF para revisão sem publicar.
- `conteudo/artigos/refiz-meu-site-e-marca-usando-ia`: o contrato do artigo "Refiz meu site e marca usando IA".
- `conteudo/artigos/infraestrutura-e-requisito-desde-o-primeiro-dia`: o contrato do artigo "Infraestrutura é requisito desde o primeiro dia".

### Modified Capabilities

- `site/artigos`: "Rascunhos não são publicados" passa a admitir o build de rascunhos, além do servidor de desenvolvimento.
- `site/conteudo-de-estreia`: os requisitos específicos do primeiro artigo saem desta spec e vão para a spec do artigo.
- `site/licencas-e-documentacao`: a documentação de manutenção passa a incluir o guia de editoração de artigos.

## Impact

- Novo: `openspec/schemas/artigo/` (schema e modelos), sem mudar o schema padrão do projeto.
- Novos: o script do build de rascunhos e o comando de PDF em `tools/` e no `package.json`, e a pasta de saída deles no `.gitignore`.
- Alterados: a camada que filtra rascunhos (`src/lib/conteudo.ts` e afins), o layout (faixa "RASCUNHO"), `tools/verificar.ts` (artigo publicado sem spec), `docs/conteudo.md`, `README.md`, `CONTRIBUTING.md` e o novo `docs/artigos.md`.
- O build de publicação e o deploy continuam iguais: rascunhos nunca chegam ao `dist/`.
- Depende de `preparar-maquina` (Chromium do Playwright e `poppler-utils` verificados pelo `npm run ambiente`).
