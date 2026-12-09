"""Área de proteção, tamanhos mínimos e faixas de uso de cada versão
(design D4, spec marca/logotipo: "Área de proteção e tamanho mínimo" e
"Mínimos para bordado e estampa").

Os tamanhos mínimos em mm são calculados da geometria: o menor traço, o menor
vão e o menor ponto isolado de cada versão, comparados com os mínimos de
produção. Os valores em px vêm da revisão visual nos estudos."""
import math
from geometria import dist_polylines

CAP = 100.0

# mínimos de produção (design D8)
BORDADO = {"traco": 1.2, "vao": 1.0, "ponto": 1.5}
ESTAMPA = {"traco": 0.5, "vao": 0.5, "ponto": 0.5}

# unidade x de cada versão e margem de proteção em múltiplos de x
# completa/letreiro: x = metade da altura das letras; símbolos: x = 1/4 da altura do desenho
MARGEM = {"completa": 1.0, "letreiro": 1.0, "simbolo": 1.0, "reduzido": 1.0}

# tamanhos mínimos em tela (px), medidos na dimensão de referência de cada versão,
# e a versão que a substitui abaixo do mínimo
TELA = {
    "completa": {"medida": "largura", "min_px": 120, "abaixo": "reduzido"},
    "letreiro": {"medida": "largura", "min_px": 80, "abaixo": "reduzido"},
    "simbolo":  {"medida": "altura", "min_px": 48, "abaixo": "reduzido"},
    "reduzido": {"medida": "altura", "min_px": 16, "abaixo": None},
}


def x_unidade(versao, caixa):
    x0, y0, x1, y1 = caixa
    return CAP / 2 if versao in ("completa", "letreiro") else (y1 - y0) / 4


def area(caixa, versao: str):
    m = MARGEM[versao] * x_unidade(versao, caixa)
    x0, y0, x1, y1 = caixa
    return (x0 - m, y0 - m, x1 + m, y1 + m)


def caracteristicas(versao):
    """Menor traço, menor vão e menor ponto isolado, em unidades do desenho da versão."""
    from letreiro import Params
    from passaro import simbolo
    from composicao import geometria
    import versoes
    p, sil = Params(), simbolo()
    olho = lambda s: 2 * p.t * 0.55 * max(s, 0.8)         # diagonal do losango do olho
    # vão entre a linha da asa e o contorno (a linha do bico encosta no contorno de propósito)
    # Onde a asa encosta num lado (distância menor que um traço) há uma junção, como nas
    # letras; o vão é medido só contra os lados em que ela não encosta.
    asa_pl = [pl for pl in sil["internas"] if pl not in sil["bico"]]
    c = sil["contorno"]
    lados = [dist_polylines(asa_pl, [[a, b]]) for a, b in zip(c, c[1:])]
    asa = min(d for d in lados if d >= p.t) - p.t
    if versao == "completa":
        g = geometria(p, sil)
        return {"traco": p.t, "vao": min(g.folga_M, g.folga_R, asa * g.escala, p.espaco_destaque + p.pares_destaque["AR"]),
                "ponto": olho(g.escala)}
    if versao == "letreiro":
        return {"traco": p.t, "vao": p.espaco_destaque + p.pares_destaque["AR"], "ponto": None}
    if versao == "simbolo":
        pc = sil["pernas"]
        vao_pernas = math.dist(pc[0][1], pc[1][1]) - p.t
        return {"traco": p.t, "vao": min(asa, vao_pernas), "ponto": olho(1.0)}
    if versao == "reduzido":
        pr = versoes.PERNAS_REDUZIDO
        return {"traco": p.t * 1.6, "vao": math.dist(pr[0][1], pr[1][1]) - p.t * 1.6,
                "ponto": versoes.OLHO_REDUZIDO * math.sqrt(2)}   # lado do losango vazado
    raise ValueError(versao)


def minimo_mm(versao, caixa, regras):
    """Menor dimensão de referência (mm) que respeita as regras de produção."""
    c = caracteristicas(versao)
    if any(v is not None and v <= 0 for v in c.values()):
        raise ValueError(f"{versao}: medida não positiva em {c}")
    x0, y0, x1, y1 = caixa
    dim = (x1 - x0) if TELA[versao]["medida"] == "largura" else (y1 - y0)
    mm_por_unidade = max(regras[k] / c[k] for k in ("traco", "vao", "ponto") if c[k])
    return math.ceil(dim * mm_por_unidade)


def limites(caixas):
    """{versao: {...}} pronto para JSON, a partir das caixas reais {versao: (x0,y0,x1,y1)}."""
    out = {}
    for v, cx in caixas.items():
        x0, y0, x1, y1 = cx
        out[v] = {
            "protecao": {"unidade": "metade da altura das letras" if v in ("completa", "letreiro") else "1/4 da altura do desenho",
                         "margem_x": MARGEM[v]},
            "proporcao": round((x1 - x0) / (y1 - y0), 4),
            "medida": TELA[v]["medida"],
            "min_px": TELA[v]["min_px"],
            "abaixo_use": TELA[v]["abaixo"],
            "min_mm_estampa": minimo_mm(v, cx, ESTAMPA),
            "min_mm_bordado": minimo_mm(v, cx, BORDADO),
        }
    return out
