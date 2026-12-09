"""Etapa: matriz de validação e simulações de produção (tarefas 10.1 a 10.3).

mockups/
  matriz-claro.png, matriz-escuro.png   versões x tamanhos (16 a 512px e grande)
  matriz-cinza.png                      a matriz clara em escala de cinza
  matriz-circulo.png                    avatares com recorte circular, de 1024 a 16px
  bordado-bone.png                      simulação de bordado na frente de um boné
  estampa-camiseta-clara.png, estampa-camiseta-escura.png
  verificacoes.json                     medidas de produção conferidas
"""
import json
import subprocess
import tempfile
from pathlib import Path

import versoes
from cena import cena
from contornos import expandir, caixa, caminho
from protecao import BORDADO, ESTAMPA, caracteristicas
from cores import tokens

TAMANHOS = [16, 32, 48, 64, 180, 512]
GRANDE = 1024
SEM_DATA = ["-define", "png:exclude-chunk=date,time"]


def magick(*args):
    subprocess.run(["magick", *map(str, args)], check=True)


def svg_cena(camadas, altura=None, largura=None, extra=""):
    x0, y0, x1, y1 = caixa(camadas)
    w, h = x1 - x0, y1 - y0
    tam = f'height="{altura}" width="{altura * w / h:.2f}"' if altura else f'width="{largura}" height="{largura * h / w:.2f}"'
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.3f} {y0:.3f} {w:.3f} {h:.3f}" {tam}>{extra}'
            + "".join(f'<path fill="{c}" d="{caminho(p)}"/>' for c, p in camadas) + "</svg>")


def rsvg(svg, saida):
    subprocess.run(["rsvg-convert", "-o", str(saida)], input=svg.encode(), check=True)


def medidas(versao, dim_mm, eixo):
    """Traço, vão e ponto em mm quando a versão é produzida com `dim_mm` na dimensão `eixo`."""
    x0, y0, x1, y1 = caixa(expandir(cena(versao, "principal")))
    mm_u = dim_mm / ((x1 - x0) if eixo == "largura" else (y1 - y0))
    c = caracteristicas(versao)
    return {k: (round(v * mm_u, 2) if v else None) for k, v in c.items()}, (x1 - x0) * mm_u, (y1 - y0) * mm_u


def conferir(med, regras, nome):
    erros = []
    for k, rotulo in (("traco", "traço"), ("vao", "vão"), ("ponto", "ponto isolado")):
        if med[k] is not None and med[k] < regras[k]:
            erros.append(f"{nome}: {rotulo} de {med[k]:.2f} mm < {regras[k]:g} mm")
    return erros


def _dim(f):
    w, h = subprocess.run(["magick", "identify", "-format", "%w %h", str(f)], capture_output=True, text=True, check=True).stdout.split()
    return int(w), int(h)


