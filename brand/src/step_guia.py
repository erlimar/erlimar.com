"""Etapa: partes geradas do guia da marca (tarefas 12.2 a 12.4).

guia/
  aplicacao.md     seção técnica: versões, cores, proteção, mínimos, tipografia,
                   cores de tela e impressão, bordado e estampa, uso e não uso
  downloads.md     links para os mestres, PDFs CMYK e PNGs, por versão
  img/             imagens de uso correto e incorreto (e a área de proteção)

Os textos escritos à mão (conceito.md, licenca.md, esc.md, joao-de-barro.md)
não são tocados. Os números vêm dos mesmos arquivos que as fichas técnicas
(tokens.json e dist/logo/limites.json), e a etapa confere que conferem."""
import base64
import json
import re
import subprocess
import tempfile
from pathlib import Path

import versoes
from cores import rgb
from protecao import BORDADO, ESTAMPA, MARGEM
from step_impressao import NOMES

SEM_DATA = ["-define", "png:exclude-chunk=date,time"]
GERADOS = ["aplicacao.md", "downloads.md"]
W, H_LOGO, H_FAIXA = 1200, 540, 150

USO = {   # variação -> (cores, onde usar)
    "principal": ("pássaro em petróleo e letreiro na cor do texto", "fundos claros: o fundo e a superfície do tema claro, branco e papel claro"),
    "fundo-escuro": ("pássaro em petróleo claro e letreiro em papel", "fundos escuros: o fundo e a superfície do tema escuro"),
    "preta": ("tudo em preto", "impressão em uma cor sobre fundo claro, carimbo, gravação, documentos em preto e branco"),
    "branca": ("tudo em branco", "uma cor sobre fundo escuro ou foto escura, tecido escuro, tinta branca"),
    "petroleo": ("tudo em petróleo", "uma cor sobre fundo claro, tecido claro, brindes"),
}
FUNDO = {"principal": "claro", "fundo-escuro": "escuro", "preta": "claro (uma cor)", "branca": "escuro (uma cor)", "petroleo": "claro (uma cor)"}
QUANDO = {
    "completa": "A marca inteira. Primeira escolha: cabeçalho do site, imagem de prévia, capas, camisetas.",
    "letreiro": "Só o nome, com o A comum. Faixas estreitas, rodapés, etiquetas e assinaturas, onde o pássaro não cabe.",
    "simbolo": "Só o pássaro. Avatar, estampa pequena, bordado, onde o nome já está por perto.",
    "reduzido": "Silhueta simplificada do pássaro. Favicon, ícones pequenos e bordado pequeno.",
}


def br(x):
    """Número no formato brasileiro: 1.2 -> 1,2."""
    return f"{x:g}".replace(".", ",")


def magick(*args):
    subprocess.run(["magick", *map(str, args)], check=True)


def _mestre(brand, versao, cor):
    txt = (brand / "dist" / "logo" / f"erlimar-{versao}-{cor}.svg").read_text(encoding="utf-8")
    txt = re.sub(r"<title>.*?</title>", "", txt)
    vb = [float(v) for v in re.search(r'viewBox="([^"]+)"', txt).group(1).split()]
    return txt, vb


def _encaixar(txt, vb, cx, cy, larg, alt, extra=""):
    """O mestre como <svg> aninhado, centrado em (cx, cy), cabendo em larg x alt. Devolve (svg, escala, x, y)."""
    s = min(larg / vb[2], alt / vb[3])
    w, h = vb[2] * s, vb[3] * s
    x, y = cx - w / 2, cy - h / 2
    return txt.replace("<svg ", f'<svg x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" {extra} ', 1), s, x, y


def _marca(certo, T):
    """Ícone de certo (visto em petróleo) ou errado (X na cor do texto), desenhado com retas como a marca."""
    if certo:
        return f'<path d="M40 {H_LOGO + 62} L56 {H_LOGO + 78} L86 {H_LOGO + 44}" fill="none" stroke="{T["claro"]["destaque"]}" stroke-width="9"/>'
    return (f'<path d="M42 {H_LOGO + 42} L82 {H_LOGO + 82} M82 {H_LOGO + 42} L42 {H_LOGO + 82}" fill="none" '
            f'stroke="{T["claro"]["texto"]}" stroke-width="9"/>')


