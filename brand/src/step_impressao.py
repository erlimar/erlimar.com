"""Etapa: vetores de impressão em CMYK e fichas técnicas (tarefa 7.3).

dist/print/
  erlimar-<versao>-<cor>-cmyk.pdf   PDF vetorial com as cores CMYK dos tokens
  ficha-<versao>.md                 cores, tamanhos mínimos e mínimos de produção

O PDF é escrito diretamente (sem conversão de cor), para que os valores CMYK sejam
exatamente os dos tokens. A cor "tinta" vira preto puro K100 nos vetores de
impressão: traço fino em preto composto depende de registro perfeito. O branco é
uma cor especial (Separation "Branco"), para serigrafia e transfer em tecido escuro."""
import json
import re

import versoes
from cena import cena
from contornos import expandir, caixa
from protecao import BORDADO, ESTAMPA, MARGEM

MM = 72 / 25.4
REFERENCIA_MM = {"completa": ("largura", 100), "letreiro": ("largura", 100), "simbolo": ("altura", 50), "reduzido": ("altura", 50)}
NOMES = {"completa": "Versão completa", "letreiro": "Letreiro", "simbolo": "Símbolo", "reduzido": "Símbolo reduzido"}


def tabela_cores(tokens):
    imp = tokens["impressao"]["cores"]
    tab = {c["hex"].lower(): {"nome": n, "cmyk": c["cmyk"], "pantone": c["pantone"]} for n, c in imp.items()}
    tab["#1d1c1a"] = dict(tab["#1d1c1a"], cmyk=[0, 0, 0, 100], nota="preto puro K100 (CMYK composto do token: "
                          + " ".join(f"{l}{v}" for l, v in zip("CMYK", imp["tinta"]["cmyk"])) + ")")
    tab["#ffffff"] = {"nome": "branco", "cmyk": None, "spot": "Branco", "pantone": None,
                      "nota": "cor especial Branco (tinta branca em serigrafia ou transfer)"}
    return tab


def pdf(camadas, cores, titulo, ref):
    x0, y0, x1, y1 = caixa(camadas)
    eixo, mm = ref
    s = mm * MM / ((x1 - x0) if eixo == "largura" else (y1 - y0))
    W, H = (x1 - x0) * s, (y1 - y0) * s
    ops, spot = [], False
    for cor, pgs in camadas:
        c = cores[cor.lower()]
        if c.get("spot"):
            ops.append("/CS0 cs 1 scn"); spot = True
        else:
            ops.append(" ".join(f"{v / 100:g}" for v in c["cmyk"]) + " k")
        for pg in pgs:
            pts = [((x - x0) * s, (y1 - y) * s) for x, y in pg]
            ops.append(f"{pts[0][0]:.3f} {pts[0][1]:.3f} m " + " ".join(f"{x:.3f} {y:.3f} l" for x, y in pts[1:]) + " h")
        ops.append("f")
    conteudo = "\n".join(ops).encode()
    recursos = "<< /ColorSpace << /CS0 6 0 R >> >>" if spot else "<< >>"
    objs = [
        b"<< /Type /Catalog /Pages 2 0 R >>",
        b"<< /Type /Pages /Kids [3 0 R] /Count 1 >>",
        f"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 {W:.3f} {H:.3f}] /TrimBox [0 0 {W:.3f} {H:.3f}] "
        f"/Resources {recursos} /Contents 4 0 R >>".encode(),
        f"<< /Length {len(conteudo)} >>\nstream\n".encode() + conteudo + b"\nendstream",
        f"<< /Title ({titulo}) /Producer (erlimar brand build) >>".encode(),
        b"[/Separation /Branco /DeviceCMYK << /FunctionType 2 /Domain [0 1] /C0 [0 0 0 0] /C1 [0 0 0 0] /N 1 >>]",
    ]
    out = bytearray(b"%PDF-1.6\n%\xe2\xe3\xcf\xd3\n")
    pos = []
    for i, o in enumerate(objs, 1):
        pos.append(len(out))
        out += f"{i} 0 obj\n".encode() + o + b"\nendobj\n"
    xref = len(out)
    out += f"xref\n0 {len(objs) + 1}\n0000000000 65535 f \n".encode()
    out += b"".join(f"{p:010d} 00000 n \n".encode() for p in pos)
    out += f"trailer\n<< /Size {len(objs) + 1} /Root 1 0 R /Info 5 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode()
    return bytes(out)


def _cmyk(c):
    return " ".join(f"{l}{v}" for l, v in zip("CMYK", c["cmyk"])) if c.get("cmyk") else "cor especial Branco"


