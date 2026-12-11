# Spec Delta

## MODIFIED Requirements

### Requirement: Documentação de manutenção
O repositório SHALL ter em `docs/` a documentação de manutenção que não cabe no README: pelo menos o domínio (`docs/dominio.md`), como escrever conteúdo (`docs/conteudo.md`, com os campos das fichas de artigo e de projeto) e o guia de editoração de artigos com o agente de IA (`docs/artigos.md`).

#### Scenario: Escrever um artigo novo
- **WHEN** o autor quer saber os campos obrigatórios de um artigo
- **THEN** encontra todos em `docs/conteudo.md`, com um exemplo

#### Scenario: Começar um artigo com o agente
- **WHEN** o autor quer escrever um artigo novo ou atualizar um publicado com o agente
- **THEN** encontra em `docs/artigos.md` como pedir, as fases, o que ele aprova em cada uma, como ver o rascunho no site e em PDF, inclusive numa sessão pelo celular, e como publicar
