"""Versão completa: o joão-de-barro de pé no letreiro, com as pernas formando o A
(design D3). Tudo em unidades da grade do letreiro (altura das maiúsculas = 100)."""
import math
from dataclasses import dataclass
from letreiro import Params, layout, traco, caminhos_por_traco
from passaro import svg_grupo as passaro_g
from geometria import dist_polylines

ESCALA = 0.85          # escala do pássaro em relação à grade do letreiro
# y médio dos pontos onde as pernas saem da barriga. None = calculado: a posição mais baixa
# (a partir de -8) em que o pássaro mantém o vão mínimo até o M e o R.
ALTURA_APOIO = None
VAO_MINIMO = 12.0      # um traço do letreiro (estudo 4)
CORPO = "letreiro"     # espessura do corpo do pássaro: "letreiro" (traço do ERLI) ou "destaque" (traço do MAR)


def traco_corpo(p: Params, corpo=CORPO) -> float:
    return p.t_destaque if corpo == "destaque" else p.t


def _ext(p0, p1, d):
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    n = math.hypot(dx, dy)
    return (p1[0] + dx / n * d, p1[1] + dy / n * d)


@dataclass
class Geometria:
    letras: list            # [(letra, x, largura, polylines)] de todo o nome (o A é omitido no desenho)
    indice_A: int
    pernas: list            # duas polylines (apoio -> pé, prolongadas além da base)
    corpo: list             # contorno + linhas internas do pássaro, já transformados
    ox: float
    oy: float
    escala: float
    caixa: tuple            # (x0, y0, x1, y1) aproximada do desenho
    folga_M: float          # vão entre as bordas dos traços do pássaro e do M
    folga_R: float          # idem para o R


def geometria(p: Params, sil, escala=ESCALA, altura_apoio=ALTURA_APOIO, corpo=CORPO) -> Geometria:
    if altura_apoio is None:
        ap = -8.0
        while True:
            g = geometria(p, sil, escala, ap, corpo)
            if min(g.folga_M, g.folga_R) >= VAO_MINIMO or ap < -60:
                return g
            ap -= 0.5
    letras, W = layout(p)
    ia = [i for i, l in enumerate(letras) if l[0] == "A"][0]
    _, xa, wa, _ = letras[ia]
    t = traco(p, ia); h = t / 2
    tc = traco_corpo(p, corpo)
    (ax1, ay1), (ax2, ay2) = sil["apoios"]
    ox = xa + wa / 2 - (ax1 + ax2) / 2 * escala
    oy = altura_apoio - (ay1 + ay2) / 2 * escala
    T = lambda q: (ox + q[0] * escala, oy + q[1] * escala)
    a1, a2 = T((ax1, ay1)), T((ax2, ay2))
    pe_e, pe_d = (xa + h * 1.2, 100.0), (xa + wa - h * 1.2, 100.0)
    pernas = [[a1, _ext(a1, pe_e, t * 3)], [a2, _ext(a2, pe_d, t * 3)]]
    corpo = [[T(q) for q in sil["contorno"]]] + [[T(q) for q in pl] for pl in sil.get("internas", [])]
    corpo_pl = corpo
    viz = lambda j: (letras[j][3], traco(p, j))
    (plM, tM), (plR, tR) = viz(ia - 1), viz(ia + 1)
    folga_M = dist_polylines(corpo_pl, plM) - (tc + tM) / 2
    folga_R = dist_polylines(corpo_pl, plR) - (tc + tR) / 2
    xs = [x for pl in corpo for x, _ in pl]; ys = [y for pl in corpo for _, y in pl]
    caixa = (min(0.0, min(xs) - tc), min(ys) - tc, max(W, max(xs) + tc), 100.0)
    return Geometria(letras, ia, pernas, corpo, ox, oy, escala, caixa, folga_M, folga_R)


def svg_grupo(p: Params, sil, cor_texto, cor_passaro, cor_pernas, cor_olho,
              escala=ESCALA, altura_apoio=ALTURA_APOIO, uid="c", corpo=CORPO):
    """Retorna (<g> da versão completa, caixa (x0, y0, x1, y1))."""
    g = geometria(p, sil, escala, altura_apoio, corpo)
    W = g.caixa[2]
    path = lambda pls: " ".join("M" + " L".join(f"{x:.3f} {y:.3f}" for x, y in pl) for pl in pls)
    est = lambda t: f'fill="none" stroke-width="{t}" stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="12"'
    letras = "".join(f'<path d="{d}" stroke="{cor_texto}" {est(t)}/>'
                     for t, d in caminhos_por_traco(p, g.letras, excluir=(g.indice_A,)).items())
    svg = (f'<defs><clipPath id="{uid}-faixa"><rect x="-500" y="0" width="{W + 1000:.1f}" height="100"/></clipPath>'
           f'<clipPath id="{uid}-base"><rect x="-500" y="-1000" width="{W + 1000:.1f}" height="1100"/></clipPath></defs>'
           f'<g clip-path="url(#{uid}-faixa)">{letras}</g>'
           f'<g clip-path="url(#{uid}-base)"><path d="{path(g.pernas)}" stroke="{cor_pernas}" {est(traco(p, g.indice_A))}/></g>'
           + passaro_g(sil, traco_corpo(p, corpo), cor_passaro, cor_olho, g.ox, g.oy, g.escala, pernas=False))
    return svg, g.caixa
