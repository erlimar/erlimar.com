/**
 * Build de rascunhos (spec site/previa-de-rascunhos, design D3 de
 * processo-de-artigos): o site com os artigos em rascunho, em
 * .rascunhos/site/, com noindex em tudo e o robots.txt bloqueado. Essa pasta
 * está no .gitignore e nunca é publicada: o deploy só publica o dist/.
 *
 *   node tools/rascunhos.ts                 gera o build de rascunhos
 *   node tools/rascunhos.ts servir [porta]  serve o build (padrão: 4323)
 */
import { spawn } from "node:child_process";
import { existsSync } from "node:fs";
import { join } from "node:path";
import { RAIZ } from "./marca.ts";
import { servir as servirPasta } from "../tests/apoio/servidor.ts";

export const PASTA_RASCUNHOS = join(RAIZ, ".rascunhos");
export const SITE_RASCUNHOS = join(PASTA_RASCUNHOS, "site");
export const PORTA_PADRAO = 4323;

function rodar(comando: string, args: string[], env: Record<string, string> = {}): Promise<void> {
  return new Promise((resolve, reject) => {
    const p = spawn(comando, args, { cwd: RAIZ, stdio: "inherit", env: { ...process.env, ...env } });
    p.on("error", reject);
    p.on("exit", (codigo) => (codigo === 0 ? resolve() : reject(new Error(`${comando} ${args.join(" ")} terminou com o código ${codigo}`))));
  });
}

/** Gera o build de rascunhos e devolve a pasta gerada. */
export async function construir(): Promise<string> {
  await rodar("node", ["tools/marca.ts"]);
  await rodar("node", ["tools/previas.ts", "--rascunhos"]);
  await rodar("node", ["tools/videos.ts"]);
  await rodar("npx", ["astro", "build"], { SITE_RASCUNHOS: "1", SITE_PREVIA: "1", SITE_BASE: "" });
  return SITE_RASCUNHOS;
}

/** Serve o build de rascunhos como o GitHub Pages faria. */
export function servir(porta = PORTA_PADRAO) {
  return servirPasta(SITE_RASCUNHOS, porta);
}

if (import.meta.url === `file://${process.argv[1]}`) {
  if (process.argv[2] === "servir") {
    if (!existsSync(join(SITE_RASCUNHOS, "index.html"))) {
      console.error("O build de rascunhos não existe. Gere antes com: npm run rascunhos");
      process.exit(1);
    }
    const porta = Number(process.argv[3] ?? PORTA_PADRAO);
    servir(porta);
    console.log(`build de rascunhos em http://localhost:${porta}/ (Ctrl+C para parar)`);
  } else {
    const pasta = await construir();
    console.log(`\nbuild de rascunhos em ${pasta}\nPara ver: npm run rascunhos:servir`);
  }
}
