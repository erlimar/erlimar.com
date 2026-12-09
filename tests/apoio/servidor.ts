/**
 * Servidor estático que imita o GitHub Pages: serve index.html de pastas,
 * redireciona /caminho para /caminho/ quando é uma pasta e responde 404 com
 * o 404.html do site. Aceita um prefixo (base) para simular a prévia.
 */
import { createServer } from "node:http";
import { readFile, stat } from "node:fs/promises";
import { extname, join, normalize } from "node:path";

const TIPOS: Record<string, string> = {
  ".html": "text/html; charset=utf-8", ".css": "text/css", ".js": "text/javascript", ".json": "application/json",
  ".svg": "image/svg+xml", ".png": "image/png", ".ico": "image/x-icon", ".woff2": "font/woff2", ".xml": "application/xml",
  ".webmanifest": "application/manifest+json", ".txt": "text/plain; charset=utf-8", ".pdf": "application/pdf",
  ".webp": "image/webp", ".avif": "image/avif", ".jpg": "image/jpeg", ".md": "text/markdown; charset=utf-8",
};

async function existe(p: string) {
  try { return await stat(p); } catch { return undefined; }
}

export function servir(pasta: string, porta: number, base = "") {
  const servidor = createServer(async (req, res) => {
    const url = new URL(req.url ?? "/", "http://localhost");
    let caminho = decodeURIComponent(url.pathname);
    if (base) {
      if (!caminho.startsWith(base)) { res.writeHead(404).end(); return; }
      caminho = caminho.slice(base.length) || "/";
    }
    let arquivo = normalize(join(pasta, caminho));
    if (!arquivo.startsWith(pasta)) { res.writeHead(403).end(); return; }
    const info = await existe(arquivo);
    if (info?.isDirectory()) {
      if (!url.pathname.endsWith("/")) { res.writeHead(301, { Location: url.pathname + "/" + url.search }).end(); return; }
      arquivo = join(arquivo, "index.html");
    }
    if (await existe(arquivo)) {
      res.writeHead(200, { "Content-Type": TIPOS[extname(arquivo)] ?? "application/octet-stream" });
      res.end(await readFile(arquivo));
      return;
    }
    res.writeHead(404, { "Content-Type": TIPOS[".html"] });
    res.end(await readFile(join(pasta, "404.html")).catch(() => "404"));
  });
  servidor.listen(porta);
  return servidor;
}
