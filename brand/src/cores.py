"""Utilidades de cor e leitura dos tokens da marca."""
import json
from pathlib import Path

TOKENS = Path(__file__).resolve().parent.parent / "tokens" / "tokens.json"


def tokens() -> dict:
    return json.loads(TOKENS.read_text(encoding="utf-8"))


def rgb(hexa: str) -> tuple[int, int, int]:
    h = hexa.lstrip("#")
    return tuple(int(h[i:i + 2], 16) for i in (0, 2, 4))


def luminancia(hexa: str) -> float:
    c = [v / 255 for v in rgb(hexa)]
    c = [v / 12.92 if v <= 0.03928 else ((v + 0.055) / 1.055) ** 2.4 for v in c]
    return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]


def contraste(a: str, b: str) -> float:
    la, lb = sorted((luminancia(a), luminancia(b)), reverse=True)
    return (la + 0.05) / (lb + 0.05)
