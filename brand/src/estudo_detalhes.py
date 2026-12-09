#!/usr/bin/env python3
"""Estudo 3 (tarefa 4.4): facetas e detalhes do joão-de-barro, já com as pernas
formando o A. Gera brand/estudos/03-detalhes.html (não versionado)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from letreiro import Params
from passaro import DETALHES, variante, svg_grupo as passaro_g
from composicao import svg_grupo as comp_g
from cores import tokens

BRAND = Path(__file__).resolve().parent.parent
T = tokens()["cores"]
P = Params()


def completa(sil, c, pernas, px, uid):
    g, (x0, y0, x1, y1) = comp_g(P, sil, c["texto"], c["destaque"], c[pernas], c["texto"], uid=uid)
    m = 14
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0 - m:.1f} {y0 - m:.1f} {x1 - x0 + 2 * m:.1f} {y1 - y0 + 2 * m:.1f}" '
            f'height="{px}">{g}</svg>')


def simbolo(sil, c, px, pad=40):
    xs = [x for x, _ in sil["contorno"]] + [x for pl in sil["pernas"] for x, _ in pl]
    ys = [y for _, y in sil["contorno"]] + [y for pl in sil["pernas"] for _, y in pl]
    x0, y0, x1, y1 = min(xs) - pad, min(ys) - pad, max(xs) + pad, max(ys) + pad
    side = max(x1 - x0, y1 - y0)
    vx, vy = x0 - (side - (x1 - x0)) / 2, y0 - (side - (y1 - y0)) / 2
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:.1f} {vy:.1f} {side:.1f} {side:.1f}" width="{px}" height="{px}">'
            f'{passaro_g(sil, P.t, c["destaque"], c["texto"])}</svg>')


blocos = []
for nome in DETALHES:
    sil = variante(nome)
    linhas = []
    for tema in ("claro", "escuro"):
        c = T[tema]
        linhas.append(
            f'<div class="tema" style="background:{c["fundo"]};color:{c["texto-secundario"]}">'
            f'<div class="col"><span>pernas em petróleo</span>{completa(sil, c, "destaque", 170, f"{nome}{tema}p")}</div>'
            f'<div class="col"><span>pernas na cor do texto</span>{completa(sil, c, "texto", 170, f"{nome}{tema}t")}</div>'
            f'<div class="col"><span>símbolo isolado</span><div class="row">{simbolo(sil, c, 150)}'
            f'<div class="sizes"><div>{simbolo(sil, c, 64)}<span>64px</span></div><div>{simbolo(sil, c, 32)}<span>32px</span></div></div></div></div>'
            f'</div>')
    blocos.append(f'<section><h2>{sil["rotulo"]}</h2><p class="nota">{sil["nota"]}</p>{"".join(linhas)}</section>')

html = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Estudo 3 · Detalhes do joão-de-barro</title><style>
body{{margin:0;background:#fbfaf7;color:#1d1c1a;font-family:system-ui,sans-serif;line-height:1.5}}
main{{max-width:80rem;margin:0 auto;padding:2rem 1.25rem}} h1{{letter-spacing:-.02em;margin:0 0 .25rem}}
.lead,.nota{{color:#67645e;max-width:50rem}} section{{border-top:1px solid #e6e2da;margin-top:2rem;padding-top:1rem}}
.tema{{display:flex;flex-wrap:wrap;align-items:flex-end;gap:2.5rem;padding:1.5rem;border-radius:10px;margin:.75rem 0;border:1px solid #e6e2da}}
.col{{display:flex;flex-direction:column;gap:.5rem;font:12px ui-monospace,monospace}} .col svg{{max-width:100%;height:auto}}
.row{{display:flex;gap:1.25rem;align-items:flex-end}} .sizes{{display:flex;gap:1rem;align-items:flex-end}}
.sizes div{{display:flex;flex-direction:column;gap:.3rem;align-items:center}}
</style></head><body><main>
<h1>Estudo 3 · Detalhes do joão-de-barro</h1>
<p class="lead">Silhueta aprovada ("Bico forte") com as pernas formando o A, como você propôs: o pássaro de pé entre o M e o R, e o nome terminando em <b>MAR</b>. Aqui a escolha é de <b>detalhes</b> (olho, asa, cauda) e da <b>cor das pernas</b>. O símbolo isolado aparece com pernas curtas: a comparação com as pernas longas do A fica para o estudo de versões.</p>
{"".join(blocos)}
</main></body></html>'''
(BRAND / "estudos" / "03-detalhes.html").write_text(html, encoding="utf-8")
print(BRAND / "estudos" / "03-detalhes.html")
