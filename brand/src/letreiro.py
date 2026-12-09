"""Geometria paramétrica do letreiro ERLIMAR (design D2).

Sistema de construção:
- Grade com altura de maiúsculas = 100 unidades; y cresce para baixo.
- Traço uniforme por trecho: `t` em "ERLI" e `t_destaque` (negrito) em "MAR"; terminações retas.
- As bordas externas das letras ficam exatamente entre y=0 e y=100: hastes e
  barras são desenhadas pela linha central recuada t/2, e a letra é recortada
  na faixa [0, 100]. Assim os vértices agudos (M, A) e as pontas diagonais
  (perna do R, pés do A) ficam aparados retos na linha de topo e na de base.
- O espaçamento é definido por pares de letras (ajuste óptico manual).
"""
from dataclasses import dataclass, field
import math

CAP = 100.0


@dataclass
class Params:
    t: float = 12.0                    # espessura do traço (aprovado: variação B, estudo 1)
    # larguras das letras (caixa externa, em unidades)
    largura: dict = field(default_factory=lambda: {
        "E": 50, "R": 56, "L": 46, "M": 74, "A": 66})
    barra_meio_E: float = 0.80          # comprimento da barra do meio do E (fração da largura)
    altura_barra_E: float = 49.0        # linha central da barra do meio (um pouco acima do centro óptico)
    R_barriga: float = 54.0             # y da linha central da base da barriga do R
    R_ombro: float = 0.56               # onde a barra de topo do R começa a descer (fração da largura)
    M_vale: float = 66.0                # profundidade do V do M (y do vértice)
    espaco: float = 30.0                # espaço padrão entre caixas de letras
    # ajuste por par (somado ao espaço padrão; negativo aproxima)
    pares: dict = field(default_factory=lambda: {
        "ER": 0.0, "RL": -2.0, "LI": -8.0, "IM": 0.0, "MA": -6.0, "AR": -8.0})
    # Destaque "MAR": a partir da posição `inicio_destaque` do texto, as letras usam
    # traço mais pesado e espaçamento mais justo (pedido do autor no estudo 4).
    inicio_destaque: int = 4            # índice da primeira letra destacada (None desliga)
    t_destaque: float = 18.0
    largura_destaque: dict = field(default_factory=lambda: {"M": 78, "R": 58})
    espaco_destaque: float = 22.0
    pares_destaque: dict = field(default_factory=lambda: {"MA": -6.0, "AR": -8.0})


def _ext(p0, p1, d):
    """Prolonga o segmento p0->p1 além de p1 por d unidades."""
    dx, dy = p1[0] - p0[0], p1[1] - p0[1]
    n = math.hypot(dx, dy)
    return (p1[0] + dx / n * d, p1[1] + dy / n * d)


def glifo(ch: str, t: float, w: float, p: Params):
    """Polylines (linha central) de uma letra com traço t e largura w."""
    h = t / 2
    big = t * 3  # prolongamento para o recorte aparar as pontas
    if ch == "E":
        return [[(w, h), (h, h), (h, CAP - h), (w, CAP - h)],
                [(h, p.altura_barra_E), (w * p.barra_meio_E, p.altura_barra_E)]]
    if ch == "R":
        ombro, yb = w * p.R_ombro, p.R_barriga
        meio = (h + yb) / 2
        bojo = [(h, CAP + big), (h, h), (ombro, h), (w - h, meio), (ombro, yb), (h, yb)]
        perna0, perna1 = (w * 0.40, yb), (w - h * 1.2, CAP)
        return [bojo, [perna0, _ext(perna0, perna1, big)]]
    if ch == "L":
        return [[(h, -big), (h, CAP - h), (w, CAP - h)]]
    if ch == "I":
        return [[(h, -big), (h, CAP + big)]]
    if ch == "M":
        return [[(h, CAP + big), (h, 0), (w / 2, p.M_vale), (w - h, 0), (w - h, CAP + big)]]
    if ch == "A":
        topo, pe_e, pe_d = (w / 2, 0), (h * 1.2, CAP), (w - h * 1.2, CAP)
        return [[_ext(topo, pe_e, big), topo, _ext(topo, pe_d, big)]]
    raise ValueError(f"letra sem desenho: {ch}")


def destacada(p: Params, i: int) -> bool:
    return p.inicio_destaque is not None and i >= p.inicio_destaque


def traco(p: Params, i: int) -> float:
    return p.t_destaque if destacada(p, i) else p.t


def layout(p: Params, texto: str = "ERLIMAR"):
    """Posiciona as letras. Retorna (lista de (letra, x, largura, polylines), largura total).
    A espessura de cada letra é dada por traco(p, índice)."""
    x, out = 0.0, []
    for i, ch in enumerate(texto):
        d = destacada(p, i)
        if i > 0:
            par = texto[i - 1] + ch
            if d and destacada(p, i - 1):
                x += p.espaco_destaque + p.pares_destaque.get(par, 0.0)
            else:
                x += p.espaco + p.pares.get(par, 0.0)
        t = traco(p, i)
        w = t if ch == "I" else (p.largura_destaque.get(ch, p.largura[ch]) if d else p.largura[ch])
        out.append((ch, x, w, [[(px + x, py) for px, py in pl] for pl in glifo(ch, t, w, p)]))
        x += w
    return out, x


def caminhos_por_traco(p: Params, letras, texto: str = "ERLIMAR", excluir=()):
    """Agrupa as polylines por espessura: {t: 'M.. L..'}; `excluir` = índices a omitir."""
    grupos = {}
    for i, (_, _, _, pls) in enumerate(letras):
        if i in excluir:
            continue
        d = " ".join("M" + " L".join(f"{x:.3f} {y:.3f}" for x, y in pl) for pl in pls)
        grupos.setdefault(traco(p, i), []).append(d)
    return {t: " ".join(v) for t, v in grupos.items()}


def svg_grupo(p: Params, cor="currentColor", id_clip="faixa", texto="ERLIMAR"):
    """SVG <g> do letreiro em unidades da grade (0..largura, 0..100)."""
    letras, W = layout(p, texto)
    paths = "".join(f'<path d="{d}" fill="none" stroke="{cor}" stroke-width="{t}" '
                    f'stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="12"/>'
                    for t, d in caminhos_por_traco(p, letras, texto).items())
    return (f'<defs><clipPath id="{id_clip}"><rect x="-50" y="0" width="{W + 100:.3f}" height="{CAP}"/></clipPath></defs>'
            f'<g clip-path="url(#{id_clip})">{paths}</g>'), W


def svg(p: Params, cor="#1d1c1a", fundo=None, margem=20, altura_px=None, id_clip="faixa"):
    g, W = svg_grupo(p, cor, id_clip)
    vw, vh = W + 2 * margem, CAP + 2 * margem
    tam = f' height="{altura_px}" width="{altura_px * vw / vh:.1f}"' if altura_px else ""
    bg = f'<rect x="{-margem}" y="{-margem}" width="{vw}" height="{vh}" fill="{fundo}"/>' if fundo else ""
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{-margem} {-margem} {vw:.3f} {vh:.3f}"{tam}>'
            f'{bg}{g}</svg>')
