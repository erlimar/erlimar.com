"""Etapa: arquivos-mestre e exportações do logotipo (tarefas 7.1 e 7.2).

dist/logo/
  erlimar-<versao>-<cor>.svg     mestre: só formas preenchidas (traços expandidos)
  erlimar-<versao>-<cor>.pdf     mestre vetorial
  otimizado/*.svg                SVG otimizado com svgo (para a web)
  png/erlimar-<versao>-<cor>-<n>.png
  limites.json                   proteção e tamanhos mínimos de cada versão (para o guia)
"""
import json
import os
import re
import shutil
import subprocess
import tempfile
from pathlib import Path

import versoes
from cena import cena
from contornos import expandir, svg as svg_contornos, caixa
from protecao import limites

EPOCH = "1767225600"   # 2026-01-01: datas fixas nos PDFs, para a geração ser reproduzível
NOMES = {"completa": "Erlimar: versão completa", "letreiro": "Erlimar: letreiro",
         "simbolo": "Erlimar: símbolo (joão-de-barro)", "reduzido": "Erlimar: símbolo reduzido"}
PNG = {"completa": ("w", [600, 1200, 2400, 4800]), "letreiro": ("w", [600, 1200, 2400, 4800]),
       "simbolo": ("h", [128, 256, 512, 1024, 2048]), "reduzido": ("h", [32, 64, 128, 256, 512, 1024])}
PROIBIDO = re.compile(r"<(text|tspan|image|use|font|foreignObject|style|mask|clipPath|filter)\b|stroke=|url\(", re.I)
TOLERANCIA = 0.0005    # fração de pixels diferentes aceita nas comparações (borda antisserrilhada)


def env():
    return dict(os.environ, SOURCE_DATE_EPOCH=EPOCH)


def comparar(svg_a: str, svg_b: str, largura=1600) -> float:
    """Fração de pixels que diferem (fuzz 25%) entre dois SVGs renderizados na mesma largura."""
    with tempfile.TemporaryDirectory() as d:
        pa, pb = Path(d, "a.png"), Path(d, "b.png")
        for s, p in ((svg_a, pa), (svg_b, pb)):
            subprocess.run(["rsvg-convert", "-w", str(largura), "-b", "#808080", "-o", str(p)],
                           input=s.encode(), check=True)
        r = subprocess.run(["magick", "compare", "-metric", "AE", "-fuzz", "25%", str(pa), str(pb), "null:"],
                           capture_output=True, text=True)
        m = re.search(r"\(([\d.e+-]+)\)", r.stderr)
        if r.returncode > 1 or not m:
            raise RuntimeError(f"comparação falhou: {r.stderr.strip()}")
        return float(m.group(1))


def svgo(origem: Path, destino: Path):
    exe = shutil.which("svgo") or str(Path(__file__).resolve().parent.parent / "node_modules/.bin/svgo")
    subprocess.run([exe, "-q", "--config", str(Path(__file__).resolve().parent.parent / "svgo.config.mjs"),
                    "-f", str(origem), "-o", str(destino)], check=True)


def run(ctx):
    base = ctx["brand"] / "dist" / "logo"
    for sub in ("otimizado", "png"):
        shutil.rmtree(base / sub, ignore_errors=True)
        (base / sub).mkdir(parents=True)
    for f in base.glob("erlimar-*"):
        f.unlink()

    caixas, mestres, erros = {}, {}, []
    for v in versoes.VERSOES:
        for cor in versoes.CORES:
            nome = f"erlimar-{v}-{cor}"
            camadas = expandir(cena(v, cor))
            if cor == "principal":
                caixas[v] = caixa(camadas)
            texto = svg_contornos(camadas, titulo=NOMES[v])
            (base / f"{nome}.svg").write_text(texto, encoding="utf-8")
            mestres[nome] = texto
            # 7.1: sem texto, imagem, traço, recorte ou máscara
            if PROIBIDO.search(texto):
                erros.append(f"{nome}.svg tem elemento proibido: {PROIBIDO.search(texto).group(0)}")
            # o contorno expandido tem de renderizar igual ao desenho com traços
            x0, y0, x1, y1 = caixa(camadas)
            vb = f'viewBox="{x0 - 10:.3f} {y0 - 10:.3f} {x1 - x0 + 20:.3f} {y1 - y0 + 20:.3f}"'
            a = re.sub(r'viewBox="[^"]*"', vb, texto, count=1)
            b = f'<svg xmlns="http://www.w3.org/2000/svg" {vb}>{versoes.grupo(v, cor, "cmp")}</svg>'
            dif = comparar(a, b)
            if dif > TOLERANCIA:
                erros.append(f"{nome}: contorno expandido difere do traço em {dif:.4%} dos pixels")
            pdf = base / f"{nome}.pdf"
            subprocess.run(["rsvg-convert", "-f", "pdf", "-o", str(pdf), str(base / f"{nome}.svg")], check=True, env=env())
            corpo = pdf.read_bytes()
            if re.search(rb"/Font\b|/Subtype\s*/Image|/XObject", corpo):
                erros.append(f"{nome}.pdf tem fonte ou imagem embutida")
            eixo, tams = PNG[v]
            for n in tams:
                subprocess.run(["rsvg-convert", f"-{eixo}", str(n), "-o", str(base / "png" / f"{nome}-{n}.png"),
                                str(base / f"{nome}.svg")], check=True)

    # 7.2: SVG otimizado renderiza igual ao mestre
    svgo(base, base / "otimizado")
    for nome, texto in mestres.items():
        otm = (base / "otimizado" / f"{nome}.svg").read_text(encoding="utf-8")
        dif = comparar(texto, otm)
        if dif > TOLERANCIA:
            erros.append(f"otimizado/{nome}.svg difere do mestre em {dif:.4%} dos pixels")

    lim = limites(caixas)
    (base / "limites.json").write_text(json.dumps(lim, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")
    ctx["limites"] = lim
    if erros:
        raise ValueError("logotipo:\n  " + "\n  ".join(erros))
    n = len(mestres)
    print(f"  {n} mestres SVG + {n} PDF, sem texto nem imagem; contornos = traços; otimizados = mestres")
