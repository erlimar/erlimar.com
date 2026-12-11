# Tarefas

## 1. Escrita

- [ ] 1.1 Escrever o texto em `src/content/artigos/<slug>/index.md` com `rascunho: true`, a partir da pauta, da pesquisa e da spec. Verificação: `npm run dev` ou `npm run rascunhos` mostra o artigo com a faixa "RASCUNHO".

## 2. Revisão

- [ ] 2.1 Conferir o texto contra cada requisito da spec do artigo. Verificação: todos os requisitos atendidos; o que faltar volta para a 1.1.
- [ ] 2.2 Conferir cada dado do texto contra a pesquisa. Verificação: todo dado tem origem na pesquisa e nada de "Não confirmado" entrou sem a confirmação do autor.
- [ ] 2.3 Conferir a voz (pt-BR, primeira pessoa, tom direto, nada copiado de textos antigos) e a ficha (`docs/conteudo.md`). Verificação: `npm run tipos`, `npm run build` e `npm run verificar` passam.

## 3. Prévia e aprovação

- [ ] 3.1 Gerar o PDF com `npm run pdf -- <slug>`, conferir as páginas com `pdftoppm` e enviar o PDF ao autor (na própria sessão, se for remota). Verificação: o autor recebeu o PDF ou viu a prévia.
- [ ] 3.2 Registrar a aprovação explícita do autor. Verificação: esta linha termina com "Aprovado pelo autor em AAAA-MM-DD."

## 4. Publicação

- [ ] 4.1 Tirar `rascunho: true`, ajustar `publicado` (artigo novo) ou `atualizado` (atualização) para a data do dia, e enviar à main. Verificação: `npm run check` passa antes do envio.
- [ ] 4.2 Conferir o deploy. Verificação: o workflow do GitHub Actions termina com sucesso e `https://erlimar.com/artigos/<slug>/` mostra o artigo sem a faixa.

## Workflow follow-up

- Arquivar a change (`openspec archive`), para a spec do artigo passar a valer em `openspec/specs/conteudo/artigos/<slug>/`.
