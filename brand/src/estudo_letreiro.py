#!/usr/bin/env python3
"""Estudo 1 (tarefa 3.2): variações de peso do letreiro, para aprovação do autor.
Gera brand/estudos/01-letreiro.html (não versionado)."""
import sys
from pathlib import Path
sys.path.insert(0, str(Path(__file__).parent))
from letreiro import Params, svg, layout
from cores import tokens

BRAND = Path(__file__).resolve().parent.parent
T = tokens()["cores"]
PESOS = [(8, "A · leve"), (12, "B · médio"), (15, "C · firme")]

def bloco(t, rotulo):
    p = Params(t=t)
    _, W = layout(p)
    # bordado: boné com letreiro de 55 mm de largura -> mm por unidade
    mm_u = 55 / W
    linhas = []
    for tema in ("claro", "escuro"):
        c = T[tema]
        tamanhos = "".join(
            f'<div class="sz"><span>{px}px</span>{svg(p, c["texto"], None, 6, px, f"c{t}{tema}{px}")}</div>'
            for px in (16, 24, 40))
        linhas.append(f'<div class="tema" style="background:{c["fundo"]};color:{c["texto-secundario"]}">'
                      f'<div class="grande">{svg(p, c["texto"], None, 16, 150, f"g{t}{tema}")}</div>'
                      f'<div class="sizes">{tamanhos}</div></div>')
    return (f'<section><h2>{rotulo} <small>traço {t} / 100 da altura</small></h2>{"".join(linhas)}'
            f'<p class="nota">No bordado de um boné com o letreiro a 55 mm de largura, a altura das letras fica em {f'{100*mm_u:.1f}'.replace('.', ',')} mm '
            f'e o traço em <b>{f'{t*mm_u:.2f}'.replace('.', ',')} mm</b> ({"atende" if t*mm_u >= 1.2 else "não atende"} o mínimo de 1,2 mm).</p></section>')

html = f'''<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>Estudo 1 · Letreiro ERLIMAR</title><style>
body{{margin:0;background:#fbfaf7;color:#1d1c1a;font-family:system-ui,sans-serif;line-height:1.5}}
main{{max-width:64rem;margin:0 auto;padding:2rem 1.25rem}} h1{{letter-spacing:-.02em;margin:0 0 .25rem}}
.lead{{color:#67645e;max-width:46rem}} section{{border-top:1px solid #e6e2da;margin-top:2rem;padding-top:1rem}}
h2 small{{font-weight:400;color:#67645e;font-size:.8rem;margin-left:.5rem}}
.tema{{display:flex;flex-wrap:wrap;align-items:center;gap:2rem;padding:1.5rem;border-radius:10px;margin:.75rem 0}}
.grande svg{{max-width:100%;height:auto}} .sizes{{display:flex;gap:1.5rem;align-items:flex-end}}
.sz{{display:flex;flex-direction:column;gap:.35rem;font:12px ui-monospace,monospace}} .nota{{color:#67645e;font-size:.95rem}}
</style></head><body><main>
<h1>Estudo 1 · Letreiro ERLIMAR</h1>
<p class="lead">Três pesos do mesmo desenho. Em todos, as letras são feitas só de retas, com traço uniforme. Os vértices do M e do A são aparados retos na linha de topo, e o espaçamento entre as letras foi ajustado par a par. O traço escolhido aqui também vai ser o traço do pássaro.</p>
{"".join(bloco(t, r) for t, r in PESOS)}
</main></body></html>'''
(BRAND / "estudos").mkdir(exist_ok=True)
(BRAND / "estudos" / "01-letreiro.html").write_text(html, encoding="utf-8")
print(BRAND / "estudos" / "01-letreiro.html")
