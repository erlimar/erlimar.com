"""Renderização auxiliar: SVG -> PNG (rsvg-convert) e medição da caixa real do desenho."""
import subprocess
import tempfile
from pathlib import Path


def png(svg: str, saida: Path, largura: int | None = None, altura: int | None = None):
    args = ["rsvg-convert", "-o", str(saida)]
    if largura:
        args += ["-w", str(largura)]
    if altura:
        args += ["-h", str(altura)]
    subprocess.run(args, input=svg.encode(), check=True)


def caixa_real(grupo: str, viewbox: tuple, escala_px: float = 8.0):
    """Caixa (x0, y0, x1, y1), em unidades do desenho, da área efetivamente pintada.
    Renderiza o <g> sobre fundo transparente e corta as bordas vazias (inclui pontas
    de esquadria que as coordenadas dos vértices não mostram)."""
    vx, vy, vw, vh = viewbox
    w, h = int(vw * escala_px), int(vh * escala_px)
    svg = (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{vx} {vy} {vw} {vh}" width="{w}" height="{h}">'
           f'{grupo}</svg>')
    with tempfile.TemporaryDirectory() as d:
        f = Path(d) / "m.png"
        png(svg, f)
        out = subprocess.run(["magick", str(f), "-alpha", "extract", "-threshold", "1%", "-format", "%@", "info:"],
                             check=True, capture_output=True, text=True).stdout.strip()
    gw, rest = out.split("x"); gh, gx, gy = rest.replace("+", " ").split()
    gw, gh, gx, gy = map(float, (gw, gh, gx, gy))
    return (vx + gx / escala_px, vy + gy / escala_px, vx + (gx + gw) / escala_px, vy + (gy + gh) / escala_px)
