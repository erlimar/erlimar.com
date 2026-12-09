#!/usr/bin/env python3
"""Estudo 4b (pedido do autor na aprovação 5.2): "MAR" em negrito e mais justo,
"ERLI" com a densidade aprovada. Gera brand/estudos/04b-mar.html (não versionado)."""
import sys
from dataclasses import replace
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from letreiro import Params, svg as letreiro_svg
from passaro import simbolo
from composicao import svg_grupo, geometria
from cores import tokens

BRAND = Path(__file__).resolve().parent.parent
T = tokens()["cores"]
SIL = simbolo()


def completa(p, c, px, uid, corpo):
    g, (x0, y0, x1, y1) = svg_grupo(p, SIL, c["texto"], c["destaque"], c["destaque"], c["texto"], uid=uid, corpo=corpo)
    m = 14
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0 - m:.1f} {y0 - m:.1f} {x1 - x0 + 2 * m:.1f} {y1 - y0 + 2 * m:.1f}" '
            f'height="{px}">{g}</svg>')


VAR = [
    ("ref", "Referência: traço uniforme (antes do pedido)", replace(Params(), inicio_destaque=None), "letreiro"),
    ("a", "A · MAR com traço 18, corpo do pássaro fino (traço do ERLI)", Params(), "letreiro"),
    ("b", "B · MAR com traço 18, corpo do pássaro no traço do MAR", Params(), "destaque"),
    ("c", "C · MAR com traço 21 (mais negrito), corpo fino", replace(Params(), t_destaque=21.0, largura_destaque={"M": 80, "R": 60}), "letreiro"),
    ("d", "D · MAR com traço 21, corpo no traço do MAR", replace(Params(), t_destaque=21.0, largura_destaque={"M": 80, "R": 60}), "destaque"),
]

blocos = []
for uid, rot, p, corpo in VAR:
    geo = geometria(p, SIL, corpo=corpo)
    linhas = []
    for tema in ("claro", "escuro"):
        c = T[tema]
        linhas.append(f'<div class="tema" style="background:{c["fundo"]};color:{c["texto-secundario"]}">'
                      f'<div>{completa(p, c, 190, uid + tema, corpo)}</div>'
                      f'<div class="col"><span>letreiro sozinho</span>{letreiro_svg(p, c["texto"], None, 8, 56, f"l{uid}{tema}")}'
                      f'<span>32px</span>{completa(p, c, 32, uid + tema + "s", corpo)}</div></div>')
    med = f'vão até o M: {geo.folga_M:.0f} · até o R: {geo.folga_R:.0f} (mínimo 12)'
    blocos.append(f'<section{" class=ref" if uid == "ref" else ""}><h2>{rot}</h2><p class="med">{med}</p>{"".join(linhas)}</section>')

html = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Estudo 4b · MAR em destaque</title><style>
body{{margin:0;background:#fbfaf7;color:#1d1c1a;font-family:system-ui,sans-serif;line-height:1.5}}
main{{max-width:72rem;margin:0 auto;padding:2rem 1.25rem}} h1{{letter-spacing:-.02em;margin:0 0 .25rem}}
.lead{{color:#67645e;max-width:52rem}} section{{border-top:1px solid #e6e2da;margin-top:1.75rem;padding-top:.75rem}}
section.ref{{opacity:.75}} h2{{font-size:1.05rem}} .med{{font:12px ui-monospace,monospace;color:#67645e;margin:0}}
.tema{{display:flex;flex-wrap:wrap;align-items:flex-end;gap:2.5rem;padding:1.25rem 1.5rem;border-radius:10px;margin:.6rem 0;border:1px solid #e6e2da}}
.col{{display:flex;flex-direction:column;gap:.4rem;font:12px ui-monospace,monospace}} svg{{max-width:100%;height:auto}}
</style></head><body><main>
<h1>Estudo 4b · MAR em destaque</h1>
<p class="lead">Como você pediu: <b>MAR</b> com traço mais pesado, como negrito, e letras mais próximas, enquanto <b>ERLI</b> mantém o traço 12 e o espaçamento aprovados. Escala 0,85 e A de 66, conforme a recomendação aceita. Duas intensidades de negrito (18 e 21) e duas espessuras para o corpo do pássaro. A altura do pássaro foi ajustada para manter o vão mínimo até o M.</p>
{"".join(blocos)}
</main></body></html>'''
(BRAND / "estudos" / "04b-mar.html").write_text(html, encoding="utf-8")
print(BRAND / "estudos" / "04b-mar.html")
