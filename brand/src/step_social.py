"""Etapa: imagens sociais (tarefas 9.1 a 9.4).

dist/social/
  og-modelo.html                 modelo Open Graph (marcadores {{...}}), para o site
  og-padrao-<tema>.png           imagem padrão do site (posicionamento no lugar do título)
  og-exemplo-<n>-<tema>.png      exemplos com títulos curto, médio e muito longo
  avatar[-escuro].png            1024px, símbolo
  avatar-pequeno[-escuro].png    1024px, símbolo reduzido (para exibição pequena)
  banner-linkedin|youtube|github-<tema>.png
As cópias com as zonas desenhadas vão para brand/estudos/06-social/ (não versionado)."""
import html
import json
import math
import shutil
import subprocess
import tempfile
from pathlib import Path
from urllib.parse import quote

from cores import tokens
from step_icones import quadrado, png, _camadas

TEMAS = {"claro": "principal", "escuro": "fundo-escuro"}
OG_MIN, OG_PADRAO = 52, 72
POSICIONAMENTO = "Do código à produção"
RODAPE = "erlimar.com · do código à produção"
EXEMPLOS = [
    ("curto", "Infraestrutura", "Kubernetes sem mistério"),
    ("medio", "Infraestrutura", "Como migrei 40 serviços para o Kubernetes sem derrubar a produção"),
    ("longo", "Carreira", "O que eu aprendi em quinze anos levando código do editor até a produção: deploys de sexta, "
                          "incidentes às três da manhã, times pequenos, sistemas grandes e as decisões que eu tomaria de novo"),
]
AVATAR_RAIO = 0.40     # desenho inteiro dentro de 40% do lado a partir do centro (círculo de 80%)
LINKEDIN_FOTO = [0, 150, 600, 396]           # canto inferior esquerdo, sob a foto de perfil
YOUTUBE_SEGURA = [507, 508, 2053, 931]       # 1546x423 centrais
GITHUB_SEGURA = [64, 64, 1216, 576]


def css_base(brand, c):
    f = lambda arq: "file://" + quote(str(brand / arq))
    return f"""
@font-face{{font-family:Geist;src:url("{f('fonts/Geist[wght].ttf')}");font-weight:100 900}}
@font-face{{font-family:"Geist Mono";src:url("{f('fonts/GeistMono[wght].ttf')}");font-weight:100 900}}
@font-face{{font-family:Newsreader;src:url("{f('fonts/Newsreader-Italic[opsz,wght].ttf')}");font-style:italic;font-weight:200 800}}
:root{{--fundo:{c['fundo']};--superficie:{c['superficie']};--borda:{c['borda']};--texto:{c['texto']};
--texto-secundario:{c['texto-secundario']};--destaque:{c['destaque']}}}
html,body{{margin:0}} body{{background:var(--fundo);color:var(--texto);overflow:hidden}}
svg{{display:block;height:100%;width:auto}}"""


def logo(brand, tema):
    s = (brand / "dist" / "logo" / f"erlimar-completa-{TEMAS[tema]}.svg").read_text(encoding="utf-8")
    return s.replace("<title>", '<title id="t">', 1).replace("<svg ", '<svg role="img" aria-labelledby="t" ', 1)


OG_CORPO = """<div class="og"><div id="marca" class="essencial">{{LOGO}}</div>
<main><div id="tema">{{TEMA}}</div><h1 id="titulo">{{TITULO}}</h1></main>
<div id="rodape" class="essencial">{{RODAPE}}</div></div>"""
OG_CSS = f"""body{{width:1200px;height:630px}}
.og{{box-sizing:border-box;height:630px;padding:60px 72px 52px;display:flex;flex-direction:column}}
#marca{{height:92px;align-self:flex-start}}
main{{flex:1;min-height:0;display:flex;flex-direction:column;justify-content:center;gap:18px;padding:20px 0}}
#tema{{font:500 22px/1 "Geist Mono";letter-spacing:.08em;text-transform:uppercase;color:var(--destaque)}} #tema:empty{{display:none}}
#titulo{{font-family:Geist;font-weight:650;font-size:{OG_PADRAO}px;letter-spacing:-.025em;line-height:1.08;margin:0;
 overflow:hidden;display:-webkit-box;-webkit-box-orient:vertical;-webkit-line-clamp:3;text-wrap:balance}}
#rodape{{font:400 22px/1 "Geist Mono";color:var(--texto-secundario);border-top:2px solid var(--borda);padding-top:20px}}"""
OG_JS = f"""<script>
// Título: começa em {OG_PADRAO}px e reduz até {OG_MIN}px para caber em 3 linhas; se ainda não couber, corta com reticências.
window.ajustar = function () {{
  const t = document.getElementById("titulo"); let s = {OG_PADRAO};
  t.style.webkitLineClamp = "unset"; t.style.display = "block";
  for (; s > {OG_MIN}; s -= 2) {{ t.style.fontSize = s + "px"; if (t.scrollHeight <= s * 1.08 * 3 + 1) break; }}
  t.style.fontSize = s + "px";
  t.dataset.cortado = t.scrollHeight > s * 1.08 * 3 + 1 ? "1" : "0";
  t.style.display = "-webkit-box"; t.style.webkitLineClamp = "3";
}};
</script>"""


