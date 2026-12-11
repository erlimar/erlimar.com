/**
 * Cópia mínima do projeto numa pasta temporária, para testes que precisam
 * rodar o Astro com conteúdo de teste sem tocar no repositório.
 */
import { execFile } from "node:child_process";
import { cp, mkdir, mkdtemp, rm, symlink, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { promisify } from "node:util";
import { RAIZ } from "../../tools/marca.ts";

const exec = promisify(execFile);

export type Copia = { pasta: string; rodar: (...args: string[]) => Promise<{ ok: boolean; saida: string }>; apagar: () => Promise<void> };

export async function copiaDoProjeto(arquivos: Record<string, string>, comConteudo = false): Promise<Copia> {
  const pasta = await mkdtemp(join(tmpdir(), "erlimar-"));
  for (const f of ["astro.config.mjs", "tsconfig.json", "package.json"]) await cp(join(RAIZ, f), join(pasta, f));
  await cp(join(RAIZ, "src"), join(pasta, "src"), {
    recursive: true,
    filter: (origem) => comConteudo || !origem.startsWith(join(RAIZ, "src/content/")),
  });
  await mkdir(join(pasta, "src/content"), { recursive: true });
  await cp(join(RAIZ, "public"), join(pasta, "public"), { recursive: true });
  await symlink(join(RAIZ, "node_modules"), join(pasta, "node_modules"));
  await symlink(join(RAIZ, "brand"), join(pasta, "brand"));
  for (const [rel, conteudo] of Object.entries(arquivos)) {
    await mkdir(dirname(join(pasta, rel)), { recursive: true });
    await writeFile(join(pasta, rel), conteudo);
  }
  return {
    pasta,
    async rodar(...args) {
      try {
        const r = await exec("npx", ["astro", ...args], { cwd: pasta, env: { ...process.env, SITE_BASE: "", SITE_PREVIA: "", SITE_RASCUNHOS: "", FORCE_COLOR: "0", NO_COLOR: "1" } });
        return { ok: true, saida: r.stdout + r.stderr };
      } catch (e) {
        const err = e as { stdout?: string; stderr?: string };
        return { ok: false, saida: (err.stdout ?? "") + (err.stderr ?? "") };
      }
    },
    apagar: () => rm(pasta, { recursive: true, force: true }),
  };
}

export const fm = (campos: Record<string, unknown>, corpo = "Texto.") =>
  `---\n${Object.entries(campos)
    .map(([k, v]) => `${k}: ${typeof v === "object" ? JSON.stringify(v) : v}`)
    .join("\n")}\n---\n\n${corpo}\n`;
