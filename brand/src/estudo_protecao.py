#!/usr/bin/env python3
"""Estudo 4c (tarefa 5.3): área de proteção da versão completa.
Gera brand/estudos/04c-protecao.html (não versionado)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from letreiro import Params
from passaro import simbolo
from composicao import svg_grupo
from render import caixa_real
from protecao import area, MARGEM, CAP
X = CAP / 2
from cores import tokens

BRAND = Path(__file__).resolve().parent.parent
c = tokens()["cores"]["claro"]
P = Params()
g, cx = svg_grupo(P, simbolo(), c["texto"], c["destaque"], c["destaque"], c["texto"], uid="pr")
real = caixa_real(g, (cx[0] - 60, cx[1] - 60, cx[2] - cx[0] + 120, cx[3] - cx[1] + 120))
a = area(real, "completa")
x0, y0, x1, y1 = real; ax0, ay0, ax1, ay1 = a
m = 30
vb = (ax0 - m, ay0 - m, ax1 - ax0 + 2 * m, ay1 - ay0 + 2 * m)
cota = lambda x, y, w, h: f'<rect x="{x:.1f}" y="{y:.1f}" width="{w:.1f}" height="{h:.1f}" fill="#0b6e66" fill-opacity=".12"/>'
svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vb[0]:.1f} {vb[1]:.1f} {vb[2]:.1f} {vb[3]:.1f}" width="900">'
       f'<rect x="{ax0:.1f}" y="{ay0:.1f}" width="{ax1 - ax0:.1f}" height="{ay1 - ay0:.1f}" fill="none" stroke="#0b6e66" stroke-width="2" stroke-dasharray="8 6"/>'
       f'<rect x="{x0:.1f}" y="{y0:.1f}" width="{x1 - x0:.1f}" height="{y1 - y0:.1f}" fill="none" stroke="#67645e" stroke-width="1"/>'
       + cota(ax0, y0, X, X) + cota(x1, y0, X, X) + cota(x0, ay0, X, X) + cota(x0, y1, X, X) +
       f'<text x="{ax0 + X / 2:.1f}" y="{y0 + X / 2 + 7:.1f}" font-size="20" text-anchor="middle" fill="#0b6e66" font-family="sans-serif">x</text>'
       f'<text x="{x1 + X / 2:.1f}" y="{y0 + X / 2 + 7:.1f}" font-size="20" text-anchor="middle" fill="#0b6e66" font-family="sans-serif">x</text>'
       f'<text x="{x0 + X / 2:.1f}" y="{ay0 + X / 2 + 7:.1f}" font-size="20" text-anchor="middle" fill="#0b6e66" font-family="sans-serif">x</text>'
       f'<text x="{x0 + X / 2:.1f}" y="{y1 + X / 2 + 7:.1f}" font-size="20" text-anchor="middle" fill="#0b6e66" font-family="sans-serif">x</text>'
       f'{g}</svg>')
html = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><title>Estudo 4c · Área de proteção</title>
<style>body{{margin:0;background:#fbfaf7;color:#1d1c1a;font-family:system-ui,sans-serif;line-height:1.5}}main{{max-width:64rem;margin:0 auto;padding:2rem 1.25rem}}
p{{color:#67645e;max-width:48rem}} svg{{max-width:100%;height:auto;background:#fbfaf7;border:1px solid #e6e2da;border-radius:10px}}</style></head><body><main>
<h1>Estudo 4c · Área de proteção da versão completa</h1>
<p><b>x = metade da altura das letras</b>. A área de proteção (tracejada) fica a {MARGEM["completa"]:g}x da caixa real do desenho (contorno cinza), que inclui o pássaro e a ponta do bico. Nenhum texto, imagem ou outra marca pode entrar nessa faixa.</p>
{svg}
<p>Caixa real do desenho: {x1 - x0:.1f} × {y1 - y0:.1f} unidades (altura das letras = 100). Com a proteção: {ax1 - ax0:.1f} × {ay1 - ay0:.1f}.</p>
</main></body></html>'''
(BRAND / "estudos" / "04c-protecao.html").write_text(html, encoding="utf-8")
print(f"real={tuple(round(v,1) for v in real)} area={tuple(round(v,1) for v in a)}")
