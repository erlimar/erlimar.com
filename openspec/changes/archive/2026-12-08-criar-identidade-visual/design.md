# Design: identidade visual "Erlimar"

## Contexto

O motivo e o escopo estão em `proposal.md`. Os requisitos verificáveis estão nas specs desta change. Este documento registra a pesquisa que levou à direção escolhida e explica como a marca será desenhada, produzida e validada.

O ponto de partida é este:

- **Já decidido em exploração:** a tipografia do site, a paleta P3.4 "Papel quente" e o comportamento do tema. Veja a spec `marca/tokens-visuais`.
- **Prévias temporárias:** foram feitas prévias em HTML para tipografia, paleta e símbolo. Elas não fazem parte da entrega.
- **Ferramentas:** a máquina de trabalho já tem `python3-fonttools`, `librsvg2-bin`, ImageMagick 7, Node LTS e Playwright com Chromium. Elas permitem desenhar por código, renderizar e inspecionar cada estudo antes de mostrá-lo.
- **Repositório:** é público, mas o `LICENSE` atual diz "todos os direitos reservados".

## Objetivos e não objetivos

**Objetivos:**
- Chegar a um desenho de marca original, preciso e reproduzível, com geometria definida e não "a olho".
- Ter um único conjunto de arquivos-mestre do qual sai qualquer arquivo exportado, em qualquer tamanho e formato, por um comando.
- Validar a marca nos meios reais de uso (tela pequena, tela grande, impressão e bordado) antes de considerá-la pronta.
- Fazer o desenho em etapas, com aprovação do autor entre uma etapa e outra.

**Não objetivos:**
- Criar uma fonte completa a partir do letreiro. Só as letras de "ERLIMAR" serão desenhadas.
- Criar mascote ilustrado, animações do símbolo ou variações temáticas, como versões sazonais.
- Produzir arquivos para fornecedores específicos de bordado ou estamparia. Entregamos vetor, cores e regras, e cada fornecedor adapta.

## Decisões

### D1. Direção estética: construção + interação

**A pesquisa.** O autor separou referências de logos de terceiros, umas que gostou e outras que não gostou. As imagens não entram no repositório. As conclusões são estas:

| Gostou | O que tem |
|---|---|
| Iniciais desenhadas com retas que se encaixam numa figura geométrica (ex.: "CAIO") | Construção: o nome escrito usa a mesma geometria do símbolo |
| Letras espelhadas e entrelaçadas em traço fino e uniforme | Letras que viram figura |
| Letras fundidas e cortadas por uma linha com seta | Movimento e direção |
| Um animal deitado sobre o nome (ex.: "MUNDO MIAU") | O símbolo toca o nome fisicamente, com humor e personalidade |
| Um sinal orgânico sobre um nome firme | Personalidade sem ornamento |

| Não gostou | O que tem |
|---|---|
| Monogramas de serifa com alto contraste, com cara de luxo ou de casamento | Ar solene e formal, iniciais só sobrepostas |
| Iniciais serifadas em caixa, com ar de escritório de advocacia | Genérico e estático |
| Letra cursiva | Caligráfico |

**A síntese.** A marca deve ser **construída** como no CAIO e **interagir** com o nome como no MIAU. O autor escolheu essa combinação explicitamente. Em resumo: uma marca que parece projetada por um engenheiro com senso estético, e não desenhada por um calígrafo.

**Alternativas descartadas durante a exploração:**

- **"e." em itálico serifado, e as variantes com "e" e aspas, marcador de página ou horizonte.** Foram rejeitadas pelo autor: lembram marcas antigas de navegador (o "e" do Internet Explorer), são letras enfeitadas e não têm relação construída com o nome.
- **Treliça ou ponte sobre o nome.** Tem uma boa leitura de "do código à produção", mas parece marca de construtora.
- **Telhado sobre o nome (o site como casa).** É literal demais e lembra imobiliária.
- **E, S e C fundidos numa figura.** O resultado ficou confuso e lê como "Z".
- **O I sustentando um losango.** Lembra placa ou pipa, e a figura não tem significado próprio.
- **A tecla "Esc" como símbolo.** É fria e técnica demais. A ideia sobrevive só como detalhe escondido (veja D9).

### D2. O letreiro ERLIMAR é construído só com retas

Todas as letras do nome podem ser desenhadas só com segmentos de reta, e isso define o sistema:

- **Unidade:** a altura das maiúsculas é 100 unidades. O traço é uniforme, com espessura definida nessa mesma unidade, e é a mesma espessura usada no símbolo.
- **E, L e I:** só hastes e barras. A barra do meio do E é mais curta que as outras.
- **R:** a barriga é angular, um triângulo apoiado na haste, e a perna sai do encontro da barriga com a haste.
- **M:** duas hastes ligadas por um V central que não chega à linha de base.
- **A:** um Λ, sem a barra do meio.
- **Pontas:** as terminações são retas e os encontros têm canto vivo. Nos vértices agudos (M e A), a ponta é aparada para não ultrapassar visivelmente a altura das maiúsculas.
- **Espaçamento:** é ajustado à mão, por pares de letras, porque um espaçamento mecânico deixa buracos em L-I, I-M e M-A.
- **Centro do nome:** o I é a 4ª de 7 letras, o centro exato do nome. Esse eixo de composição fica disponível para o símbolo.

**Aprovado no estudo 1 (variação B, "médio"):** traço de 12 unidades (12% da altura das maiúsculas). É o traço mais fino que ainda atende o mínimo de bordado: num boné com o letreiro a 55 mm de largura, o traço fica em cerca de 1,28 mm. Os parâmetros finais estão em `brand/src/letreiro.py`:
- larguras E 50, R 56, L 46, M 74, A 66;
- barra do meio do E com 80% da largura, na altura 49;
- barriga do R até 54, com ombro em 56% da largura;
- vale do M em 66;
- espaço padrão de 30, com ajustes por par: RL −2, LI −8, MA −6 e AR −8.

**"MAR" em negrito (aprovado no estudo 4b, variação A).** A pedido do autor, o trecho "MAR" tem traço 18 e espaçamento 22, e o M e o R ficam um pouco mais largos (78 e 58) para as aberturas não fecharem. O trecho "ERLI" mantém o traço 12 e o espaçamento aprovados. O "traço uniforme" vale por trecho, e o destaque reforça a leitura ERLI-MAR sem precisar de uma segunda cor. O letreiro sozinho também usa o MAR em negrito.

**Alternativa considerada:** usar a Geist, que é a fonte dos títulos, como letreiro. Foi descartada porque não tem a linguagem construída e não é exclusiva da marca. O letreiro conversa com a Geist do site pela sobriedade, sem ser a mesma fonte.

### D3. O símbolo é um joão-de-barro geométrico pousado no nome

- **Significado.** O joão-de-barro (*Furnarius rufus*) é o "arquiteto da natureza": constrói a própria casa com técnica e paciência. Isso conversa com a trajetória do autor (código, arquitetura, infraestrutura, liderança e a fundação de uma empresa), é brasileiro e humano, e não depende do cargo atual.
- **Linguagem.** O pássaro é desenhado só com retas e facetas, com o mesmo traço do letreiro, como se pertencesse ao mesmo sistema de construção. Não é ilustração realista nem clip-art.
- **Pose.** O pássaro fica de perfil, olhando para a direita, no sentido da leitura: "seguindo em frente". A postura é ereta e o bico é reto e fino, como no joão-de-barro de verdade.
- **Interação: as pernas são o A.** Na versão completa, o pássaro fica de pé entre o M e o R, e as duas pernas descem da barriga até a linha de base formando o Λ do A. O A deixa de ser uma letra separada. O pássaro "completa" o nome, e o fim do nome vira "MAR". Essa ideia é do autor e foi decidida na aprovação da silhueta (estudo 2). Ela substitui a ideia anterior, de o pássaro pousar no topo de uma letra.
  - **Como o A continua sendo lido:** as pernas mantêm a abertura e a inclinação do A do letreiro. O vão entre os pontos onde elas saem da barriga faz o papel do vértice aparado. O corpo fica acima da linha de topo, sem encostar no M nem no R.
  - **Cor das pernas:** petróleo, como o corpo (o A vira parte do pássaro), ou a cor do texto (o A continua sendo letra e o pássaro fica "sobre" ela). Isso se decide no estudo de interação.
  - **Letreiro sozinho:** a versão só com o letreiro usa o A normal, sem o pássaro.
- **Cor.** Na versão principal, o pássaro é petróleo e o letreiro usa a cor de texto. Nas versões de uma cor, os dois usam a mesma cor.
- **Originalidade.** O desenho parte da anatomia observada em fotos e descrições da espécie, e não de ilustrações ou ícones existentes. Nada é decalcado. Isso protege um futuro registro no INPI.

**O pássaro ultrapassa a linha de topo do letreiro.** A composição precisa de uma área de proteção que inclua a altura do pássaro (veja `marca/logotipo`).

**Silhueta aprovada no estudo 2: "Bico forte".** O contorno tem 7 vértices, o bico é um triângulo longo e reto separado da cabeça por uma reta, e o traço é o mesmo do letreiro (12/100). As coordenadas estão em `brand/src/passaro.py`.

