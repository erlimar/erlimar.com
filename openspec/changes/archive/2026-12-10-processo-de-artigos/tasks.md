# Tarefas

## 1. Pré-requisito

- [x] 1.1 Confirmar que `preparar-maquina` está concluída e rodar `npm run ambiente -- --papel agente`. Verificação: o comando passa, com o Chromium e o `poppler-utils` presentes.

## 2. Build de rascunhos

- [x] 2.1 Centralizar o filtro de rascunhos para valer com `import.meta.env.DEV` ou `SITE_RASCUNHOS=1`, e fazer o `astro.config.mjs` gerar em `.rascunhos/site/` quando `SITE_RASCUNHOS=1`. Verificação: teste de unidade com um rascunho de fixture mostra a página dele no build de rascunhos e nenhuma página, link, feed ou sitemap no build de publicação.
- [x] 2.2 Criar os scripts `npm run rascunhos` (prévias com `--rascunhos`, `SITE_RASCUNHOS=1` e `SITE_PREVIA=1`) e `npm run rascunhos:servir`, e pôr `.rascunhos/` no `.gitignore`. Verificação: o build de rascunhos gera, todas as páginas têm `noindex`, o `robots.txt` bloqueia tudo e `git status` continua limpo.
- [x] 2.3 Criar a faixa "RASCUNHO" no layout do artigo. Verificação: teste de navegador mostra a faixa no rascunho de fixture no build de rascunhos, a faixa passa no axe-core nos dois temas e não aparece em artigos publicados.
- [x] 2.4 Atualizar a seção "Rascunhos" de `docs/conteudo.md` com o build de rascunhos. Verificação: os comandos documentados rodam como escritos.

## 3. PDF do artigo

- [x] 3.1 Criar `tools/pdf.ts` e `npm run pdf -- <slug>` (build de rascunhos, servidor em porta livre, Chromium no tema claro, A4 com fundos, saída em `.rascunhos/pdf/<slug>-<AAAA-MM-DD-HHMM>.pdf`, `--sem-build`, erro com a lista de slugs se o slug não existir). Verificação: testes de unidade cobrem o nome do arquivo e o slug inexistente, e o PDF de um artigo publicado é gerado.
- [x] 3.2 Criar a folha de estilo de impressão mínima e escolher entre a mídia de impressão e a de tela (design D4). Conferir o PDF com `pdftoppm` (páginas em imagem) e `pdftotext` (texto selecionável), e enviá-lo ao autor. Verificação: o autor aprova a aparência do PDF de um artigo publicado e de um rascunho, com a faixa. Aprovado pelo autor em 2026-12-10.
- [x] 3.3 Conferir que a folha de impressão não muda nada na tela. Verificação: `npm run test:navegador` e `npm run lighthouse` passam como antes.

## 4. Schema `artigo`

- [x] 4.1 Criar `openspec/schemas/artigo/` a partir de `openspec schema fork spec-driven artigo`, com os artefatos pauta, pesquisa, specs e tarefas, os modelos e as instruções do design D1 (aprovação da pauta, origem de cada dado, spec sem texto, voz, tarefas fixas de escrita, revisão, prévia e PDF, aprovação com data, publicação e deploy). Verificação: `openspec schema validate artigo` passa e o schema padrão do projeto continua `spec-driven`.
- [x] 4.2 Testar o schema numa change descartável (`openspec new change artigo-teste --schema artigo`), percorrendo `status` e `instructions` de cada artefato, e apagar a change depois. Verificação: as fases aparecem na ordem certa e o `apply` acompanha o `tasks.md`.

## 5. Specs dos artigos e verificação

- [x] 5.1 Criar em `tools/verificar.ts` a verificação "todo artigo publicado tem spec" (design D5), aceitando spec em `openspec/specs/` ou numa change ativa. Verificação: testes de unidade cobrem artigo com spec principal, com spec só numa change ativa, sem spec (erro com o slug) e rascunho sem spec (ignorado).
- [x] 5.2 Conferir as specs retroativas desta change contra os dois artigos publicados. Verificação: cada requisito é atendido pelo texto no ar e o autor concorda com o contrato de cada artigo. Aprovado pelo autor em 2026-12-10.
- [x] 5.3 Rodar `npm run verificar` com esta change ativa. Verificação: passa, porque as specs dos dois artigos estão na change.

## 6. Guia e instruções

- [x] 6.1 Escrever `docs/artigos.md` (design D7) com um exemplo enxuto de pauta, pesquisa e spec. Verificação: leitura e aprovação do autor. Aprovado pelo autor em 2026-12-10.
- [x] 6.2 Acrescentar ao `AGENTS.md` a regra de que artigo novo ou atualização relevante segue `docs/artigos.md` e o schema `artigo`, e apontar para o guia no `README.md` ("Como publicar") e no `CONTRIBUTING.md` (fluxo de uma mudança). Verificação: `npm run verificar` sem links quebrados e nenhuma instrução duplicada entre os documentos.

## 7. Integração

- [x] 7.1 Rodar `npm run check` completo. Verificação: passa.

## Workflow follow-up

- Arquivar a mudança depois da aprovação do autor e conferir que `openspec/specs/conteudo/` tem o processo editorial e as specs dos dois artigos, e que `npm run verificar` continua passando sem a change ativa.
- O primeiro artigo novo depois disso é o teste real do processo: criá-lo com `--schema artigo` e ajustar o schema e o guia com o que aparecer.
