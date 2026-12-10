# Spec Delta

## MODIFIED Requirements

### Requirement: Primeiro artigo
O site SHALL estrear com o artigo "Refiz meu site e marca usando IA". O que esse artigo precisa contar e cumprir SHALL estar na spec `conteudo/artigos/refiz-meu-site-e-marca-usando-ia`.

#### Scenario: Tese do artigo
- **WHEN** alguém quer saber o que o primeiro artigo precisa cumprir
- **THEN** encontra o contrato completo na spec do artigo, e esta spec registra só que ele fez parte da estreia

## REMOVED Requirements

### Requirement: Números com método declarado
**Reason**: É uma exigência do artigo, e não da estreia. Com o processo editorial, cada artigo tem a sua própria spec.
**Migration**: O requisito foi para `conteudo/artigos/refiz-meu-site-e-marca-usando-ia`, com o mesmo texto e o mesmo cenário.

### Requirement: Exemplos dos dois lados
**Reason**: É uma exigência do artigo, e não da estreia. Com o processo editorial, cada artigo tem a sua própria spec.
**Migration**: O requisito foi para `conteudo/artigos/refiz-meu-site-e-marca-usando-ia`, que também aceita erros pegos por outras proteções, como o artigo publicado relata.
