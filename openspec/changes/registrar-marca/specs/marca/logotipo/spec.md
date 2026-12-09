## ADDED Requirements

### Requirement: Busca de anterioridade
Antes do pedido de registro da marca, SHALL ser feita uma busca por marcas parecidas (pássaros geométricos e letreiros semelhantes) na base do INPI e em bancos de logos, com o resultado registrado.

#### Scenario: Registro da busca
- **WHEN** a marca é levada a registro
- **THEN** existe um registro em `brand/` com as fontes consultadas, a data, os termos e as conclusões da busca, sem nenhum conflito relevante deixado sem análise