**Detalhes aprovados no estudo 3: variação "Com asa".**
- uma reta interna paralela às costas sugere a asa;
- o olho é um losango, coerente com um sistema feito só de retas;
- a cauda mantém a ponta aguda;
- na versão completa, as **pernas são petróleo**, como o corpo, para deixar evidente que o A é o pássaro.

**Ajuste da asa (encontrado na simulação de bordado).** A ponta direita da asa ficava a só 5 unidades da linha do peito, menos da metade de um traço, e esse vão fecharia no bordado. A asa foi encurtada pela ponta direita, mantendo a direção: agora começa em (111; 74,5) em vez de (120; 70). Com isso, o vão chega a um traço. Na outra ponta, a asa encosta no contorno, formando uma junção como nas letras. O gerador mede o vão da asa só contra os lados do contorno em que ela não encosta.

**Bico cheio (encontrado na revisão da matriz, estudo 6).** Desenhado só com traços, o triângulo do bico deixava uma fresta no miolo, de cerca de 1 × 0,5 mm no boné de 55 mm, abaixo do vão mínimo de bordado. Agora o bico é um triângulo preenchido (`bico_cheio` em `brand/src/passaro.py`), no símbolo e na versão completa.

**Composição aprovada (estudos 4 e 4b):**
- **Escala e largura:** o pássaro tem escala 0,85 em relação à grade do letreiro, e o A tem 66 de largura.
- **Traços:** o corpo usa o traço do ERLI (12) e as pernas usam o traço do MAR (18). Com o corpo grosso, o olho e a asa ficaram apertados, por isso essa opção foi descartada.
- **Altura do pássaro:** não é fixa. O gerador calcula a posição mais baixa em que o vão entre o corpo e o M ou o R é de pelo menos 12, um traço do ERLI. Essa medição pegou um problema real: na primeira posição, a cauda ficava a 4–8 unidades do M.

**Símbolo isolado com pernas longas.** Fora do nome, as pernas em Λ, que são longas porque têm a altura das maiúsculas, podem fazer o pássaro lembrar uma ave pernalta. Os estudos de versões (etapa 5) comparam o símbolo isolado com as pernas do A e com pernas encurtadas.

### D4. Sistema de versões por tamanho e meio de produção

```
 completa            letreiro            simbolo             simbolo reduzido
 (passaro+nome)      (so ERLIMAR)        (passaro)           (silhueta simplificada)
 cabecalho, OG,      faixas, etiquetas,  avatar, estampa,    favicon 16-32px,
 capa, camiseta      rodape, assinatura  bordado grande      bordado pequeno
```

- **Abaixo de um tamanho-limite, entra a versão reduzida.** Ela não é a mesma marca encolhida: tem menos facetas, traço proporcionalmente mais grosso e olho fechado ou omitido. É um desenho próprio, derivado do símbolo.
- **O traço é compensado por tamanho.** Em tamanhos pequenos e no bordado, o traço fica mais espesso em relação ao desenho, como uma fonte com tamanho óptico. Os valores-limite são definidos nos estudos e registrados no guia.
- **Bordado.** O bordado não reproduz bem pontos isolados nem vãos estreitos. Por isso o olho do pássaro vira um vazado ou é omitido, e todo vão entre traços respeita um mínimo em milímetros. Os valores mínimos estão na spec.

**Aprovado no estudo 5:**
- **Versões e cores:** as quatro versões em cinco cores (principal, fundo escuro, preta, branca e petróleo).
- **Símbolo isolado:** usa **pernas curtas**. Com as pernas longas do A, ele lembra uma garça.
- **Reduzido:** silhueta cheia, sem asa, com olho vazado por máscara (transparente) e pernas com traço 19,2 e os pés mais afastados.
- **Área de proteção:** 1x em volta da área ocupada pelo desenho, contando as pontas da esquadria. O x é metade da altura das letras no letreiro e na versão completa, e 1/4 da altura do desenho no símbolo e no reduzido.
- **Mínimos em mm:** calculados em `brand/src/protecao.py` pelo menor traço, menor vão e menor ponto de cada versão. Mínimos em tela: completa 120px de largura, letreiro 80px, símbolo 48px de altura, reduzido 16px. Abaixo deles, usa-se o reduzido.

### D5. Cores para impressão