def _cartao(d, nome, fundo, corpo, certo, rotulo, frase, T, fonte, defs="", saida_dir=None):
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H_LOGO + H_FAIXA}">'
           f'<defs>{defs}</defs><rect width="{W}" height="{H_LOGO}" fill="{fundo}"/>{corpo}'
           f'<rect y="{H_LOGO}" width="{W}" height="{H_FAIXA}" fill="{T["claro"]["superficie"]}"/>'
           f'<rect y="{H_LOGO}" width="{W}" height="2" fill="{T["claro"]["borda"]}"/>{_marca(certo, T)}</svg>')
    f_svg, f_png = d / f"{nome}.svg", d / f"{nome}.png"
    f_svg.write_text(svg, encoding="utf-8")
    subprocess.run(["rsvg-convert", str(f_svg), "-o", str(f_png)], check=True)
    cor_rot = T["claro"]["destaque"] if certo else T["claro"]["texto"]
    magick(f_png, "-font", fonte, "-fill", cor_rot, "-pointsize", "34", "-annotate", f"+112+{H_LOGO + 74}", rotulo,
           "-fill", T["claro"]["texto-secundario"], "-pointsize", "27", "-annotate", f"+112+{H_LOGO + 118}", frase,
           *SEM_DATA, saida_dir / f"{nome}.png")


# (nome, certo?, rótulo, frase curta na imagem, frase do guia)
EXEMPLOS = [
    ("certo-claro", True, "Correto", "Versão principal sobre fundo claro.",
     "A versão principal sobre o fundo claro da paleta, com a área de proteção livre."),
    ("certo-escuro", True, "Correto", "Variação para fundo escuro sobre fundo escuro.",
     "Sobre fundo escuro, use a variação para fundo escuro, com o letreiro claro."),
    ("certo-uma-cor", True, "Correto", "Uma cor preta, para impressão em uma cor.",
     "Em impressão de uma cor, use a variação preta, branca ou petróleo, sem misturar."),
    ("protecao", True, "Área de proteção", "Nada invade a margem de 1x em volta da marca.",
     "A área de proteção é 1x em volta do desenho, com x igual à metade da altura das letras. O pássaro conta."),
    ("nao-distorcer", False, "Incorreto", "Não distorça: amplie e reduza sempre na proporção.",
     "Não distorça a marca. Amplie e reduza sempre mantendo a proporção original."),
    ("nao-cores", False, "Incorreto", "Não troque as cores: use só as cinco variações.",
     "Não troque as cores. Use só as cinco variações: principal, fundo escuro, preta, branca e petróleo."),
    ("nao-separar", False, "Incorreto", "Não separe nem reposicione o pássaro.",
     "Não separe o pássaro do nome nem mude ele de lugar. Na versão completa, as pernas dele são o A."),
    ("nao-contraste", False, "Incorreto", "Não aplique sobre fundo sem contraste.",
     "Não aplique a marca sobre um fundo sem contraste. Em fundo escuro, use a variação para fundo escuro ou a branca."),
    ("nao-efeitos", False, "Incorreto", "Não adicione sombra, contorno nem degradê.",
     "Não adicione efeitos: sombra, contorno, degradê, brilho, relevo ou 3D. A marca é sempre plana e sólida."),
    ("nao-fonte", False, "Incorreto", "Não recrie o letreiro com uma fonte.",
     "Não recrie o letreiro com uma fonte, nem com a Geist do site. Use sempre os arquivos da marca."),
]


