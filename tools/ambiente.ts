/**
 * Confere se a máquina tem os pré-requisitos da lista única
 * (tools/ambiente/requisitos.ts), sem instalar nem alterar nada.
 *
 *   npm run ambiente                     confere os três papéis
 *   npm run ambiente -- --papel site     só o site (o resto vira aviso)
 *
 * Termina com erro só quando falta um item obrigatório do papel conferido.
 */
import { execFileSync } from "node:child_process";
import { accessSync, constants, existsSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { delimiter, join } from "node:path";
import { RAIZ } from "./marca.ts";
import { PAPEIS, REQUISITOS, comoInstalar, type Papel, type Requisito } from "./ambiente/requisitos.ts";

/** O que a detecção encontrou. `problema` explica por que um item presente não serve (versão). */
export type Detectado = { presente: boolean; versao?: string; problema?: string };
export type Detectar = (r: Requisito) => Promise<Detectado>;

export type Nivel = "ok" | "erro" | "aviso";
export type Linha = { requisito: Requisito; detectado: Detectado; nivel: Nivel; papeis: Papel[] };
export type Relatorio = { papeis: Papel[]; linhas: Linha[]; faltas: Record<Papel, string[]>; erro: boolean };

/** Compara versões numéricas separadas por ponto: negativo se a < b. */
export function compararVersoes(a: string, b: string): number {
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const d = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (d !== 0) return d;
  }
  return 0;
}

function noPath(comando: string): boolean {
  return (process.env["PATH"] ?? "").split(delimiter).some((pasta) => {
    try {
      accessSync(join(pasta, comando), constants.X_OK);
      return true;
    } catch {
      return false;
    }
  });
}

/** Detecção real, na máquina. */
export function detectorReal(raiz = RAIZ): Detectar {
  return async (r) => {
    const d = r.deteccao;
    if (d.tipo === "node") {
      const esperado = readFileSync(join(raiz, ".nvmrc"), "utf8").trim().replace(/^v/, "").split(".")[0]!;
      const versao = process.versions.node;
      const major = versao.split(".")[0];
      return major === esperado
        ? { presente: true, versao }
        : { presente: true, versao, problema: `o .nvmrc pede o Node ${esperado}` };
    }
    if (d.tipo === "arquivo") return { presente: existsSync(join(raiz, d.caminho)) };
    if (d.tipo === "chromium") {
      try {
        const exigir = createRequire(join(raiz, d.pasta, "package.json"));
        const mod = exigir(d.pacote) as { chromium: { executablePath(): string } };
        const exe = mod.chromium.executablePath();
        return existsSync(exe) ? { presente: true } : { presente: false, problema: "Chromium não baixado" };
      } catch {
        return { presente: false, problema: `pacote ${d.pacote} não instalado em ${d.pasta}` };
      }
    }
    if (!noPath(d.comando)) return { presente: false };
    if (!d.versao) return { presente: true };
    let saida = "";
    try {
      saida = execFileSync(d.comando, d.versao.args, { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
    } catch (e) {
      saida = String((e as { stdout?: string }).stdout ?? "");
    }
    const versao = d.versao.padrao.exec(saida)?.[1];
    if (!versao) return { presente: true, problema: "não foi possível ler a versão" };
    return compararVersoes(versao, d.versao.minima) < 0
      ? { presente: true, versao, problema: `precisa da versão ${d.versao.minima} ou maior` }
      : { presente: true, versao };
  };
}

/** Confere a lista para os papéis pedidos (todos, por padrão). */
export async function conferir(
  opcoes: { papel?: Papel; detectar?: Detectar; requisitos?: readonly Requisito[] } = {},
): Promise<Relatorio> {
  const papeis = opcoes.papel ? [opcoes.papel] : [...PAPEIS];
  const detectar = opcoes.detectar ?? detectorReal();
  const requisitos = opcoes.requisitos ?? REQUISITOS;
  const faltas = Object.fromEntries(PAPEIS.map((p) => [p, [] as string[]])) as Record<Papel, string[]>;
  const linhas: Linha[] = [];
  for (const r of requisitos) {
    const detectado = await detectar(r);
    const doItem = PAPEIS.filter((p) => r.papeis[p]);
    const ok = detectado.presente && !detectado.problema;
    let nivel: Nivel = "ok";
    if (!ok) {
      const obrigatorio = papeis.some((p) => r.papeis[p] === "obrigatório");
      nivel = obrigatorio ? "erro" : "aviso";
      for (const p of papeis) if (r.papeis[p] === "obrigatório") faltas[p].push(r.nome);
    }
    linhas.push({ requisito: r, detectado, nivel, papeis: doItem });
  }
  return { papeis, linhas, faltas, erro: linhas.some((l) => l.nivel === "erro") };
}

const ROTULO: Record<Nivel, string> = { ok: "ok   ", erro: "FALTA", aviso: "aviso" };

/** Texto do relatório para o terminal. */
export function formatar(rel: Relatorio): string {
  const saida = [`Ambiente de trabalho: ${rel.papeis.join(", ")}`, ""];
  for (const l of rel.linhas) {
    const { requisito: r, detectado: d } = l;
    const versao = d.versao ? ` ${d.versao}` : "";
    const marcas = l.papeis.map((p) => (r.papeis[p] === "recomendado" ? `${p}, recomendado` : p));
    const fora = l.papeis.some((p) => rel.papeis.includes(p)) ? "" : ", outro papel";
    saida.push(`  ${ROTULO[l.nivel]}  ${r.nome}${versao}  [${marcas.join("; ")}${fora}]`);
    if (l.nivel !== "ok") {
      if (d.problema) saida.push(`         ${d.problema}`);
      saida.push(`         para quê: ${r.motivo}`);
      saida.push(`         instale: ${comoInstalar(r)}`);
    }
  }
  saida.push("", "Resumo por papel");
  for (const p of rel.papeis) {
    const f = rel.faltas[p];
    saida.push(`  ${p.padEnd(7)} ${f.length ? `falta: ${f.join(", ")}` : "pronto"}`);
  }
  const avisos = rel.linhas.filter((l) => l.nivel === "aviso").length;
  if (avisos) saida.push("", `${avisos} aviso(s): itens recomendados ou de outro papel; não impedem o trabalho.`);
  return saida.join("\n");
}

/** Lê `--papel x` ou `--papel=x`. Lança erro para papel desconhecido. */
export function lerPapel(args: string[]): Papel | undefined {
  const i = args.findIndex((a) => a === "--papel" || a.startsWith("--papel="));
  if (i < 0) return undefined;
  const valor = args[i]!.includes("=") ? args[i]!.split("=")[1] : args[i + 1];
  if (!PAPEIS.includes(valor as Papel)) throw new Error(`papel desconhecido: ${valor ?? "(vazio)"}; use ${PAPEIS.join(", ")}`);
  return valor as Papel;
}

if (import.meta.url === `file://${process.argv[1]}`) {
  let papel: Papel | undefined;
  try {
    papel = lerPapel(process.argv.slice(2));
  } catch (e) {
    console.error(`ambiente: ${(e as Error).message}`);
    process.exit(2);
  }
  const rel = await conferir(papel ? { papel } : {});
  console.log(formatar(rel));
  if (rel.erro) process.exitCode = 1;
}