- **Conversão para CMYK.** Os valores CMYK saem da conversão do sRGB pelo perfil **PSO Coated v3 (FOGRA51)**, com intenção colorimétrica relativa e compensação de ponto preto, e o perfil fica registrado no guia e nos tokens. O FOGRA51 sucedeu o ISO Coated v2 (FOGRA39) como referência atual para papel couché. Ele foi adotado na implementação porque o perfil FOGRA39 não estava disponível. O script `brand/src/impressao.py` refaz o cálculo quando uma cor muda.
- **Pantone.** Não há fonte aberta e confiável que associe hexadecimais a cores Pantone. Por isso, cada cor tem uma lista de candidatos para comparação com um guia físico (Color Bridge Coated), com status "a definir na prova física". A prova física está fora do escopo. Decisão do autor na implementação.
- **Tecido.** Para tecido escuro, vale a versão em uma cor (branca ou petróleo claro `#4fc7b6`). Para tecido claro, vale a principal ou a de uma cor petróleo.

### D6. Os arquivos-mestre são gerados por código paramétrico

**A decisão.** A geometria do letreiro e do pássaro fica definida em código, como coordenadas sobre uma grade, parâmetros de traço e espaçamento. Um gerador produz os SVGs-mestre. As exportações (PDF vetorial, PNG em qualquer escala, ICO, versões otimizadas) saem dos mestres com `rsvg-convert`, ImageMagick e um otimizador de SVG.

**Por que código, e não um editor vetorial:**
- a precisão é exata;
- as versões e variações de cor saem do mesmo desenho, sem cópias manuais que se desencontram;
- o histórico fica legível no git, e o próprio fluxo do projeto já é gerar materiais por aqui.

**Alternativa considerada:** desenhar no Inkscape ou no Figma. É mais livre para ajustes finos de curva, mas é difícil manter coerentes dezenas de versões e de regerar os arquivos. Como a marca é feita de retas, o código não limita o desenho. Se um ajuste manual for necessário, ele volta para o gerador como parâmetro.

**Estrutura em `brand/`:**
```
brand/
  README.md        pre-requisitos, como regerar tudo, licenca
  src/             gerador e parametros (geometria, cores, versoes)
  fonts/           Geist, Newsreader, Geist Mono + licencas OFL
  tokens/          tokens visuais em formato legivel por maquina
  dist/
    logo/          SVG e PDF de cada versao x variacao de cor; PNGs
    icons/         favicon.ico, favicon.svg, apple-touch, PWA, manifest
    social/        OG (modelo), avatares, banners
    print/         vetores com cores de impressao e fichas tecnicas
  mockups/         simulacoes de producao (bordado, camisetas, 16px)
  guia/            conteudo da pagina /marca e imagens de uso/nao uso
```

**Comando único.** Um comando documentado no `brand/README.md` regera todo o `dist/` e o `mockups/`. Os arquivos gerados são versionados no repositório, para que o site e os fornecedores não precisem rodar o gerador.

**Contornos expandidos (implementação).** Os mestres têm só formas preenchidas, sem traço, recorte nem máscara. A expansão é feita em Python puro (`brand/src/contornos.py`):
- cada segmento vira um quadrilátero e cada junta vira uma cunha de esquadria com o mesmo limite do SVG (12);
- os recortes são feitos com Sutherland–Hodgman;
- as peças de uma mesma cor ficam num único caminho com regra nonzero;
- os furos (o olho vazado do reduzido) são subtraídos de cada peça da mesma cor por recorte em semiplanos. Antes eram só um polígono com orientação invertida, e onde duas peças se sobrepunham o furo não abria: o olho perdia um canto. A comparação de pixels do build não pegou o defeito, porque a diferença ficou abaixo da tolerância de 0,05%. Ele foi visto na revisão da matriz (estudo 6).

O build confere pixel a pixel que o contorno expandido renderiza igual ao desenho com traços, e que o SVG otimizado renderiza igual ao mestre.

**Limitação:** as peças se sobrepõem e não há união booleana. Isso não muda nada na impressão, na tela nem na gravação. Mas uma plotter de recorte de vinil, ou um digitalizador de bordado que importe o vetor direto, pode precisar da união. A união exige uma biblioteca de geometria (por exemplo `clipper-lib`), cuja instalação ficou pendente de autorização do autor.

**PDFs de impressão.** São escritos diretamente, com os valores CMYK exatos dos tokens:
- a cor tinta vira K100, porque traço fino em preto composto depende de registro perfeito;
- o branco é a cor especial "Branco", para serigrafia ou transfer;
- as datas são fixas (`SOURCE_DATE_EPOCH`), e a geração é reproduzível byte a byte.

### D7. Processo de desenho em estudos, com aprovação

Cada etapa produz uma página de estudo renderizada, que o agente revisa antes de mostrar. O autor aprova a etapa antes de a próxima começar:

1. **Letreiro.** Proporções, espessura do traço, desenho de R, M e A, espaçamento.
2. **Silhueta do pássaro.** Postura e proporções, só o contorno, comparando 2 ou 3 variações.
3. **Facetas e detalhes.** Asa, olho, bico, pés e coerência com o traço do letreiro.
4. **Interação.** As pernas formam o A: a escala do corpo em relação ao nome, a abertura e a inclinação das pernas, onde elas saem da barriga, a cor das pernas e a distância entre o corpo e o M e o R.
5. **Versões e reduções.** Símbolo isolado, símbolo reduzido e variações de cor.
6. **Testes de produção.** A matriz de validação de D8.

### D8. Validação por matriz de renderização e simulações

Para considerar a marca pronta, ela precisa passar por esta matriz, gerada automaticamente:

- **Tamanhos de tela:** 16, 32, 48, 64, 180, 512px e um tamanho grande, nos temas claro e escuro.
- **Recorte circular:** o avatar como o GitHub, o LinkedIn e o YouTube exibem.
- **Bordado:** simulação no tamanho real de um boné (em torno de 5 a 6 cm de largura), verificando a espessura mínima de traço e de vão.
- **Estampa:** simulação em camiseta clara e escura, nas versões permitidas.
- **Escala de cinza e uma cor:** para checar se a marca depende de cor para ser lida.

### D9. "esc" como detalhe escondido

O guia define quatro detalhes, e a fundação do site implementa:
1. **A tecla Esc em qualquer página** mostra uma nota discreta: "e·s·c — Erlimar Silva Campos." Isso só acontece quando não há um diálogo ou menu aberto, que têm prioridade sobre a tecla.
2. **A página 404** diz "Aperte Esc para voltar ao início" e a tecla funciona de fato.
3. **No rodapé**, as iniciais E, S e C do nome completo acendem em petróleo quando o cursor passa por cima.
4. **No console do navegador**, aparece uma assinatura "e·s·c" com uma linha sobre o site.

Os detalhes respeitam acessibilidade: a nota usa `aria-live="polite"` e não aparece sem ação de quem lê, e a animação respeita `prefers-reduced-motion`.

### D10. Licenças

- **A marca:** símbolo, letreiro e os arquivos em `brand/dist/` ficam com "todos os direitos reservados", e isso fica declarado no `brand/README.md` e no guia. O guia descreve o uso permitido para terceiros: mencionar ou linkar o site, sem alterar a marca.
- **As fontes:** ficam em `brand/fonts/` com os textos da OFL 1.1. Converter o letreiro em contorno não envolve as fontes, porque o letreiro é desenho próprio.
- **As referências de terceiros** usadas na pesquisa não entram no repositório.

## Riscos e trade-offs

- **[O pássaro parecer infantil ou clip-art]** → Usar só retas e facetas, com o mesmo traço do letreiro e pose sóbria, e aprovar a silhueta antes dos detalhes (D7).
- **[O pássaro ficar ilegível em 16px]** → Usar uma versão reduzida própria (D4) e testá-la na matriz (D8). Se ainda assim falhar, o favicon usa só a cabeça e o bico.
- **[Detalhes finos se perderem no bordado]** → Definir espessuras e vãos mínimos (veja a spec), olho vazado ou omitido e simulação no tamanho real.
- **[O letreiro de retas finas lembrar muitos logos "minimalistas"]** → Os detalhes próprios do R, do M e do A e a interação com o pássaro tornam o conjunto reconhecível. O letreiro sozinho é uma versão secundária.
- **[Haver marca parecida já registrada]** → Buscar em bancos de logos e na base do INPI por pássaros geométricos parecidos e registrar o resultado. A busca na web foi feita nesta mudança (`brand/anterioridade.md`). A consulta ao INPI ficou para a mudança `registrar-marca`, ao final da construção do site, antes do pedido de registro.
- **[Pantone aproximado]** → Marcar como "a confirmar com prova física" e manter o CMYK como referência primária.
- **[A geometria por código limitar ajustes ópticos finos]** → Expor parâmetros por letra e por faceta. Ajustes ópticos viram parâmetros, e não edições manuais no SVG.

## Plano de migração

Não existe marca atual a preservar. Os arquivos antigos em `src/images/` (logos e ícone) continuam no lugar até a change da fundação do site remover o site antigo. As prévias temporárias (`preview-*.html`) são apagadas ao fim da exploração. As pastas de referências (`logos-que-gostei/` e `logos-que-nao-gostei/`) entram no `.gitignore` ou são removidas, e não vão para o repositório.

## Questões em aberto

- **A referência Pantone exata,** que depende de prova física fora desta change.