def pagina(brand, tema, w, h, css, corpo, js=""):
    c = tokens()["cores"][tema]
    return (f'<!DOCTYPE html><html lang="pt-BR"><head><meta charset="utf-8"><style>{css_base(brand, c)}'
            f'body{{width:{w}px;height:{h}px}}{css}</style>{js}</head><body>{corpo}</body></html>')


def og(brand, tema, titulo, tema_artigo, rodape=RODAPE):
    corpo = (OG_CORPO.replace("{{LOGO}}", logo(brand, tema)).replace("{{TEMA}}", html.escape(tema_artigo))
             .replace("{{TITULO}}", html.escape(titulo)).replace("{{RODAPE}}", html.escape(rodape)))
    return pagina(brand, tema, 1200, 630, OG_CSS, corpo, OG_JS)


def banner(brand, tema, w, h, caixa, altura_logo, tam_frase, alinhar="center"):
    x0, y0, x1, y1 = caixa
    css = f""".area{{position:absolute;left:{x0}px;top:{y0}px;width:{x1 - x0}px;height:{y1 - y0}px;display:flex;
 align-items:center;justify-content:{alinhar}}}
.bloco{{display:flex;flex-direction:column;align-items:{'flex-end' if alinhar == 'flex-end' else 'center'};gap:{tam_frase * .55:.0f}px}}
#marca{{height:{altura_logo}px}}
#frase{{font:italic 400 {tam_frase}px/1.1 Newsreader;color:var(--texto-secundario);margin:0}}
#site{{font:500 {tam_frase * .5:.0f}px/1 "Geist Mono";letter-spacing:.06em;color:var(--destaque)}}
.linha{{position:absolute;left:0;right:0;bottom:0;height:{max(6, h // 90)}px;background:var(--destaque)}}"""
    corpo = (f'<div class="area"><div class="bloco"><div id="marca" class="essencial">{logo(brand, tema)}</div>'
             f'<p id="frase" class="essencial">{POSICIONAMENTO}</p><div id="site" class="essencial">erlimar.com</div></div></div>'
             '<div class="linha"></div>')
    return pagina(brand, tema, w, h, css, corpo)