def imagens(brand, T, fonte):
    saida = brand / "guia" / "img"
    saida.mkdir(exist_ok=True)
    for f in saida.glob("*"):
        f.unlink()
    claro, escuro = T["claro"], T["escuro"]
    cx, cy = W / 2, H_LOGO / 2
    comp, vbc = _mestre(brand, "completa", "principal")
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        corpo = {}
        corpo["certo-claro"] = (claro["fundo"], _encaixar(comp, vbc, cx, cy, 640, 300)[0], "")
        t, vb = _mestre(brand, "completa", "fundo-escuro")
        corpo["certo-escuro"] = (escuro["fundo"], _encaixar(t, vb, cx, cy, 640, 300)[0], "")
        t, vb = _mestre(brand, "completa", "preta")
        corpo["certo-uma-cor"] = ("#ffffff", _encaixar(t, vb, cx, cy, 640, 300)[0], "")
        # área de proteção: x = metade da altura das letras (50 unidades do desenho)
        g, s, x, y = _encaixar(comp, vbc, cx, cy, 560, 250)
        m = MARGEM["completa"] * 50 * s
        w, h = vbc[2] * s, vbc[3] * s
        caixa = (f'<rect x="{x - m:.2f}" y="{y - m:.2f}" width="{w + 2 * m:.2f}" height="{h + 2 * m:.2f}" fill="none" '
                 f'stroke="{claro["destaque"]}" stroke-width="2" stroke-dasharray="10 8"/>'
                 f'<rect x="{x:.2f}" y="{y:.2f}" width="{w:.2f}" height="{h:.2f}" fill="none" stroke="{claro["borda"]}" stroke-width="2"/>'
                 f'<rect x="{x - m:.2f}" y="{y + h - 100 * s:.2f}" width="{m:.2f}" height="{m:.2f}" fill="{claro["destaque"]}" opacity=".18"/>')
        corpo["protecao"] = (claro["fundo"], caixa + g, "")
        corpo["nao-distorcer"] = (claro["fundo"], comp.replace(
            "<svg ", f'<svg x="{cx - 430}" y="{cy - 80}" width="860" height="160" preserveAspectRatio="none" ', 1), "")
        trocada = comp.replace(f'fill="{claro["destaque"]}"', 'fill="#d9480f"').replace(f'fill="{claro["texto"]}"', 'fill="#1f4fa3"')
        corpo["nao-cores"] = (claro["fundo"], _encaixar(trocada, vbc, cx, cy, 640, 300)[0], "")
        let, vbl = _mestre(brand, "letreiro", "principal")
        sim, vbs = _mestre(brand, "simbolo", "principal")
        corpo["nao-separar"] = (claro["fundo"], _encaixar(sim, vbs, 300, cy, 220, 190)[0] + _encaixar(let, vbl, 720, cy, 560, 140)[0], "")
        corpo["nao-contraste"] = (escuro["fundo"], _encaixar(comp, vbc, cx, cy, 640, 300)[0], "")
        # contorno por filtro (dilatação da forma inteira): um stroke nos contornos expandidos mostraria as emendas das peças
        efeitos = comp.replace(f'fill="{claro["destaque"]}"', 'fill="url(#deg)"')
        defs = ('<linearGradient id="deg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4fc7b6"/>'
                '<stop offset="1" stop-color="#0b3f3a"/></linearGradient>'
                '<filter id="sombra" x="-20%" y="-20%" width="140%" height="160%">'
                f'<feMorphology in="SourceAlpha" operator="dilate" radius="5" result="gordo"/>'
                f'<feFlood flood-color="{escuro["destaque"]}"/><feComposite in2="gordo" operator="in" result="contorno"/>'
                '<feGaussianBlur in="gordo" stdDeviation="7"/><feOffset dx="10" dy="12" result="borrado"/>'
                '<feFlood flood-color="#000" flood-opacity=".45"/><feComposite in2="borrado" operator="in" result="sombra"/>'
                '<feMerge><feMergeNode in="sombra"/><feMergeNode in="contorno"/><feMergeNode in="SourceGraphic"/></feMerge></filter>')
        corpo["nao-efeitos"] = (claro["fundo"], f'<g filter="url(#sombra)">{_encaixar(efeitos, vbc, cx, cy, 640, 300)[0]}</g>', defs)
        # letreiro "recriado" com a Geist: texto rasterizado só nesta imagem de exemplo
        txt_png = d / "fonte.png"
        magick("-background", "none", "-fill", claro["texto"], "-font", brand / "fonts" / "Geist[wght].ttf", "-pointsize", "150",
               "label:ERLIMAR", "-trim", txt_png)
        b64 = base64.b64encode(txt_png.read_bytes()).decode()
        tw, th = (int(v) for v in subprocess.run(["magick", "identify", "-format", "%w %h", str(txt_png)],
                                                capture_output=True, text=True, check=True).stdout.split())
        k = min(600 / tw, 120 / th)
        img = (f'<image x="{730 - tw * k / 2:.1f}" y="{cy - th * k / 2 + 10:.1f}" width="{tw * k:.1f}" height="{th * k:.1f}" '
               f'href="data:image/png;base64,{b64}"/>')
        corpo["nao-fonte"] = (claro["fundo"], _encaixar(sim, vbs, 300, cy - 10, 220, 190)[0] + img, "")
        for nome, certo, rotulo, frase, _ in EXEMPLOS:
            fundo, c, defs = corpo[nome]
            _cartao(d, nome, fundo, c, certo, rotulo, frase, T, fonte, defs, saida)
    return saida


