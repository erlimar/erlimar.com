#!/usr/bin/env python3
"""Estudo 4 (tarefa 5.1): escala do pássaro e abertura das pernas (o A).
Gera brand/estudos/04-interacao.html (não versionado)."""
import sys
from dataclasses import replace
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from letreiro import Params
from passaro import simbolo
from composicao import svg_grupo, geometria
from cores import tokens

BRAND = Path(__file__).resolve().parent.parent
T = tokens()["cores"]
SIL = simbolo()
ESCALAS = [0.75, 0.85, 0.95]
ABERTURAS = [58, 66, 74]


def params(abertura):
    p = Params()
    larg = dict(p.largura); larg["A"] = abertura
    return replace(p, largura=larg)


def completa(p, c, escala, px, uid):
    g, (x0, y0, x1, y1) = svg_grupo(p, SIL, c["texto"], c["destaque"], c["destaque"], c["texto"], escala=escala, uid=uid)
    m = 12
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0 - m:.1f} {y0 - m:.1f} {x1 - x0 + 2 * m:.1f} {y1 - y0 + 2 * m:.1f}" '
            f'height="{px}">{g}</svg>')


def num(v):
    return f"{v:.0f}".replace("-", "−")


celulas = []
for esc in ESCALAS:
    for ab in ABERTURAS:
        p = params(ab)
        geo = geometria(p, SIL, esc)
        ok = geo.folga_M >= p.t and geo.folga_R >= p.t
        c = T["claro"]
        uid = f"e{int(esc * 100)}a{ab}"
        celulas.append(
            f'<div class="cel{" ref" if (esc, ab) == (0.85, 66) else ""}"><div class="cap">escala {str(esc).replace(".", ",")} · A com {ab} de largura'
            f'{" · atual" if (esc, ab) == (0.85, 66) else ""}</div>{completa(p, c, esc, 130, uid)}'
            f'<div class="med {"ok" if ok else "bad"}">vão até o M: {num(geo.folga_M)} · vão até o R: {num(geo.folga_R)} '
            f'(mínimo {num(p.t)}, um traço)</div>'
            f'<div class="small">{completa(p, c, esc, 32, uid + "s")}{completa(p, T["escuro"], esc, 32, uid + "d")}</div></div>')

html = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Estudo 4 · Interação: as pernas formam o A</title><style>
body{{margin:0;background:#fbfaf7;color:#1d1c1a;font-family:system-ui,sans-serif;line-height:1.5}}
main{{max-width:84rem;margin:0 auto;padding:2rem 1.25rem}} h1{{letter-spacing:-.02em;margin:0 0 .25rem}}
.lead{{color:#67645e;max-width:52rem}}
.grid{{display:grid;grid-template-columns:repeat(3,1fr);gap:1rem;margin-top:1.5rem}}
.cel{{border:1px solid #e6e2da;border-radius:10px;padding:1rem;display:flex;flex-direction:column;gap:.6rem}}
.cel.ref{{outline:2px solid #0b6e66}} .cel svg{{max-width:100%;height:auto}}
.cap,.med{{font:12px ui-monospace,monospace;color:#67645e}} .med.bad{{color:#b3261e}}
.small{{display:flex;gap:.75rem;align-items:center}} .small svg:last-child{{background:#141312;padding:6px;border-radius:6px}}
</style></head><body><main>
<h1>Estudo 4 · Interação: as pernas formam o A</h1>
<p class="lead">O símbolo aprovado ("Bico forte" com asa, pernas em petróleo) em três <b>escalas do corpo</b> (linhas) e três <b>aberturas do A</b> (colunas). Abaixo de cada versão aparece o vão medido entre o pássaro e as letras vizinhas: o mínimo é um traço de distância, para que o corpo nunca encoste no M nem no R. As miniaturas mostram a versão completa com 32px de altura, como num cabeçalho. O quadro destacado é a combinação usada nos estudos anteriores.</p>
<div class="grid">{"".join(celulas)}</div>
</main></body></html>'''
(BRAND / "estudos" / "04-interacao.html").write_text(html, encoding="utf-8")
print(BRAND / "estudos" / "04-interacao.html")
