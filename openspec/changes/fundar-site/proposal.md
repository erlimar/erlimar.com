# Proposta: fundar o site pessoal erlimar.com

## Por quê

O repositório ainda serve o site experimental antigo: uma página quase vazia em Parcel 1 e Stylus, com logos que a nova marca substituiu. A identidade visual está pronta e documentada em `brand/`, e as decisões de posicionamento, voz e estrutura já foram tomadas com o autor. Falta o site que dá corpo a tudo isso: um site pessoal e blog técnico que mostre a trajetória e a obra de Erlimar Silva Campos ("Do código à produção"), sem virar currículo, gerado estaticamente, publicado no GitHub Pages com o domínio `erlimar.com` e mantido num repositório público.

## O que muda

- **Descarte do site antigo.** Saem `src/`, a configuração do Parcel e do Stylus, o `README.md` e o `LICENSE` antigos. Ficam só a configuração de IA e OpenSpec (`openspec/`, `.agents/`, `.claude/`, `AGENTS.md`, `CLAUDE.md`) e a marca (`brand/`).
- **Site novo em Astro, estático, consumindo a marca.** As cores e as fontes vêm de `brand/tokens/tokens.json`, os ícones e o manifesto de `brand/dist/icons/`, as imagens de prévia do modelo `brand/dist/social/og-modelo.html` e o guia de `brand/guia/`. O tema segue o sistema, com alternância lembrada.
- **Mapa de páginas.**
  - `/`: nome, rótulo, apresentação curta, últimos artigos e último vídeo;
  - `/artigos/` e `/artigos/<slug>/`;
  - `/temas/<pilar>/`, com os cinco pilares: Código, Arquitetura, Infra e Operação, Times e Liderança, Jornada Hibex;
  - `/sobre/`: a trajetória contada como história (a seção de palestras saiu na escrita, por decisão do autor);
  - `/hibex/`: o que o autor faz na Hibex e a jornada de fundá-la;
  - `/projetos/` e `/projetos/<slug>/`: projetos importantes, cada um com um depoimento;
  - `/videos/`: o canal `@erlimar`, alimentado pelo feed público do YouTube;
  - `/agora/`: o momento atual;
  - `/links/`: página de "link na bio", sem o menu do site;
  - `/marca/`: o guia da marca;
  - `/licencas/`: as licenças explicadas em linguagem simples;
  - `/404`, `/rss.xml`, `/sitemap.xml`, `robots.txt` e o manifesto;
  - `/en/` fica reservado, sem nada publicado.
- **Contato só por canais públicos.** LinkedIn, GitHub e YouTube. Sem e-mail, sem formulário e sem WhatsApp.
- **Os quatro detalhes do "esc"** definidos em `brand/guia/esc.md`: a nota da tecla Esc, a página 404, as iniciais no rodapé e a assinatura no console.
- **Licenças em camadas.** Código do site em MIT (`LICENSE`); artigos, páginas e suas imagens em CC BY-NC-ND 4.0 (`LICENSE-CONTENT`); `brand/` inteiro com todos os direitos reservados (`brand/guia/licenca.md`); fontes em OFL 1.1. O README tem uma tabela de o que vale para qual pasta, e cada artigo mostra a licença no rodapé.
- **Documentação de projeto aberto.**
  - `README.md` mostra a que o projeto veio, a stack, como rodar, a estrutura, como publicar, o fluxo com IA e OpenSpec e as licenças;
  - `CONTRIBUTING.md` traz os pré-requisitos e o fluxo de trabalho;
  - `docs/dominio.md` dá o passo a passo do DNS e do GitHub Pages.