def _md_tabela(cab, linhas):
    return ["| " + " | ".join(cab) + " |", "|" + "---|" * len(cab), *["| " + " | ".join(map(str, l)) + " |" for l in linhas]]


def aplicacao(brand, tokens, lim, ver):
    T, imp = tokens["cores"], tokens["impressao"]
    L = ["# Aplicação da marca", "",
         "<!-- Gerado por `npm run brand` (brand/src/step_guia.py). Não edite à mão: os valores vêm de "
         "brand/tokens/tokens.json e brand/dist/logo/limites.json. -->", ""]
    L += ["## Versões", "", "A marca tem quatro versões. Use a completa sempre que couber.", ""]
    L += _md_tabela(["Versão", "Quando usar"], [[NOMES[v], QUANDO[v]] for v in versoes.VERSOES])
    L += ["", "## Variações de cor", "", "Cada versão existe em cinco variações. Nenhuma outra combinação de cores é permitida.", ""]
    L += _md_tabela(["Variação", "Cores", "Onde usar"], [[f"`{c}`", *USO[c]] for c in versoes.CORES])
    L += ["", "Sobre fundo escuro, use sempre a variação para fundo escuro ou a branca, **nunca a principal**, cujo letreiro escuro some no fundo.", ""]
    L += ["## Área de proteção", "",
          "Em volta da marca há uma margem livre, onde nenhum texto, imagem ou borda pode entrar. "
          "A margem é medida a partir da área ocupada pelo desenho inteiro, incluindo as pontas e, na versão completa, o pássaro acima das letras.", ""]
    L += _md_tabela(["Versão", "Margem", "Unidade x"],
                    [[NOMES[v], f"{lim[v]['protecao']['margem_x']:g}x", lim[v]["protecao"]["unidade"]] for v in versoes.VERSOES])
    L += ["", "![Área de proteção da versão completa: margem de 1x, com x igual à metade da altura das letras](img/protecao.png)", ""]
    L += ["## Tamanhos mínimos", "",
          "Abaixo do mínimo de uma versão, use a versão indicada no lugar dela. Não encolha a versão além do limite. "
          "Os mínimos em milímetros são calculados a partir do traço, do vão e do ponto mais finos de cada versão.", ""]
    L += _md_tabela(["Versão", "Medida", "Tela", "Estampa", "Bordado", "Abaixo do mínimo, use"],
                    [[NOMES[v], lim[v]["medida"], f"{lim[v]['min_px']} px", f"{lim[v]['min_mm_estampa']} mm", f"{lim[v]['min_mm_bordado']} mm",
                      NOMES[lim[v]["abaixo_use"]] if lim[v]["abaixo_use"] else "é o menor tamanho da marca"] for v in versoes.VERSOES])
    L += ["", "## Tipografia", "",
          "O site e os materiais usam três famílias, todas com licença SIL OFL 1.1 e com os arquivos em `brand/fonts/`. "
          "**O letreiro não usa nenhuma delas**: é um desenho próprio.", ""]
    papeis = {"titulos": "Títulos e interface", "texto": "Texto corrido dos artigos", "codigo": "Código"}
    L += _md_tabela(["Papel", "Família", "Alternativa"], [[papeis[k], v["familia"], f"`{v['fallback']}`"] for k, v in tokens["tipografia"].items()])
    L += ["", "## Cores para tela", "", f"Paleta \"{tokens['paleta']}\". Todo texto tem contraste de pelo menos {br(tokens['contraste-minimo'])}:1 (WCAG AA) contra o fundo e a superfície do tema.", ""]
    nomes = list(T["claro"])
    L += _md_tabela(["Token", "Tema claro", "Tema escuro"], [[n, f"`{T['claro'][n]}`", f"`{T['escuro'][n]}`"] for n in nomes])
    L += ["", "## Cores para impressão", "",
          f"CMYK calculado pelo perfil **{imp['perfil']}**. As referências Pantone são candidatos para comparar com um guia físico. "
          "A escolha final depende de prova física.", ""]
    linhas = []
    for n, c in imp["cores"].items():
        r, g, b = rgb(c["hex"])
        cmyk = " ".join(f"{l}{v}" for l, v in zip("CMYK", c["cmyk"]))
        linhas.append([n, f"`{c['hex']}`", f"R{r} G{g} B{b}", cmyk, ", ".join(c["pantone"]["candidatos"]), c["pantone"]["status"], c["uso"]])
    L += _md_tabela(["Cor", "Hex", "RGB", "CMYK", "Pantone (candidatos)", "Status do Pantone", "Uso"], linhas)
    L += ["", "- Em impressão de uma cor, o preto da marca é **preto puro K100**. Traço fino em preto composto depende de registro perfeito.",
          "- O branco é uma cor especial (tinta branca em serigrafia ou transfer), e não a ausência de tinta.",
          "- Os PDFs em `dist/print/` já trazem esses valores, e cada versão tem uma ficha técnica (`dist/print/ficha-<versão>.md`).", ""]
    bd = ver["bordado"]
    L += ["## Bordado", "",
          f"- Traço de pelo menos **{br(BORDADO['traco'])} mm**, vão entre traços de pelo menos **{br(BORDADO['vao'])} mm** "
          f"e nenhum ponto isolado menor que **{br(BORDADO['ponto'])} mm**, no tamanho de aplicação.",
          f"- **Boné** (frente com cerca de {bd['largura_mm']} mm de largura): use o **{NOMES[bd['versao']].lower()}**. Nesse tamanho, ele tem traço de "
          f"{br(bd['traco'])} mm, vão de {br(bd['vao'])} mm e olho de {br(bd['ponto'])} mm.",
          *[f"- {NOMES[v]}: a partir de **{lim[v]['min_mm_bordado']} mm** de {lim[v]['medida']}." for v in versoes.VERSOES],
          "- Use no máximo duas cores de linha: petróleo e a cor do texto (ou do papel, em tecido escuro), ou uma cor só.",
          "- O digitalizador de bordado adapta o vetor ao ponto. As formas, as proporções e as cores não mudam.", ""]
    L += ["## Estampa", "",
          f"- Traço de pelo menos **{br(ESTAMPA['traco'])} mm** no tamanho de aplicação.",
          "- No máximo **duas cores sólidas**, sem degradê, sem meio-tom e sem sombra.",
          "- **Tecido claro:** variação principal, preta ou petróleo.",
          "- **Tecido escuro:** variação para fundo escuro ou branca. Em uma cor, branco ou petróleo claro (`#4fc7b6`).",
          *[f"- {NOMES[v]}: a partir de **{lim[v]['min_mm_estampa']} mm** de {lim[v]['medida']}." for v in versoes.VERSOES], ""]
    L += ["## Uso correto", ""]
    for nome, certo, _, _, frase in EXEMPLOS:
        if certo and nome != "protecao":
            L += [f"![Correto: {frase}](img/{nome}.png)", "", frase, ""]
    L += ["## Uso incorreto", "", "Cada imagem abaixo mostra uma aplicação **errada**. Não faça assim.", ""]
    for nome, certo, _, _, frase in EXEMPLOS:
        if not certo:
            L += [f"![Incorreto: {frase}](img/{nome}.png)", "", f"**Incorreto.** {frase}", ""]
    return "\n".join(L)


