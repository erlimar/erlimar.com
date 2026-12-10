# Tarefas

## 1. Dados e validação

- [x] 1.1 Criar a coleção `series` em `src/content.config.ts` (`titulo`, `descricao`, `concluida` com padrão `false`) e o campo opcional `serie: { id, parte }` nos artigos (D1, D2)
- [x] 1.2 Validar em `carregarArtigos()` que a série referenciada existe e que não há partes repetidas na mesma série, com mensagens que apontam os artigos (D3)
- [x] 1.3 Criar `partesDaSerie`, `seriesPublicadas` e `rotuloDaParte` em `src/lib/conteudo.ts`, derivando tudo de `artigosPublicados()` (D4)
- [x] 1.4 Testes unitários do rótulo: série aberta mostra "Parte N", série concluída mostra "Parte N de T"

## 2. Fixtures de teste

- [x] 2.1 Criar uma série de teste em `tests/fixtures/content/series/` com duas partes publicadas e uma terceira em rascunho, mantendo um artigo sem série (D7)
- [x] 2.2 Ajustar o site de teste (`tests/apoio/site-de-teste.ts`) para copiar também as séries de teste e excluir as reais

## 3. Apresentação

- [x] 3.1 Topo do artigo: linha "Série <nome> · Parte N" com link para a página da série (D5)
- [x] 3.2 Fim do artigo: bloco "Nesta série" com as partes publicadas em ordem, a atual marcada com `aria-current` e sem link, e o link "Próxima parte" quando existir; com uma parte só, a descrição e o link da série (D5)
- [x] 3.3 `ItemArtigo`: indicação discreta da série e da parte nas listas, sem mudar a ordem por data
- [x] 3.4 Página `src/pages/series/[serie].astro`, gerada só para séries com partes publicadas, com título, descrição e as partes em ordem de parte

## 4. SEO e verificação

- [x] 4.1 `postagem()` com `isPartOf` (`CreativeWorkSeries` com nome e URL) nos artigos de série, e `CollectionPage` na página da série (D6)
- [x] 4.2 Aceitar `/series/<série>/` no mapa de páginas de `tools/verificar.ts`, com teste unitário

## 5. Testes de navegador

- [x] 5.1 Topo e fim do artigo: série e parte visíveis, link para a série, lista em ordem, parte atual sem link, "Próxima parte" na parte 1 e ausente na parte 2
- [x] 5.2 Rascunho fora de tudo: a parte em rascunho não aparece em listas, contagem nem link de próxima parte
- [x] 5.3 Série aberta sem total ("de N" não aparece em nenhuma página)
- [x] 5.4 Página da série: descrição e partes em ordem; artigo sem série sem nenhum bloco de série; listas com a indicação só nos artigos de série
- [x] 5.5 JSON-LD do artigo de série com `isPartOf`

## 6. Conteúdo e documentação

- [x] 6.1 Criar a série "Como penso engenharia de software em 2026" com a descrição aprovada pelo autor
- [x] 6.2 Ligar "Infraestrutura é requisito desde o primeiro dia" à série como parte 1
- [x] 6.3 Seção de séries em `docs/conteudo.md`: como criar uma série, ligar um artigo, e marcar como concluída
- [x] 6.4 Build, `npm run verificar`, `astro check`, testes unitários e de navegador passando; conferir a página do artigo e da série no celular e no computador

## 7. Publicação

- [ ] 7.1 Commit e push em `main`, com o CI verde
- [ ] 7.2 Conferir em produção a página da série, o artigo e o JSON-LD no validador do schema.org

## Workflow follow-up

- Arquivar a mudança e sincronizar as specs depois da publicação aprovada.