- **Publicação.** Deploy pelo GitHub Actions no GitHub Pages, com reconstrução agendada para atualizar o feed de vídeos. O domínio `erlimar.com` é apontado do zero, só depois de os textos de estreia serem aprovados. Até lá, o site fica no endereço de prévia do GitHub Pages.
- **Textos de estreia.** São escritos com o autor e aprovados por ele: a home, `/sobre`, `/hibex`, `/agora`, o depoimento da Hibex em `/projetos` e os textos fixos (rodapé, 404 e `/links`).
- **Primeiro artigo:** "Refiz meu site e marca usando IA". Conta a decisão, a jornada, o estudo e quanto tempo tudo levou, e fecha com a reflexão do autor sobre IA em 2026: a IA não substitui o profissional, ela o potencializa. O bom profissional entrega mais e melhor; o ruim entrega "mais pior". O artigo é escrito por último, com números medidos por um método declarado no próprio texto.
- **Diário de bordo.** Durante a mudança, um registro na pasta da mudança anota as sessões, as decisões do autor que mudaram o rumo e os erros da IA pegos na revisão. Ele é a fonte dos números e exemplos do artigo e é arquivado junto com a mudança.

### Fora do escopo

- O conteúdo em inglês. A estrutura de `/en/` fica pronta, mas nada é publicado.
- Artigos além do primeiro e projetos além da Hibex. Os moldes ficam prontos, e o conteúdo entra depois, um arquivo por vez.
- Busca interna, comentários, newsletter e analytics.
- O registro da marca no INPI (mudança `registrar-marca`).
- Mudanças no desenho da marca. A fundação só consome `brand/`.

## Capacidades

### Novas capacidades

- `site/fundacao`: stack, build estático, consumo dos tokens, das fontes e dos ícones da marca, tema claro e escuro, layout base, navegação, acessibilidade, desempenho e o descarte do site antigo.
- `site/paginas`: o mapa de páginas e o comportamento de cada página institucional (home, sobre, hibex, agora, links, marca, 404), incluindo o contato só por canais públicos.
- `site/artigos`: a coleção de artigos, as listas, os temas (pilares), o RSS, as imagens de prévia geradas por artigo e a licença no rodapé.
- `site/projetos`: a coleção de projetos, a lista em cards, a página de depoimento, as imagens de card e banner e a regra da Hibex apontar para `/hibex/`.
- `site/videos`: a página de vídeos e o destaque do último vídeo, alimentados pelo feed do canal no build.
- `site/detalhes-esc`: a implementação dos quatro detalhes definidos no guia da marca.
- `site/seo-e-compartilhamento`: metadados, imagens de prévia, sitemap, robots, dados estruturados e URLs canônicas.
- `site/publicacao`: o deploy no GitHub Pages, a reconstrução agendada, o domínio `erlimar.com` e a documentação do DNS.
- `site/licencas-e-documentacao`: as licenças em camadas, o README, o CONTRIBUTING e como cada licença aparece no site.
- `site/conteudo-de-estreia`: os textos de estreia, o primeiro artigo, o diário de bordo e a aprovação do autor antes da publicação.

### Capacidades modificadas

Nenhuma. As specs de `marca/*` não mudam: a fundação cumpre o que elas já pedem do site (por exemplo, `marca/guia-da-marca` exige o guia em `/marca` e os detalhes do "esc", e `marca/tokens-visuais` exige que o site leia os tokens).

## Impacto

- **Repositório:** remove o site antigo e cria o projeto Astro na raiz, com `.github/workflows/`, `docs/`, `LICENSE`, `LICENSE-CONTENT`, `README.md` e `CONTRIBUTING.md`. O `package.json` da raiz é reescrito, mas mantém os scripts `brand` e `brand:setup`.
- **Dependências:** Astro e as integrações oficiais de sitemap e RSS. Playwright (já usado pela marca) gera as imagens de prévia a partir do modelo da marca. O gerenciador passa a ser só o npm: o yarn sai.
- **GitHub:** o GitHub Pages é ativado com origem no GitHub Actions. O domínio é verificado na conta e o HTTPS é forçado.
- **DNS de `erlimar.com`:** os apontamentos atuais, que são de uma hospedagem antiga, são descartados e refeitos para o GitHub Pages, no fim da mudança.
- **Marca:** só leitura. Se a fundação encontrar algo a corrigir em `brand/`, isso vira tarefa explícita e passa pelo `npm run brand`.
- **Memória do projeto:** as decisões de descoberta passam a valer como specs de `site/*`.
