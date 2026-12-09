# Spec Delta: site/videos

## Purpose

Define como o site mostra os vídeos do canal do autor no YouTube: a página de vídeos e o destaque do vídeo mais recente, alimentados no build pelo feed público do canal, sem incorporar o player nem carregar nada do YouTube na visita.

## ADDED Requirements

### Requirement: Vídeos vêm do feed do canal
No build, o site SHALL ler o feed público do canal `@erlimar` no YouTube e SHALL usar só esse canal. Nenhuma chave de API nem login SHALL ser necessário.

#### Scenario: Vídeo novo no canal
- **WHEN** o autor publica um vídeo no canal e o site é reconstruído
- **THEN** o vídeo aparece em `/videos/` sem nenhuma edição no repositório

### Requirement: Build não depende do YouTube
Se o feed estiver indisponível ou inválido, o build SHALL continuar, usando os últimos dados de vídeos obtidos com sucesso. Se não houver dados anteriores, o build SHALL gerar o site sem vídeos.

#### Scenario: YouTube fora do ar no build
- **WHEN** o feed não responde durante o build
- **THEN** o site é gerado com os últimos vídeos conhecidos, e o build registra um aviso, sem falhar

### Requirement: Página de vídeos
A página `/videos/` SHALL listar os vídeos do mais recente para o mais antigo, cada um com miniatura, título e data, e cada item SHALL levar ao vídeo no YouTube. A página SHALL ter um link para o canal.

#### Scenario: Clique num vídeo
- **WHEN** alguém clica num vídeo da lista
- **THEN** abre a página do vídeo no YouTube

### Requirement: Nada do YouTube carregado na visita
As miniaturas SHALL ser baixadas e otimizadas no build e servidas pelo próprio site. O site SHALL não incorporar o player do YouTube.

#### Scenario: Visita à página de vídeos
- **WHEN** alguém abre `/videos/`
- **THEN** nenhuma requisição é feita a domínios do YouTube ou do Google até a pessoa clicar num vídeo

### Requirement: Sem vídeos, sem seção
Enquanto não houver vídeos conhecidos, a página `/videos/` SHALL mostrar só o link para o canal, e o item "Vídeos" da navegação e os destaques de vídeo SHALL não aparecer.

#### Scenario: Canal sem vídeos públicos
- **WHEN** o feed não tem nenhum vídeo
- **THEN** a navegação não mostra "Vídeos" e a página inicial não mostra bloco de vídeo
