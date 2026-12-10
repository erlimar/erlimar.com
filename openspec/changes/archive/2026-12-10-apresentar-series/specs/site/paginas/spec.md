# Spec Delta: site/paginas

## MODIFIED Requirements

### Requirement: Mapa de páginas
O site SHALL publicar as rotas `/`, `/artigos/`, `/temas/<pilar>/`, `/series/<série>/`, `/sobre/`, `/hibex/`, `/projetos/`, `/videos/`, `/agora/`, `/links/`, `/marca/` e `/licencas/`, além da página de não encontrado. As URLs SHALL ser em pt-BR, sem data e terminadas em barra.

#### Scenario: Rota sem barra final
- **WHEN** alguém acessa `/sobre` sem a barra final
- **THEN** chega à página `/sobre/`

#### Scenario: Rota inexistente
- **WHEN** alguém acessa um endereço que não existe no site
- **THEN** recebe a página de não encontrado com status 404

#### Scenario: Página de série
- **WHEN** uma série tem ao menos uma parte publicada
- **THEN** a página `/series/<série>/` existe e é aceita pela verificação do mapa de páginas
