"""Cada versão da marca descrita como primitivas (traços, preenchimentos, furos),
para a expansão em contornos dos arquivos-mestre (contornos.py)."""
import math
from letreiro import Params, layout, traco
from passaro import simbolo as passaro_aprovado
from composicao import geometria, traco_corpo
import versoes
from versoes import CORES, PERNAS_REDUZIDO, OLHO_REDUZIDO

P = Params()
FAIXA = lambda W: (-500.0, 0.0, W + 500.0, 100.0)


def _losango(cx, cy, r):
    return [(cx, cy - r), (cx + r, cy), (cx, cy + r), (cx - r, cy)]


def _ext(a, b, d):
    dx, dy = b[0] - a[0], b[1] - a[1]; n = math.hypot(dx, dy)
    return (b[0] + dx / n * d, b[1] + dy / n * d)


def _letras(letras, W, excluir=()):
    ops = {}
    for i, (_, _, _, pls) in enumerate(letras):
        if i in excluir:
            continue
        ops.setdefault(traco(P, i), []).extend(pls)
    return [{"tipo": "traco", "t": t, "linhas": pls, "recorte": FAIXA(W)} for t, pls in ops.items()]


def _corpo(sil, t, ox=0.0, oy=0.0, s=1.0):
    T = lambda q: (ox + q[0] * s, oy + q[1] * s)
    return {"tipo": "traco", "t": t, "fechadas": [[T(q) for q in sil["contorno"][:-1]]],
            "linhas": [[T(q) for q in pl] for pl in sil.get("internas", [])]}


def _bico(sil, ox=0.0, oy=0.0, s=1.0):
    return {"tipo": "cheio", "poligonos": [[(ox + x * s, oy + y * s) for x, y in sil["bico_cheio"]]]}


def _olho(sil, t, ox=0.0, oy=0.0, s=1.0):
    ex, ey = sil["olho"]
    return {"tipo": "cheio", "poligonos": [_losango(ox + ex * s, oy + ey * s, t * 0.55 * max(s, 0.8))]}


def cena(versao, cor):
    c = CORES[cor]
    sil = passaro_aprovado()
    if versao == "letreiro":
        letras, W = layout(P)
        return [{"cor": c["texto"], "ops": _letras(letras, W)}]
    if versao == "completa":
        g = geometria(P, sil)
        W = max(x + w for _, x, w, _ in g.letras)
        tc = traco_corpo(P)
        return [
            {"cor": c["texto"], "ops": _letras(g.letras, W, excluir=(g.indice_A,))},
            {"cor": c["passaro"], "ops": [
                {"tipo": "traco", "t": traco(P, g.indice_A), "linhas": g.pernas, "recorte": (-500.0, -1000.0, W + 500.0, 100.0)},
                _corpo(sil, tc, g.ox, g.oy, g.escala), _bico(sil, g.ox, g.oy, g.escala)]},
            {"cor": c["olho"], "ops": [_olho(sil, tc, g.ox, g.oy, g.escala)]},
        ]
    if versao == "simbolo":
        pls = sil["pernas"]
        base = max(y for pl in pls for _, y in pl)
        pernas = [[a, _ext(a, b, 30)] for a, b in pls]
        return [
            {"cor": c["passaro"], "ops": [
                {"tipo": "traco", "t": P.t, "linhas": pernas, "recorte": (-500.0, -500.0, 500.0, base)},
                _corpo(sil, P.t), _bico(sil)]},
            {"cor": c["olho"], "ops": [_olho(sil, P.t)]},
        ]
    if versao == "reduzido":
        ex, ey = sil["olho"]
        return [{"cor": c["passaro"], "ops": [
            {"tipo": "cheio", "poligonos": [sil["contorno"][:-1]]},
            {"tipo": "traco", "t": P.t, "fechadas": [sil["contorno"][:-1]]},
            {"tipo": "traco", "t": P.t * 1.6, "linhas": PERNAS_REDUZIDO},
            {"tipo": "furo", "poligonos": [_losango(ex, ey, OLHO_REDUZIDO)]},
        ]}]
    raise ValueError(versao)
