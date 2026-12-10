# Spec Delta: site/seo-e-compartilhamento

## MODIFIED Requirements

### Requirement: Dados estruturados
O site SHALL publicar dados estruturados schema.org em JSON-LD: `Person` na página inicial e em `/sobre/`, com os perfis do LinkedIn, GitHub e YouTube em `sameAs`, e `BlogPosting` em cada artigo, com autor, datas, título e imagem. O `BlogPosting` de um artigo de série SHALL indicar a série a que ele pertence, com o nome e o endereço da página da série.

#### Scenario: Validação dos dados estruturados
- **WHEN** a página de um artigo passa por um validador de dados estruturados
- **THEN** o `BlogPosting` é reconhecido sem erros

#### Scenario: Artigo de série
- **WHEN** a página de uma parte de série passa por um validador de dados estruturados
- **THEN** o `BlogPosting` é reconhecido sem erros e indica a série, com nome e endereço