def matriz(base, d, tema, cor, fonte, T):
    """Grade versões x tamanhos. Símbolos: o tamanho é a altura. Completa e letreiro:
    a altura é metade do tamanho (a largura fica entre 2 e 5 vezes a altura)."""
    bg, fg = T[tema]["fundo"], T[tema]["texto-secundario"]
    cols = TAMANHOS + [GRANDE]
    cel = {}
    for v in versoes.VERSOES:
        cam = expandir(cena(v, cor))
        for px in cols:
            f = d / f"m-{tema}-{v}-{px}.png"
            rsvg(svg_cena(cam, altura=px if v in ("simbolo", "reduzido") else max(8, px // 2)), f)
            cel[v, px] = (f, *_dim(f))
    # margem proporcional: com folga fixa, as células grandes pareciam encostar umas nas outras
    colw = {px: (lambda w: w + max(48, round(w * 0.15)))(max(cel[v, px][1] for v in versoes.VERSOES)) for px in cols}
    rowh = {v: (lambda h: h + max(48, round(h * 0.3)))(max(cel[v, px][2] for px in cols)) for v in versoes.VERSOES}
    linhas = []
    cab = [d / f"cab-{tema}-0.png"]
    magick("-size", "170x56", f"xc:{bg}", cab[0])
    for px in cols:
        f = d / f"cab-{tema}-{px}.png"
        magick("-size", f"{colw[px]}x56", f"xc:{bg}", "-fill", fg, "-font", fonte, "-pointsize", "20", "-gravity", "center",
               "-annotate", "+0+0", f"{px}px", f)
        cab.append(f)
    linhas.append(d / f"lin-{tema}-cab.png")
    magick(*cab, "+append", linhas[-1])
    for v in versoes.VERSOES:
        partes = [d / f"rot-{tema}-{v}.png"]
        magick("-size", f"170x{rowh[v]}", f"xc:{bg}", "-fill", fg, "-font", fonte, "-pointsize", "22", "-gravity", "west",
               "-annotate", "+16+0", v, partes[0])
        for px in cols:
            f = d / f"c-{tema}-{v}-{px}.png"
            magick(cel[v, px][0], "-background", bg, "-gravity", "center", "-extent", f"{colw[px]}x{rowh[v]}", f)
            partes.append(f)
        linhas.append(d / f"lin-{tema}-{v}.png")
        magick(*partes, "+append", linhas[-1])
    saida = base / f"matriz-{tema}.png"
    magick("-background", bg, *linhas, "-append", "-bordercolor", bg, "-border", "24", *SEM_DATA, saida)
    return saida


def bone(base, d, T, fonte):
    """Frente de boné a 10 px/mm, com o símbolo bordado a 55 mm de largura."""
    pxmm = 10
    versao, largura_mm = "simbolo", 55
    med, w_mm, h_mm = medidas(versao, largura_mm, "largura")
    cam = expandir(cena(versao, "fundo-escuro"))
    x0, y0, x1, y1 = caixa(cam)
    s = w_mm * pxmm / (x1 - x0)
    W, H = 160 * pxmm, 95 * pxmm
    tecido = "#1f3a4d"
    pontos = ('<pattern id="pt" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(40)">'
              '<rect width="6" height="6" fill="#fff" fill-opacity=".0"/><rect width="3" height="6" fill="#000" fill-opacity=".14"/></pattern>'
              '<filter id="relevo"><feDropShadow dx="1.5" dy="2" stdDeviation="1.6" flood-opacity=".45"/></filter>'
              '<pattern id="trama" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="none"/>'
              '<path d="M0 8L8 0" stroke="#000" stroke-opacity=".12" stroke-width="2"/></pattern>')
    cx, cy = W / 2, 50 * pxmm
    tx, ty = cx - (x0 + (x1 - x0) / 2) * s, cy - (y0 + (y1 - y0) / 2) * s
    logo = "".join(f'<path fill="{c}" d="{caminho(p)}"/><path fill="url(#pt)" d="{caminho(p)}"/>' for c, p in cam)
    regua = "".join(f'<line x1="{cx - w_mm * pxmm / 2 + i * pxmm}" y1="{H - 60}" x2="{cx - w_mm * pxmm / 2 + i * pxmm}" '
                    f'y2="{H - 60 + (16 if i % 10 == 0 else 8)}" stroke="#555" stroke-width="2"/>' for i in range(int(w_mm) + 1))
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W}" height="{H}"><defs>{pontos}</defs>'
           f'<rect width="{W}" height="{H}" fill="#e9e6e0"/>'
           f'<path d="M{W * .06} {H * .80} C{W * .08} {H * .12} {W * .92} {H * .12} {W * .94} {H * .80} Z" fill="{tecido}"/>'
           f'<path d="M{W * .06} {H * .80} C{W * .08} {H * .12} {W * .92} {H * .12} {W * .94} {H * .80} Z" fill="url(#trama)"/>'
           f'<path d="M{W * .02} {H * .80} Q{W * .5} {H * .98} {W * .98} {H * .80} Q{W * .5} {H * .87} {W * .02} {H * .80} Z" fill="#16293a"/>'
           f'<g filter="url(#relevo)" transform="translate({tx:.2f} {ty:.2f}) scale({s:.5f})">{logo}</g>'
           f'{regua}</svg>')
    f = d / "bone.png"; rsvg(svg, f)
    txt = (f"Bordado: símbolo com {w_mm:.0f} x {h_mm:.0f} mm | traço {med['traco']:.2f} mm (mín. {BORDADO['traco']:g}) | "
           f"vão {med['vao']:.2f} mm (mín. {BORDADO['vao']:g}) | olho {med['ponto']:.2f} mm (mín. {BORDADO['ponto']:g})").replace(".", ",")
    magick(f, "-gravity", "south", "-fill", "#333", "-font", fonte, "-pointsize", "22", "-annotate", "+0+14", txt, *SEM_DATA,
           base / "bordado-bone.png")
    return {"versao": versao, "largura_mm": largura_mm, "altura_mm": round(h_mm, 1), **med}, conferir(med, BORDADO, "bordado")


def camiseta(base, d, tema, cor_tecido, variacao, fonte):
    pxmm = 2.5
    versao, largura_mm = "completa", 250
    med, w_mm, h_mm = medidas(versao, largura_mm, "largura")
    cam = expandir(cena(versao, variacao))
    cores_solidas = sorted({c.lower() for c, _ in cam})
    x0, y0, x1, y1 = caixa(cam)
    s = w_mm * pxmm / (x1 - x0)
    W, H = 640 * pxmm, 720 * pxmm
    cx, cy = W / 2, 250 * pxmm
    tx, ty = cx - (x0 + (x1 - x0) / 2) * s, cy - (y0 + (y1 - y0) / 2) * s
    corpo = (f'M{W * .30} {H * .05} Q{W * .5} {H * .13} {W * .70} {H * .05} L{W * .95} {H * .17} L{W * .86} {H * .33} '
             f'L{W * .78} {H * .29} L{W * .78} {H * .97} L{W * .22} {H * .97} L{W * .22} {H * .29} L{W * .14} {H * .33} '
             f'L{W * .05} {H * .17} Z')
    logo = "".join(f'<path fill="{c}" d="{caminho(p)}"/>' for c, p in cam)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" width="{W:.0f}" height="{H:.0f}"><rect width="100%" height="100%" fill="#d8d4cc"/>'
           f'<path d="{corpo}" fill="{cor_tecido}"/><path d="{corpo}" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="3"/>'
           f'<g opacity=".97" transform="translate({tx:.2f} {ty:.2f}) scale({s:.5f})">{logo}</g></svg>')
    f = d / f"camiseta-{tema}.png"; rsvg(svg, f)
    txt = (f"Estampa: completa com {w_mm:.0f} mm | traço {med['traco']:.2f} mm (mín. {ESTAMPA['traco']:g}) | "
           f"{len(cores_solidas)} cores sólidas").replace(".", ",")
    magick(f, "-gravity", "south", "-fill", "#333", "-font", fonte, "-pointsize", "26", "-annotate", "+0+18", txt, *SEM_DATA,
           base / f"estampa-camiseta-{tema}.png")
    erros = conferir(med, ESTAMPA, f"estampa {tema}")
    if len(cores_solidas) > 2:
        erros.append(f"estampa {tema}: {len(cores_solidas)} cores (máximo 2)")
    return {"versao": versao, "variacao": variacao, "largura_mm": largura_mm, "cores": cores_solidas, **med}, erros


