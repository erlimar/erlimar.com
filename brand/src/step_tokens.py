"""Verifica os tokens: todo token de texto precisa atingir o contraste mínimo
contra o fundo e a superfície do próprio tema (spec marca/tokens-visuais)."""
from cores import tokens, contraste


def run(ctx):
    t = tokens()
    minimo = t["contraste-minimo"]
    falhas = []
    for tema, cores in t["cores"].items():
        for papel in t["texto"]:
            for base in ("fundo", "superficie"):
                r = contraste(cores[papel], cores[base])
                if r < minimo:
                    falhas.append(f"{tema}: {papel} {cores[papel]} sobre {base} {cores[base]} = {r:.2f}:1 (mínimo {minimo}:1)")
    if falhas:
        raise ValueError("contraste insuficiente nos tokens:\n  " + "\n  ".join(falhas))
    print(f"  contraste ok: {len(t['texto'])} papéis de texto x 2 bases x {len(t['cores'])} temas")