def ficha(v, lim, cores):
    d = lim[v]
    linhas = [f"# Ficha técnica: {NOMES[v]}", "",
              "Arquivo gerado por `npm run brand`. Não edite à mão.", "",
              "## Cores por variação", "",
              "| Variação | Elemento | Hex | CMYK | Pantone (candidatos, a definir na prova física) |", "|---|---|---|---|---|"]
    for cor, papeis in versoes.CORES.items():
        usados = {}
        for camada in cena(v, cor):
            usados.setdefault(camada["cor"].lower(), set())
        for papel in ("texto", "passaro", "olho"):
            h = papeis[papel].lower()
            if h in usados:
                usados[h].add(papel)
        for h, ps in usados.items():
            c = cores[h]
            pant = ", ".join(c["pantone"]["candidatos"]) if c.get("pantone") else "não se aplica"
            linhas.append(f"| {cor} | {', '.join(sorted(ps))} | `{h}` | {_cmyk(c)} | {pant} |")
    notas = sorted({c["nota"] for c in cores.values() if c.get("nota")})
    linhas += ["", *[f"- {n}" for n in notas], "",
               "## Tamanhos mínimos", "",
               f"- Medida de referência: **{d['medida']}**.",
               f"- Tela: {d['medida']} de pelo menos **{d['min_px']} px**."
               + (f" Abaixo disso, use a versão **{d['abaixo_use']}**." if d["abaixo_use"] else ""),
               f"- Estampa: {d['medida']} de pelo menos **{d['min_mm_estampa']} mm**.",
               f"- Bordado: {d['medida']} de pelo menos **{d['min_mm_bordado']} mm**.", "",
               "## Área de proteção", "",
               f"{MARGEM[v]:g}x em volta do desenho, com x = {d['protecao']['unidade']}.", "",
               "## Mínimos de produção usados no cálculo", "",
               f"- Bordado: traço {BORDADO['traco']:g} mm, vão {BORDADO['vao']:g} mm, ponto isolado {BORDADO['ponto']:g} mm.".replace(".", ",", 0),
               f"- Estampa: traço {ESTAMPA['traco']:g} mm, vão {ESTAMPA['vao']:g} mm, ponto isolado {ESTAMPA['ponto']:g} mm.", "",
               "## Arquivos", "",
               f"- Vetores em CMYK: `erlimar-{v}-<variação>-cmyk.pdf` (a {REFERENCIA_MM[v][0]} da página é {REFERENCIA_MM[v][1]} mm; o vetor pode ser ampliado à vontade).",
               f"- Mestres em RGB (SVG e PDF): `../logo/erlimar-{v}-<variação>.svg` e `.pdf`.", ""]
    return "\n".join(linhas)


def run(ctx):
    base = ctx["brand"] / "dist" / "print"
    for f in base.glob("*"):
        f.unlink()
    tokens = json.loads((ctx["brand"] / "tokens" / "tokens.json").read_text(encoding="utf-8"))
    lim = json.loads((ctx["brand"] / "dist" / "logo" / "limites.json").read_text(encoding="utf-8"))
    cores = tabela_cores(tokens)
    erros = []
    for v in versoes.VERSOES:
        for cor in versoes.CORES:
            camadas = expandir(cena(v, cor))
            faltam = [c for c, _ in camadas if c.lower() not in cores]
            if faltam:
                raise ValueError(f"{v}/{cor}: cor sem valor de impressão nos tokens: {faltam}")
            dados = pdf(camadas, cores, f"Erlimar - {NOMES[v]} - {cor} (CMYK)", REFERENCIA_MM[v])
            (base / f"erlimar-{v}-{cor}-cmyk.pdf").write_bytes(dados)
            for c, _ in camadas:   # o PDF usa exatamente os valores da tabela
                cc = cores[c.lower()]
                esperado = "/CS0 cs" if cc.get("spot") else " ".join(f"{x / 100:g}" for x in cc["cmyk"]) + " k"
                if esperado.encode() not in dados:
                    erros.append(f"{v}/{cor}: PDF sem a cor {esperado}")
        texto = ficha(v, lim, cores)
        (base / f"ficha-{v}.md").write_text(texto, encoding="utf-8")
        # a ficha confere com os tokens e com os limites (lidos de novo do disco)
        for nome, c in tokens["impressao"]["cores"].items():
            if c["hex"] in texto and nome != "tinta" and " ".join(f"{l}{x}" for l, x in zip("CMYK", c["cmyk"])) not in texto:
                erros.append(f"ficha-{v}: CMYK de {nome} não confere com os tokens")
        for chave in ("min_px", "min_mm_estampa", "min_mm_bordado"):
            if not re.search(rf"\*\*{lim[v][chave]} (px|mm)\*\*", texto):
                erros.append(f"ficha-{v}: {chave} não confere com limites.json")
    if erros:
        raise ValueError("impressão:\n  " + "\n  ".join(erros))
    print(f"  {len(versoes.VERSOES) * len(versoes.CORES)} PDFs CMYK + {len(versoes.VERSOES)} fichas técnicas conferidas")
