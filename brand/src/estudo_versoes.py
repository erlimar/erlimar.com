#!/usr/bin/env python3
"""Estudo 5 (grupo 6): quatro versões x cinco cores, símbolo isolado (pernas curtas x
longas), reduzido em tamanhos pequenos e limites de uso. Gera brand/estudos/05-versoes.html."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
import versoes
from versoes import svg, VERSOES, CORES
from render import caixa_real
from protecao import limites
from cores import tokens

BRAND = Path(__file__).resolve().parent.parent
T = tokens()["cores"]
NOME = {"completa": "Completa", "letreiro": "Letreiro", "simbolo": "Símbolo", "reduzido": "Reduzido"}
ALT = {"completa": 110, "letreiro": 44, "simbolo": 110, "reduzido": 110}

linhas = []
for v in VERSOES:
    cels = "".join(f'<td style="background:{CORES[c]["fundo"]}">{svg(v, c, altura=ALT[v], uid=f"m{v}{c}")}</td>' for c in CORES)
    linhas.append(f"<tr><th>{NOME[v]}</th>{cels}</tr>")
matriz = f'<table class="m"><tr><th></th>{"".join(f"<th>{c}</th>" for c in CORES)}</tr>{"".join(linhas)}</table>'

comp = []
for pernas in ("curtas", "longas"):
    tams = "".join(f'<div><span>{px}px</span>{svg("simbolo", "principal", altura=px, uid=f"c{pernas}{px}", pernas=pernas)}</div>' for px in (160, 64, 32))
    comp.append(f'<div class="cmp"><h3>Pernas {pernas}</h3><div class="row">{tams}</div></div>')

peq = []
for tema in ("claro", "escuro"):
    cor = "principal" if tema == "claro" else "fundo-escuro"
    itens = "".join(f'<div><span>{v} {px}px</span>{svg(v, cor, altura=px, uid=f"p{v}{tema}{px}")}</div>'
                    for px in (48, 32, 16) for v in ("simbolo", "reduzido"))
    peq.append(f'<div class="row tema" style="background:{T[tema]["fundo"]};color:{T[tema]["texto-secundario"]}">{itens}</div>')

cx = {v: caixa_real(versoes.grupo(v, "principal", "lim" + v), (-300, -400, 1200, 700), 4) for v in VERSOES}
L = limites(cx)
lin = "".join(f'<tr><th>{NOME[v]}</th><td>{d["protecao"]["margem_x"]:g}x ({d["protecao"]["unidade"]})</td>'
              f'<td>{d["medida"]} ≥ {d["min_px"]}px</td><td>{d["abaixo_use"] or "não há (é o menor)"}</td>'
              f'<td>{d["medida"]} ≥ {d["min_mm_estampa"]} mm</td><td>{d["medida"]} ≥ {d["min_mm_bordado"]} mm</td></tr>' for v, d in L.items())
tabela = (f'<table class="lim"><tr><th></th><th>Proteção</th><th>Mínimo em tela</th><th>Abaixo do mínimo, use</th>'
          f'<th>Mínimo em estampa</th><th>Mínimo em bordado</th></tr>{lin}</table>')

html = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Estudo 5 · Versões, cores e limites</title><style>
body{{margin:0;background:#fbfaf7;color:#1d1c1a;font-family:system-ui,sans-serif;line-height:1.5}}
main{{max-width:90rem;margin:0 auto;padding:2rem 1.25rem}} h1{{letter-spacing:-.02em;margin:0 0 .25rem}}
h2{{margin-top:2.5rem;border-top:1px solid #e6e2da;padding-top:1rem}} p{{color:#67645e;max-width:56rem}}
table.m{{border-collapse:separate;border-spacing:6px;width:100%}} .m td{{padding:14px;border-radius:8px;text-align:center;border:1px solid #e6e2da}}
.m th{{font:12px ui-monospace,monospace;color:#67645e;text-align:left}} .m svg{{max-width:100%;height:auto}}
.cinza .m{{filter:grayscale(1)}} label{{font:13px system-ui;display:inline-flex;gap:.4rem;align-items:center;margin:.5rem 0}}
.row{{display:flex;gap:2rem;align-items:flex-end;flex-wrap:wrap}} .row span{{display:block;font:11px ui-monospace,monospace;color:inherit;margin-bottom:.3rem}}
.cmp{{display:inline-block;margin-right:3rem}} .tema{{padding:1rem 1.5rem;border-radius:10px;border:1px solid #e6e2da;margin:.5rem 0}}
table.lim{{border-collapse:collapse;font-size:14px}} .lim td,.lim th{{border-bottom:1px solid #e6e2da;padding:.5rem .8rem;text-align:left}}
</style></head><body><main>
<h1>Estudo 5 · Versões, cores e limites</h1>
<p>As quatro versões em cinco cores, o símbolo isolado com as duas opções de pernas, os tamanhos pequenos e os limites de uso calculados a partir da geometria.</p>
<h2>Versões × cores</h2>
<p>Na versão preta, na branca e na petróleo, tudo usa uma cor só, para estampa de uma cor e gravação. Marque a opção abaixo para conferir a leitura em escala de cinza.</p>
<label><input type="checkbox" onchange="document.body.classList.toggle('cinza',this.checked)"> ver em escala de cinza</label>
{matriz}
<h2>Símbolo isolado: pernas curtas ou longas</h2>
<p>Com as pernas longas, iguais às do A na versão completa, o pássaro fica parecido com uma garça, sobretudo em tamanhos pequenos. Com as pernas curtas, ele fica fiel ao joão-de-barro, que anda pelo chão. A matriz acima usa as pernas curtas.</p>
{"".join(comp)}
<h2>Tamanhos pequenos (16 a 48px)</h2>
<p>O reduzido tem o corpo cheio, o olho vazado (transparente de verdade), não tem a asa e tem as pernas mais grossas e mais afastadas. Ele substitui o símbolo abaixo de 48px e é a base do favicon.</p>
{"".join(peq)}
<h2>Limites de uso</h2>
<p>Os mínimos em mm são calculados pelo gerador a partir do menor traço, do menor vão e do menor ponto isolado de cada versão. Bordado: traço de 1,2 mm, vão de 1 mm e ponto de 1,5 mm. Estampa: 0,5 mm. Na versão completa, o olho é o que define o mínimo para bordado.</p>
{tabela}
</main></body></html>'''
(BRAND / "estudos" / "05-versoes.html").write_text(html, encoding="utf-8")
print("ok")
