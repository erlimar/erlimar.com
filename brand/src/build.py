#!/usr/bin/env python3
"""Gerador da marca Erlimar.

Um único ponto de entrada regera tudo em brand/dist/, brand/mockups/ e as
partes geradas de brand/guia/
a partir dos arquivos-fonte (geometria, tokens e parâmetros) em brand/src/
e brand/tokens/. Uso: `npm run brand` na raiz do repositório.
"""
import importlib
import sys
import time
from pathlib import Path

BRAND = Path(__file__).resolve().parent.parent
sys.path.insert(0, str(BRAND / "src"))

# Etapas executadas em ordem. Cada módulo expõe run(ctx) -> None.
STEPS: list[str] = [
    "step_tokens",
    "step_logo",
    "step_impressao",
    "step_icones",
    "step_social",
    "step_mockups",
    "step_guia",
]

OUTPUT_DIRS = ["dist/logo", "dist/icons", "dist/social", "dist/print", "mockups"]


def main() -> int:
    ctx = {"brand": BRAND}
    for d in OUTPUT_DIRS:
        (BRAND / d).mkdir(parents=True, exist_ok=True)
    for name in STEPS:
        t0 = time.time()
        print(f"> {name}", flush=True)
        importlib.import_module(name).run(ctx)
        print(f"  ok ({time.time() - t0:.1f}s)", flush=True)
    print("Marca gerada.")
    return 0


if __name__ == "__main__":
    try:
        sys.exit(main())
    except Exception as e:  # mensagem curta; a pilha completa só com BRAND_DEBUG=1
        import os, traceback
        if os.environ.get("BRAND_DEBUG"):
            traceback.print_exc()
        print(f"ERRO: {e}", file=sys.stderr)
        sys.exit(1)
