"""Geometria paramétrica do joão-de-barro (design D3).

Coordenadas numa caixa local com os pés em y=150 (linha de pouso) e o pássaro
voltado para a direita. O traço é o mesmo do letreiro (Params.t), na mesma
escala de grade, ou seja, o pássaro é desenhado em unidades de "altura de
maiúscula = 100".
"""

# Silhueta aprovada no estudo 2: "Bico forte" (contorno de 7 vértices).
BASE = {
    "contorno": [(104, 12), (140, 42), (176, 48), (140, 60), (132, 92), (92, 124), (14, 98), (104, 12)],
    "bico": [[(140, 42), (140, 60)]],
    # o bico é um triângulo cheio: só com traços, sobrava uma fresta no miolo
    "bico_cheio": [(140, 42), (176, 48), (140, 60)],
    # pontos de saída das pernas, sobre a barriga (arestas peito-barriga e barriga-cauda)
    "apoios": [(86, 122.0), (104, 114.4)],
    # pernas curtas, para o símbolo isolado
    "pernas": [[(86, 122), (82, 150)], [(104, 114.4), (108, 150)]],
    "olho": (119, 45),
}

# Variações de detalhe (estudo 3). Cada uma sobrescreve/acrescenta itens da BASE.
DETALHES = {
    "essencial": {
        "rotulo": "1 · Essencial",
        "nota": "Só a silhueta, o corte do bico e o olho. O olho vira um pequeno losango em vez de círculo, porque o sistema é feito só de retas.",
        "internas": [],
        "olho": "losango",
    },
    "asa": {
        "rotulo": "2 · Com asa",
        "nota": "Uma reta interna, paralela às costas, sugere a asa e dá volume ao corpo, sem desenhar penas.",
        "internas": [[(111, 74.5), (52, 104)]],
        "olho": "losango",
    },
    "asa-cauda": {
        "rotulo": "3 · Asa e cauda quadrada",
        "nota": "A asa da variação 2 e a ponta da cauda cortada reta, como a cauda curta e quadrada do joão-de-barro e como as terminações aparadas do letreiro.",
        "internas": [[(111, 74.5), (52, 104)]],
        "contorno": [(104, 12), (140, 42), (176, 48), (140, 60), (132, 92), (92, 124), (24, 106), (14, 92), (104, 12)],
        "olho": "losango",
    },
}


def variante(nome):
    """BASE com os detalhes da variação aplicados."""
    v = {k: (list(x) if isinstance(x, list) else x) for k, x in BASE.items()}
    d = DETALHES[nome]
    v["contorno"] = d.get("contorno", v["contorno"])
    v["internas"] = v["bico"] + d.get("internas", [])
    v["forma_olho"] = d.get("olho", "losango")
    v["rotulo"], v["nota"] = d["rotulo"], d["nota"]
    return v


def bbox(sil):
    pts = sil["contorno"] + [p for pl in sil["pernas"] for p in pl]
    xs, ys = [p[0] for p in pts], [p[1] for p in pts]
    return min(xs), min(ys), max(xs), max(ys)


def svg_grupo(sil, t, cor="currentColor", olho=None, ox=0.0, oy=0.0, s=1.0, pernas=True):
    """<g> com contorno, linhas internas e (opcionalmente) pernas curtas; o traço não escala."""
    def d(pl, fechado=False):
        txt = "M" + " L".join(f"{x * s + ox:.3f} {y * s + oy:.3f}" for x, y in pl)
        return txt + (" Z" if fechado else "")
    linhas = sil.get("internas", []) + (sil["pernas"] if pernas else [])
    caminho = d(sil["contorno"][:-1], True) + " " + " ".join(d(pl) for pl in linhas)
    g = (f'<path d="{caminho}" fill="none" stroke="{cor}" stroke-width="{t}" '
         f'stroke-linecap="butt" stroke-linejoin="miter" stroke-miterlimit="12"/>')
    if sil.get("bico_cheio"):
        g += f'<path d="{d(sil["bico_cheio"], True)}" fill="{cor}"/>'
    if olho:
        ex, ey = sil["olho"]
        cx, cy, r = ex * s + ox, ey * s + oy, t * 0.55 * max(s, 0.8)
        if sil.get("forma_olho", "losango") == "losango":
            g += (f'<path d="M{cx:.3f} {cy - r:.3f} L{cx + r:.3f} {cy:.3f} L{cx:.3f} {cy + r:.3f} '
                  f'L{cx - r:.3f} {cy:.3f} Z" fill="{olho}"/>')
        else:
            g += f'<circle cx="{cx:.3f}" cy="{cy:.3f}" r="{r:.3f}" fill="{olho}"/>'
    return g


# Símbolo aprovado (estudo 3): silhueta "Bico forte" + detalhes "Com asa".
APROVADO = "asa"


def simbolo():
    return variante(APROVADO)

