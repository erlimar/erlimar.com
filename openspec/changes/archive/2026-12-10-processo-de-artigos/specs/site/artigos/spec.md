# Spec Delta

## MODIFIED Requirements

### Requirement: Rascunhos não são publicados
Um artigo marcado como rascunho SHALL não aparecer no site publicado, em nenhuma lista, no RSS, no sitemap nem no destaque de `/links/`, mas SHALL aparecer no servidor de desenvolvimento local e no build de rascunhos, que nunca é publicado.

#### Scenario: Rascunho no build de produção
- **WHEN** o site é gerado para publicação com um artigo marcado como rascunho
- **THEN** não existe nenhuma página nem link para esse artigo

#### Scenario: Rascunho no build de rascunhos
- **WHEN** o build de rascunhos é gerado com um artigo marcado como rascunho
- **THEN** o artigo tem página, aparece nas listas com a faixa "RASCUNHO" na página dele, e nada desse build vai para o deploy