def run(ctx):
    brand = ctx["brand"]
    base, est = brand / "dist" / "social", brand / "estudos" / "06-social"
    shutil.rmtree(base, ignore_errors=True); base.mkdir(parents=True)
    shutil.rmtree(est, ignore_errors=True); est.mkdir(parents=True)
    T = tokens()["cores"]
    erros = []

    # modelo exportado para o site (marcadores no lugar do conteúdo)
    modelo = pagina(brand, "claro", 1200, 630, OG_CSS, OG_CORPO, OG_JS)
    modelo = modelo.replace(str(brand / "fonts"), "{{FONTES}}").replace(quote(str(brand / "fonts")), "{{FONTES}}")
    (base / "og-modelo.html").write_text(modelo, encoding="utf-8")

    tarefas = []
    with tempfile.TemporaryDirectory() as d:
        d = Path(d)
        def tarefa(nome, conteudo, w, h, regras, zonas=None):
            (d / f"{nome}.html").write_text(conteudo, encoding="utf-8")
            t = {"html": str(d / f"{nome}.html"), "png": str(base / f"{nome}.png"), "w": w, "h": h, "regras": regras}
            if zonas:
                t.update(zonas=zonas, zonas_png=str(est / f"{nome}-zonas.png"))
            tarefas.append(t)

        for tema in TEMAS:
            tarefa(f"og-padrao-{tema}", og(brand, tema, POSICIONAMENTO, "", "erlimar.com · Erlimar Silva Campos"), 1200, 630, {"og": {"min": OG_MIN}})
            for n, tema_art, titulo in EXEMPLOS:
                tarefa(f"og-exemplo-{n}-{tema}", og(brand, tema, titulo, tema_art), 1200, 630, {"og": {"min": OG_MIN}})
            tarefa(f"banner-linkedin-{tema}", banner(brand, tema, 1584, 396, [640, 40, 1520, 356], 150, 34, "flex-end"),
                   1584, 396, {"fora": [LINKEDIN_FOTO]}, [["fora", LINKEDIN_FOTO]])
            tarefa(f"banner-youtube-{tema}", banner(brand, tema, 2560, 1440, YOUTUBE_SEGURA, 250, 52),
                   2560, 1440, {"dentro": YOUTUBE_SEGURA}, [["dentro", YOUTUBE_SEGURA]])
            tarefa(f"banner-github-{tema}", banner(brand, tema, 1280, 640, GITHUB_SEGURA, 230, 44),
                   1280, 640, {"dentro": GITHUB_SEGURA}, [["dentro", GITHUB_SEGURA]])
        (d / "tarefas.json").write_text(json.dumps(tarefas), encoding="utf-8")
        r = subprocess.run(["node", str(Path(__file__).with_name("social") / "render.mjs"), str(d / "tarefas.json")],
                           capture_output=True, text=True)
        if r.returncode != 0:
            raise RuntimeError("render das imagens sociais falhou: " + r.stderr.strip()[-800:])
        resultados = json.loads(r.stdout)
    for res in resultados:
        nome = Path(res["png"]).name
        erros += [f"{nome}: {e}" for e in res["erros"]]
        if res["titulo"]:
            ctx.setdefault("og", {})[nome] = res["titulo"]
    longo = ctx["og"]["og-exemplo-longo-claro.png"]
    if not longo["cortado"] or longo["tamanho"] != OG_MIN:
        erros.append(f"o título longo deveria chegar ao mínimo e ser cortado: {longo}")

    # 9.3 avatares (sem texto: SVG + rsvg)
    for nome, versao, ocup in (("avatar", "simbolo", 0.66), ("avatar-pequeno", "reduzido", 0.74)):
        for tema, cor in TEMAS.items():
            cam = _camadas(versao, cor)
            s, (vx, vy, L) = quadrado(cam, 1024, ocup, fundo=T[tema]["fundo"])
            arq = base / f"{nome}{'' if tema == 'claro' else '-escuro'}.png"
            png(s, arq, 1024)
            cx, cy = vx + L / 2, vy + L / 2
            raio = max(math.hypot(x - cx, y - cy) for _, pgs in cam for pg in pgs for x, y in pg) / L
            if raio > AVATAR_RAIO:
                erros.append(f"{arq.name}: desenho sai do círculo seguro ({raio:.3f} > {AVATAR_RAIO})")
            for px in (1024, 32):   # cópias com recorte circular, para o estudo
                subprocess.run(["magick", str(arq), "-resize", f"{px}x{px}", "-alpha", "set", "(", "-size", f"{px}x{px}",
                                "xc:none", "-fill", "white", "-draw", f"circle {px / 2},{px / 2} {px / 2},0", ")",
                                "-compose", "DstIn", "-composite", str(est / f"{arq.stem}-circulo-{px}.png")], check=True)
    if erros:
        raise ValueError("imagens sociais:\n  " + "\n  ".join(erros))
    print("  " + "; ".join(f"{k.replace('og-exemplo-', '').replace('-claro.png', '')}: {v['tamanho']:g}px{' (cortado)' if v['cortado'] else ''}"
                           for k, v in ctx["og"].items() if k.endswith("-claro.png")))
    print(f"  {len(resultados)} imagens renderizadas com as regras conferidas; avatares dentro de {AVATAR_RAIO:.0%} do lado")