def downloads(brand, lim):
    dist = brand / "dist"
    L = ["# Downloads", "",
         "<!-- Gerado por `npm run brand` (brand/src/step_guia.py). Não edite à mão. -->", "",
         "Use os arquivos como estão, sem alterar. O uso é regido pela [licença da marca](licenca.md).", "",
         "- **SVG:** para telas e para a web.",
         "- **PDF:** vetor para gráficas, em RGB.",
         "- **PDF CMYK:** vetor com as cores de impressão, para gráficas, estamparias e bordado.",
         "- **PNG:** imagem com fundo transparente, em vários tamanhos.", ""]
    for v in versoes.VERSOES:
        L += [f"## {NOMES[v]}", "", QUANDO[v], ""]
        linhas = []
        for c in versoes.CORES:
            pngs = sorted(dist.glob(f"logo/png/erlimar-{v}-{c}-*.png"), key=lambda p: int(p.stem.rsplit("-", 1)[1]))
            linhas.append([f"`{c}`", FUNDO[c],
                           f"[SVG](../dist/logo/erlimar-{v}-{c}.svg)", f"[PDF](../dist/logo/erlimar-{v}-{c}.pdf)",
                           f"[PDF CMYK](../dist/print/erlimar-{v}-{c}-cmyk.pdf)",
                           " · ".join(f"[{p.stem.rsplit('-', 1)[1]} px](../dist/logo/png/{p.name})" for p in pngs)])
        L += _md_tabela(["Variação", "Fundo", "SVG", "PDF", "PDF CMYK", "PNG"], linhas)
        L += ["", f"[Ficha técnica: cores, tamanhos mínimos e produção](../dist/print/ficha-{v}.md)", ""]
    L += ["## Ícones do site", ""]
    L += [f"- [{f.name}](../dist/icons/{f.name})" for f in sorted((dist / "icons").iterdir())]
    L += ["", "## Imagens para redes", ""]
    L += [f"- [{f.name}](../dist/social/{f.name})" for f in sorted((dist / "social").glob("*.png"))
          if not f.name.startswith("og-exemplo")]
    L += ["", "## Tokens", "", "- [tokens.json](../tokens/tokens.json): cores e tipografia, legíveis por máquina.", ""]
    return "\n".join(L)