def run(ctx):
    brand = ctx["brand"]
    base = brand / "mockups"
    for f in base.glob("*"):
        f.unlink()
    T = tokens()["cores"]
    fonte = brand / "fonts" / "GeistMono[wght].ttf"
    erros, ver = [], {}
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        claro = matriz(base, d, "claro", "principal", fonte, T)
        matriz(base, d, "escuro", "fundo-escuro", fonte, T)
        magick(claro, "-colorspace", "Gray", *SEM_DATA, base / "matriz-cinza.png")
        circ = []
        for px in (1024, 512, 180, 64, 48, 32, 16):
            nome = "avatar-pequeno.png" if px <= 64 else "avatar.png"
            f = d / f"c{px}.png"
            magick(brand / "dist" / "social" / nome, "-resize", f"{px}x{px}", "-alpha", "set", "(", "-size", f"{px}x{px}", "xc:none",
                   "-fill", "white", "-draw", f"circle {px / 2},{px / 2} {px / 2},0", ")", "-compose", "DstIn", "-composite", f)
            circ.append(f)
        magick("-background", "#d8d4cc", *circ, "-gravity", "center", "+append", "-bordercolor", "#d8d4cc",
               "-border", "24", *SEM_DATA, base / "matriz-circulo.png")
        ver["bordado"], e = bone(base, d, T, fonte); erros += e
        ver["estampa-clara"], e = camiseta(base, d, "clara", "#f4f2ee", "principal", fonte); erros += e
        ver["estampa-escura"], e = camiseta(base, d, "escura", "#2a2927", "fundo-escuro", fonte); erros += e
    (base / "verificacoes.json").write_text(json.dumps(ver, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    if erros:
        raise ValueError("produção:\n  " + "\n  ".join(erros))
    b = ver["bordado"]
    print(f"  bordado {b['versao']} {b['largura_mm']} mm: traço {b['traco']}, vão {b['vao']}, olho {b['ponto']} mm; "
          f"estampas com {len(ver['estampa-clara']['cores'])} e {len(ver['estampa-escura']['cores'])} cores")
