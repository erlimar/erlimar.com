"""Expansão de traços em contornos preenchidos (sem stroke, clipPath nem máscara).

Os arquivos-mestre de produção (bordado, recorte, gravação, impressão) só têm
formas preenchidas. Cada traço vira polígonos convexos: um quadrilátero por
segmento e uma cunha de esquadria por junta (ou chanfro, se passar do limite de
esquadria, como no SVG). Recortes retangulares usam Sutherland–Hodgman, exato
para peças convexas. Todos os polígonos ficam com a mesma orientação e são
desenhados num único caminho com regra "nonzero": a sobreposição vira união.
Furos (o olho vazado do reduzido) são polígonos convexos subtraídos de todas as
peças já acumuladas da mesma cor, por recorte em semiplanos. Um furo com
orientação invertida não basta: onde duas peças se sobrepõem a soma continua 1.

Uma "cena" é uma lista de camadas {cor, ops}; cada op é:
  {"tipo": "traco", "t": largura, "linhas": [polyline], "fechadas": [polygon], "recorte": (x0,y0,x1,y1)|None}
  {"tipo": "cheio", "poligonos": [polygon], "recorte": ...}
  {"tipo": "furo", "poligonos": [polygon]}
"""
import math

LIMITE_ESQUADRIA = 12.0   # igual a stroke-miterlimit="12" dos desenhos


def area(pg):
    return sum(x0 * y1 - x1 * y0 for (x0, y0), (x1, y1) in zip(pg, pg[1:] + pg[:1])) / 2


def orientar(pg, positivo=True):
    return pg if (area(pg) > 0) == positivo else pg[::-1]


def _norm(a, b):
    dx, dy = b[0] - a[0], b[1] - a[1]
    n = math.hypot(dx, dy)
    return (-dy / n, dx / n)


def _segmento(a, b, h):
    nx, ny = _norm(a, b)
    return [(a[0] + nx * h, a[1] + ny * h), (b[0] + nx * h, b[1] + ny * h),
            (b[0] - nx * h, b[1] - ny * h), (a[0] - nx * h, a[1] - ny * h)]


def _junta(p0, v, p1, h, limite=LIMITE_ESQUADRIA):
    """Peça que preenche o lado externo da junta em v (entre p0->v e v->p1)."""
    n1, n2 = _norm(p0, v), _norm(v, p1)
    cruz = (v[0] - p0[0]) * (p1[1] - v[1]) - (v[1] - p0[1]) * (p1[0] - v[0])
    if abs(cruz) < 1e-12:
        return None
    s = -1 if cruz > 0 else 1          # lado externo
    a = (v[0] + s * n1[0] * h, v[1] + s * n1[1] * h)
    b = (v[0] + s * n2[0] * h, v[1] + s * n2[1] * h)
    bis = (n1[0] + n2[0], n1[1] + n2[1])
    nb = math.hypot(*bis)
    cos_meio = nb / 2                  # cos(metade do ângulo entre as normais) = sin(θ/2)
    if cos_meio < 1e-9 or 1 / cos_meio > limite:
        return [v, a, b]               # chanfro
    d = h / cos_meio
    tip = (v[0] + s * bis[0] / nb * d, v[1] + s * bis[1] / nb * d)
    return [v, a, tip, b]


def tracar(pl, t, fechada=False):
    h = t / 2
    pts = list(pl)
    if fechada and pts[0] == pts[-1]:
        pts = pts[:-1]
    n = len(pts)
    pecas = []
    segs = list(zip(pts, pts[1:] + (pts[:1] if fechada else [])))
    for a, b in segs:
        if a != b:
            pecas.append(_segmento(a, b, h))
    idx = range(n) if fechada else range(1, n - 1)
    for i in idx:
        j = _junta(pts[i - 1], pts[i], pts[(i + 1) % n], h)
        if j:
            pecas.append(j)
    return pecas