def conferir(brand, apl, dwn, lim, tokens):
    erros = []
    guia = brand / "guia"
    # 12.2: os números da seção técnica conferem com as fichas da 7.3 e com os tokens
    for v in versoes.VERSOES:
        ficha = (brand / "dist" / "print" / f"ficha-{v}.md").read_text(encoding="utf-8")
        for rx, chave, uni in [(r"pelo menos \*\*(\d+) px", "min_px", "px"),
                               (r"Estampa: \w+ de pelo menos \*\*(\d+) mm", "min_mm_estampa", "mm"),
                               (r"Bordado: \w+ de pelo menos \*\*(\d+) mm", "min_mm_bordado", "mm")]:
            n = int(re.search(rx, ficha).group(1))
            if n != lim[v][chave]:
                erros.append(f"ficha-{v}: {chave} {n} != limites {lim[v][chave]}")
            if f"{n} {uni}" not in apl:
                erros.append(f"aplicacao.md: falta {NOMES[v]} {chave} = {n} {uni}")
    for n, c in tokens["impressao"]["cores"].items():
        cmyk = " ".join(f"{l}{x}" for l, x in zip("CMYK", c["cmyk"]))
        if c["hex"] not in apl or cmyk not in apl:
            erros.append(f"aplicacao.md: cor de impressão {n} ({c['hex']} {cmyk}) ausente")
    for tema, cores in tokens["cores"].items():
        for n, h in cores.items():
            if f"`{h}`" not in apl:
                erros.append(f"aplicacao.md: token {tema}.{n} {h} ausente")
    # 12.3: cada exemplo tem imagem
    for nome, *_ in EXEMPLOS:
        if not (guia / "img" / f"{nome}.png").is_file():
            erros.append(f"imagem ausente: img/{nome}.png")
    # 12.4: todo link aponta para um arquivo existente, e todo mestre tem link
    for md, txt in (("aplicacao.md", apl), ("downloads.md", dwn)):
        for alvo in re.findall(r"\]\(([^)#]+)\)", txt):
            if not (guia / alvo).resolve().is_file():
                erros.append(f"{md}: link quebrado {alvo}")
    for f in (brand / "dist" / "logo").glob("erlimar-*.*"):
        if f"../dist/logo/{f.name}" not in dwn:
            erros.append(f"downloads.md: mestre sem link {f.name}")
    return erros


def run(ctx):
    brand = ctx["brand"]
    tokens = json.loads((brand / "tokens" / "tokens.json").read_text(encoding="utf-8"))
    lim = json.loads((brand / "dist" / "logo" / "limites.json").read_text(encoding="utf-8"))
    ver = json.loads((brand / "mockups" / "verificacoes.json").read_text(encoding="utf-8"))
    fonte = brand / "fonts" / "Geist[wght].ttf"
    for n in GERADOS:
        (brand / "guia" / n).unlink(missing_ok=True)
    imagens(brand, tokens["cores"], fonte)
    apl, dwn = aplicacao(brand, tokens, lim, ver), downloads(brand, lim)
    (brand / "guia" / "aplicacao.md").write_text(apl, encoding="utf-8")
    (brand / "guia" / "downloads.md").write_text(dwn, encoding="utf-8")
    erros = conferir(brand, apl, dwn, lim, tokens)
    if erros:
        raise ValueError("guia:\n  " + "\n  ".join(erros))
    links = len(re.findall(r"\]\(\.\./", dwn))
    print(f"  aplicacao.md e downloads.md conferidos com fichas e tokens; {len(EXEMPLOS)} imagens de uso; {links} links de download válidos")
