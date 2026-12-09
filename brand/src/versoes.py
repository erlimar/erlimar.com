"""Versões da marca e variações de cor (design D4, spec marca/logotipo).

Versões: completa (pássaro com as pernas formando o A), letreiro, simbolo (pássaro
isolado) e reduzido (silhueta simplificada para tamanhos pequenos e bordado pequeno).
Cada função devolve um <g> em unidades próprias; svg() monta o arquivo com o
viewBox justo na caixa real do desenho."""
import math
from letreiro import Params, svg_grupo as letreiro_g
from passaro import simbolo as passaro_aprovado, svg_grupo as passaro_g
from composicao import svg_grupo as completa_g, ESCALA
from render import caixa_real
from cores import tokens

P = Params()
_C = tokens()["cores"]

# papéis de cor por variação: texto (letreiro), passaro (corpo e pernas), olho
CORES = {
    "principal":    {"texto": _C["claro"]["texto"],  "passaro": _C["claro"]["destaque"],  "olho": _C["claro"]["texto"],  "fundo": _C["claro"]["fundo"]},
    "fundo-escuro": {"texto": _C["escuro"]["texto"], "passaro": _C["escuro"]["destaque"], "olho": _C["escuro"]["texto"], "fundo": _C["escuro"]["fundo"]},
    "preta":        {"texto": "#1d1c1a", "passaro": "#1d1c1a", "olho": "#1d1c1a", "fundo": "#ffffff"},
    "branca":       {"texto": "#ffffff", "passaro": "#ffffff", "olho": "#ffffff", "fundo": "#1d1c1a"},
    "petroleo":     {"texto": "#0b6e66", "passaro": "#0b6e66", "olho": "#0b6e66", "fundo": "#ffffff"},
}
VERSOES = ["completa", "letreiro", "simbolo", "reduzido"]

# Símbolo isolado: pernas "curtas" (pássaro parado) ou "longas" (as pernas do A).
PERNAS_SIMBOLO = "curtas"


def _pernas_longas(sil):
    """Pernas em Λ com a proporção do A da versão completa, em unidades do pássaro."""
    (ax1, ay1), (ax2, ay2) = sil["apoios"]
    alt = (100 + 16) / ESCALA            # da barriga até a base, como na versão completa
    meia = (P.largura["A"] / 2 - P.t_destaque * 0.6) / ESCALA
    cx = (ax1 + ax2) / 2; base = (ay1 + ay2) / 2 + alt
    return [[(ax1, ay1), (cx - meia, base)], [(ax2, ay2), (cx + meia, base)]]


def g_simbolo(c, pernas=None):
    sil = passaro_aprovado()
    pernas = pernas or PERNAS_SIMBOLO
    corpo = passaro_g(sil, P.t, c["passaro"], c["olho"], pernas=False)
    pls = sil["pernas"] if pernas == "curtas" else _pernas_longas(sil)
    tl = P.t_destaque if pernas == "longas" else P.t
    base = max(y for pl in pls for _, y in pl)
    d = " ".join(f"M{a[0]:.3f} {a[1]:.3f} L{b[0]:.3f} {b[1]:.3f}" for a, b in pls)
    clip = f'<clipPath id="sb-{pernas}"><rect x="-500" y="-500" width="1000" height="{base + 500:.3f}"/></clipPath>'
    # prolonga as pernas além da base e corta reto na linha de apoio
    ext = []
    for (a, b) in pls:
        dx, dy = b[0] - a[0], b[1] - a[1]; n = math.hypot(dx, dy)
        ext.append(f"M{a[0]:.3f} {a[1]:.3f} L{b[0] + dx / n * 30:.3f} {b[1] + dy / n * 30:.3f}")
    return (f'<defs>{clip}</defs><g clip-path="url(#sb-{pernas})"><path d="{" ".join(ext)}" fill="none" '
            f'stroke="{c["passaro"]}" stroke-width="{tl}" stroke-linecap="butt"/></g>' + corpo)


# Pernas do reduzido: pés mais afastados para o vão não fechar em 16px.
PERNAS_REDUZIDO = [[(86.0, 118.0), (76.0, 150.0)], [(104.0, 112.0), (114.0, 150.0)]]
OLHO_REDUZIDO = 14.0


def g_reduzido(c, t=None, uid="rd", olho=OLHO_REDUZIDO):
    """Silhueta cheia (corpo preenchido, olho vazado de verdade, por máscara), sem asa
    nem corte do bico, com pernas curtas mais grossas. Para 16-48px e bordado pequeno."""
    sil = passaro_aprovado()
    t = t or P.t * 1.6
    d = "M" + " L".join(f"{x:.3f} {y:.3f}" for x, y in sil["contorno"][:-1]) + " Z"
    ex, ey = sil["olho"]; r = olho
    losango = f"M{ex:.3f} {ey - r:.3f} L{ex - r:.3f} {ey:.3f} L{ex:.3f} {ey + r:.3f} L{ex + r:.3f} {ey:.3f} Z"
    pernas = " ".join(f"M{a[0]:.3f} {a[1]:.3f} L{b[0]:.3f} {b[1]:.3f}" for a, b in PERNAS_REDUZIDO)
    return (f'<defs><mask id="{uid}-olho" maskUnits="userSpaceOnUse" x="-100" y="-100" width="400" height="400">'
            f'<rect x="-100" y="-100" width="400" height="400" fill="#fff"/><path d="{losango}" fill="#000"/></mask></defs>'
            f'<g mask="url(#{uid}-olho)"><path d="{d}" fill="{c["passaro"]}" stroke="{c["passaro"]}" '
            f'stroke-width="{P.t}" stroke-linejoin="miter" stroke-miterlimit="12"/></g>'
            f'<path d="{pernas}" fill="none" stroke="{c["passaro"]}" stroke-width="{t}" stroke-linecap="butt"/>')


def grupo(versao, cor, uid="v", **kw):
    c = CORES[cor]
    if versao == "completa":
        return completa_g(P, passaro_aprovado(), c["texto"], c["passaro"], c["passaro"], c["olho"], uid=uid)[0]
    if versao == "letreiro":
        return letreiro_g(P, c["texto"], f"{uid}-faixa")[0]
    if versao == "simbolo":
        return g_simbolo(c, **kw)
    if versao == "reduzido":
        return g_reduzido(c, uid=uid, **kw)
    raise ValueError(versao)


def svg(versao, cor, largura=None, altura=None, uid=None, margem=0.0, fundo=False, **kw):
    """Arquivo SVG com viewBox justo na caixa real do desenho (+ margem em unidades)."""
    uid = uid or f"{versao}-{cor}"
    g = grupo(versao, cor, uid, **kw)
    x0, y0, x1, y1 = caixa_real(g, (-300, -400, 1200, 700), escala_px=4)
    x0, y0, x1, y1 = x0 - margem, y0 - margem, x1 + margem, y1 + margem
    w, h = x1 - x0, y1 - y0
    tam = (f' width="{largura}" height="{largura * h / w:.2f}"' if largura else
           f' height="{altura}" width="{altura * w / h:.2f}"' if altura else "")
    bg = f'<rect x="{x0:.2f}" y="{y0:.2f}" width="{w:.2f}" height="{h:.2f}" fill="{CORES[cor]["fundo"]}"/>' if fundo else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.2f} {y0:.2f} {w:.2f} {h:.2f}"{tam}>{bg}{g}</svg>')
