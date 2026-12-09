"""Etapa: ícones do site (tarefas 8.1 a 8.4).

dist/icons/
  favicon.ico            16, 32 e 48px, do símbolo reduzido
  favicon.svg            símbolo reduzido; cor troca com prefers-color-scheme
  apple-touch-icon.png   180px, fundo opaco
  icon-192.png, icon-512.png       símbolo (fundo transparente)
  icon-maskable-512.png  fundo opaco, símbolo dentro do círculo de 80%
  site.webmanifest
"""
import json
import math
import subprocess
from pathlib import Path

import versoes
from cena import cena
from contornos import expandir, caixa, caminho
from cores import tokens

ZONA_SEGURA = 0.40     # raio da zona segura do maskable, em fração do lado (círculo de 80%)


def _camadas(versao, cor):
    return expandir(cena(versao, cor))


def quadrado(camadas, lado, ocupacao, fundo=None, raio_fundo=0.0, css=None):
    """SVG quadrado com o desenho centrado ocupando `ocupacao` do lado (maior dimensão)."""
    x0, y0, x1, y1 = caixa(camadas)
    w, h = x1 - x0, y1 - y0
    L = max(w, h) / ocupacao
    vx, vy = x0 + w / 2 - L / 2, y0 + h / 2 - L / 2
    bg = (f'<rect x="{vx:.3f}" y="{vy:.3f}" width="{L:.3f}" height="{L:.3f}" rx="{L * raio_fundo:.3f}" fill="{fundo}"/>'
          if fundo else "")
    estilo = f"<style>{css}</style>" if css else ""
    paths = "".join(f'<path{"" if css else f" fill={chr(34)}{cor}{chr(34)}"} d="{caminho(pgs)}"/>' for cor, pgs in camadas)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx:.3f} {vy:.3f} {L:.3f} {L:.3f}" '
            f'width="{lado}" height="{lado}">{estilo}{bg}{paths}</svg>\n'), (vx, vy, L)


def png(svg, saida, lado):
    subprocess.run(["rsvg-convert", "-w", str(lado), "-h", str(lado), "-o", str(saida)], input=svg.encode(), check=True)


def run(ctx):
    base = ctx["brand"] / "dist" / "icons"
    for f in base.glob("*"):
        f.unlink()
    T = tokens()["cores"]
    claro, escuro = T["claro"], T["escuro"]
    erros = []

    # 8.1 favicon.ico (reduzido, cor principal, fundo transparente)
    red = _camadas("reduzido", "principal")
    tmp = []
    for n in (16, 32, 48):
        s, _ = quadrado(red, n, 0.94)
        p = base / f".fav-{n}.png"; png(s, p, n); tmp.append(p)
    subprocess.run(["magick", *map(str, tmp), str(base / "favicon.ico")], check=True)
    for p in tmp:
        p.unlink()
    ids = subprocess.run(["magick", "identify", "-format", "%wx%h\n", str(base / "favicon.ico")],
                         capture_output=True, text=True, check=True).stdout.split()
    if sorted(ids) != sorted(["16x16", "32x32", "48x48"]):
        erros.append(f"favicon.ico com resoluções {ids}")

    # 8.2 favicon.svg com troca de cor pelo esquema do sistema
    css = f"path{{fill:{claro['destaque']}}}@media (prefers-color-scheme:dark){{path{{fill:{escuro['destaque']}}}}}"
    s, _ = quadrado(red, 32, 0.94, css=css)
    (base / "favicon.svg").write_text(s.replace(' width="32" height="32"', ""), encoding="utf-8")

    # 8.3 apple-touch (opaco), ícones 192/512 (transparentes) e maskable
    sim = _camadas("simbolo", "principal")
    s, _ = quadrado(sim, 180, 0.78, fundo=claro["fundo"])
    png(s, base / "apple-touch-icon.png", 180)
    subprocess.run(["magick", str(base / "apple-touch-icon.png"), "-background", claro["fundo"], "-alpha", "remove",
                    "-alpha", "off", "-define", "png:exclude-chunk=date,time", str(base / "apple-touch-icon.png")], check=True)
    for n in (192, 512):
        s, _ = quadrado(sim, n, 0.86)
        png(s, base / f"icon-{n}.png", n)
    ocup = 0.62
    s, (vx, vy, L) = quadrado(sim, 512, ocup, fundo=claro["fundo"])
    png(s, base / "icon-maskable-512.png", 512)
    # zona segura: todos os vértices do desenho dentro do círculo central de raio 40% do lado
    cx, cy, R = vx + L / 2, vy + L / 2, ZONA_SEGURA * L
    fora = max(math.hypot(x - cx, y - cy) for _, pgs in sim for pg in pgs for x, y in pg)
    if fora > R:
        erros.append(f"maskable: desenho sai da zona segura ({fora / L:.3f} do lado > {ZONA_SEGURA})")
    alfa = subprocess.run(["magick", "identify", "-format", "%[opaque]", str(base / "apple-touch-icon.png")],
                          capture_output=True, text=True, check=True).stdout.strip()
    if alfa.lower() != "true":
        erros.append("apple-touch-icon tem transparência")

    # 8.4 manifesto
    manifesto = {
        "name": "Erlimar Silva Campos", "short_name": "Erlimar", "lang": "pt-BR",
        "start_url": "/", "display": "minimal-ui",
        "theme_color": claro["fundo"], "background_color": claro["fundo"],
        "icons": [
            {"src": "/icon-192.png", "sizes": "192x192", "type": "image/png"},
            {"src": "/icon-512.png", "sizes": "512x512", "type": "image/png"},
            {"src": "/icon-maskable-512.png", "sizes": "512x512", "type": "image/png", "purpose": "maskable"},
        ],
    }
    (base / "site.webmanifest").write_text(json.dumps(manifesto, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    lido = json.loads((base / "site.webmanifest").read_text(encoding="utf-8"))
    hexes = {v.lower() for tema in T.values() for v in tema.values() if isinstance(v, str)}
    for k in ("theme_color", "background_color"):
        if lido[k].lower() not in hexes:
            erros.append(f"manifesto: {k} {lido[k]} não é um token")
    for ic in lido["icons"]:
        if not (base / ic["src"].lstrip("/")).exists():
            erros.append(f"manifesto: ícone {ic['src']} não existe")

    # 8.2 verificação no Chromium (claro e escuro, sobre barras de aba clara e escura)
    r = subprocess.run(["node", str(Path(__file__).with_name("verificar_favicon.mjs")), str(base / "favicon.svg"),
                        claro["destaque"], escuro["destaque"]], capture_output=True, text=True)
    if r.returncode != 0:
        erros.append("favicon.svg no Chromium: " + (r.stdout + r.stderr).strip())
    else:
        print("  " + r.stdout.strip().replace("\n", "\n  "))
    if erros:
        raise ValueError("ícones:\n  " + "\n  ".join(erros))
    print(f"  favicon.ico {'/'.join(sorted(ids))}; maskable dentro de {fora / L:.3f} do lado (limite {ZONA_SEGURA})")
