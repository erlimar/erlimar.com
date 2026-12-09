#!/usr/bin/env python3
"""Recalcula os equivalentes CMYK das cores da marca e grava em tokens.json.

Não roda no build: só quando uma cor da marca muda. Requer ImageMagick 7 com
lcms e o perfil PSO Coated v3 (FOGRA51), que vem no pacote Debian/Ubuntu
`icc-profiles` (/usr/share/color/icc/PSOcoated_v3.icc). Uso:

    python3 brand/src/impressao.py [/caminho/para/PSOcoated_v3.icc]

Conversão: sRGB -> PSO Coated v3, intenção colorimétrica relativa com
compensação de ponto preto.
"""
import json, subprocess, sys, re
from pathlib import Path

TOKENS = Path(__file__).resolve().parent.parent / "tokens" / "tokens.json"
SRGB = "/usr/share/color/icc/ghostscript/srgb.icc"
PERFIL = sys.argv[1] if len(sys.argv) > 1 else "/usr/share/color/icc/PSOcoated_v3.icc"


def cmyk(hexa: str) -> list[int]:
    out = subprocess.run(["magick", "-size", "1x1", f"xc:{hexa}", "-profile", SRGB, "-intent", "Relative",
                          "-black-point-compensation", "-profile", PERFIL, "txt:-"],
                         check=True, capture_output=True, text=True).stdout
    vals = re.search(r"cmyk\(([^)]*)\)", out).group(1).split(",")
    return [round(float(v) / 255 * 100) for v in vals]


def main():
    t = json.loads(TOKENS.read_text(encoding="utf-8"))
    for nome, cor in t["impressao"]["cores"].items():
        cor["cmyk"] = cmyk(cor["hex"])
        print(f"{nome:16} {cor['hex']}  C{cor['cmyk'][0]} M{cor['cmyk'][1]} Y{cor['cmyk'][2]} K{cor['cmyk'][3]}")
    TOKENS.write_text(json.dumps(t, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


if __name__ == "__main__":
    main()