def recortar(pg, r):
    """Sutherland–Hodgman contra o retângulo r = (x0, y0, x1, y1)."""
    x0, y0, x1, y1 = r
    lados = [(lambda p: p[0] >= x0, lambda a, b: _ix(a, b, x0)),
             (lambda p: p[0] <= x1, lambda a, b: _ix(a, b, x1)),
             (lambda p: p[1] >= y0, lambda a, b: _iy(a, b, y0)),
             (lambda p: p[1] <= y1, lambda a, b: _iy(a, b, y1))]
    out = pg
    for dentro, inter in lados:
        if not out:
            break
        ent, out = out, []
        for i, cur in enumerate(ent):
            prev = ent[i - 1]
            if dentro(cur):
                if not dentro(prev):
                    out.append(inter(prev, cur))
                out.append(cur)
            elif dentro(prev):
                out.append(inter(prev, cur))
    return out if len(out) >= 3 and abs(area(out)) > 1e-9 else None


def _semiplano(pg, a, b, sinal):
    """Sutherland–Hodgman contra o semiplano sinal * cruz(b - a, p - a) >= 0."""
    f = lambda p: sinal * ((b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]))
    out = []
    for i, cur in enumerate(pg):
        prev = pg[i - 1]
        fc, fp = f(cur), f(prev)
        if (fc >= 0) != (fp >= 0):
            u = fp / (fp - fc)
            out.append((prev[0] + (cur[0] - prev[0]) * u, prev[1] + (cur[1] - prev[1]) * u))
        if fc >= 0:
            out.append(cur)
    return out if len(out) >= 3 and abs(area(out)) > 1e-9 else None


def subtrair(pg, furo):
    """pg menos o polígono convexo furo, como lista de polígonos (orientação de pg mantida)."""
    furo = orientar(furo, True)
    pecas, resto = [], pg
    for a, b in zip(furo, furo[1:] + furo[:1]):
        fora = _semiplano(resto, a, b, -1)
        if fora:
            pecas.append(orientar(fora, area(pg) > 0))
        resto = _semiplano(resto, a, b, 1)
        if not resto:
            break
    return pecas


def _ix(a, b, x):
    u = (x - a[0]) / (b[0] - a[0])
    return (x, a[1] + (b[1] - a[1]) * u)


def _iy(a, b, y):
    u = (y - a[1]) / (b[1] - a[1])
    return (a[0] + (b[0] - a[0]) * u, y)


def expandir(cena):
    """Cena -> [(cor, [polígonos orientados])], fundindo camadas de mesma cor na ordem."""
    por_cor = {}
    for camada in cena:
        pgs = por_cor.setdefault(camada["cor"], [])
        for op in camada["ops"]:
            r = op.get("recorte")
            if op["tipo"] == "traco":
                pecas = [p for pl in op.get("linhas", []) for p in tracar(pl, op["t"])]
                pecas += [p for pl in op.get("fechadas", []) for p in tracar(pl, op["t"], True)]
            elif op["tipo"] == "cheio":
                pecas = op["poligonos"]
            elif op["tipo"] == "furo":
                for furo in op["poligonos"]:
                    pgs[:] = [q for pg in pgs for q in subtrair(pg, list(furo))]
                continue
            else:
                raise ValueError(op["tipo"])
            for p in pecas:
                p = recortar(list(p), r) if r else list(p)
                if p:
                    pgs.append(orientar(p, True))
    return list(por_cor.items())


def caixa(camadas):
    pts = [q for _, pgs in camadas for pg in pgs for q in pg]
    return (min(x for x, _ in pts), min(y for _, y in pts), max(x for x, _ in pts), max(y for _, y in pts))


def caminho(pgs, nd=3):
    def f(v):
        txt = f"{v:.{nd}f}".rstrip("0").rstrip(".")
        return "0" if txt in ("", "-0") else txt
    return "".join("M" + " ".join(f"{f(x)} {f(y)}" for x, y in pg) + "Z" for pg in pgs)


def svg(camadas, margem=0.0, largura=None, altura=None, titulo=None):
    x0, y0, x1, y1 = caixa(camadas)
    x0, y0, x1, y1 = x0 - margem, y0 - margem, x1 + margem, y1 + margem
    w, h = x1 - x0, y1 - y0
    tam = (f' width="{largura}" height="{largura * h / w:.2f}"' if largura else
           f' height="{altura}" width="{altura * w / h:.2f}"' if altura else "")
    tit = f"<title>{titulo}</title>" if titulo else ""
    paths = "".join(f'<path fill="{cor}" d="{caminho(pgs)}"/>' for cor, pgs in camadas)
    return (f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="{x0:.3f} {y0:.3f} {w:.3f} {h:.3f}"{tam}>'
            f'{tit}{paths}</svg>\n')
