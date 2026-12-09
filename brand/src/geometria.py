"""Medidas geométricas usadas nas verificações (distâncias entre traços)."""
import math


def dist_ponto_segmento(p, a, b):
    ax, ay = a; bx, by = b; px, py = p
    dx, dy = bx - ax, by - ay
    if dx == dy == 0:
        return math.hypot(px - ax, py - ay)
    u = max(0.0, min(1.0, ((px - ax) * dx + (py - ay) * dy) / (dx * dx + dy * dy)))
    return math.hypot(px - (ax + u * dx), py - (ay + u * dy))


def segmentos(polylines):
    for pl in polylines:
        for a, b in zip(pl, pl[1:]):
            yield a, b


def dist_polylines(pa, pb, passos=40):
    """Menor distância entre as linhas centrais de dois conjuntos de polylines."""
    sb = list(segmentos(pb))
    menor = math.inf
    for a, b in segmentos(pa):
        for i in range(passos + 1):
            u = i / passos
            p = (a[0] + (b[0] - a[0]) * u, a[1] + (b[1] - a[1]) * u)
            for c, d in sb:
                menor = min(menor, dist_ponto_segmento(p, c, d))
    return menor
