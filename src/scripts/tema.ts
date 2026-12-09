/**
 * Botão de tema (design D4). O tema inicial já foi aplicado pelo script
 * inline do <head>; aqui só tratamos a troca e a persistência.
 */
type Tema = "claro" | "escuro";
const raiz = document.documentElement;

function atual(): Tema {
  return raiz.dataset["tema"] === "escuro" ? "escuro" : "claro";
}

function aplicar(tema: Tema): void {
  raiz.dataset["tema"] = tema;
  const fundo = getComputedStyle(raiz).getPropertyValue("--cor-fundo").trim();
  for (const meta of document.querySelectorAll<HTMLMetaElement>('meta[name="theme-color"]')) meta.content = fundo;
  for (const botao of document.querySelectorAll<HTMLButtonElement>("[data-botao-tema]")) {
    const outro = tema === "escuro" ? "claro" : "escuro";
    const texto = `Tema ${tema}. Usar tema ${outro}`;
    botao.querySelector("[data-rotulo-tema]")!.textContent = texto;
    botao.title = `Usar tema ${outro}`;
  }
}

for (const botao of document.querySelectorAll<HTMLButtonElement>("[data-botao-tema]")) {
  botao.hidden = false;
  botao.addEventListener("click", () => {
    const novo: Tema = atual() === "escuro" ? "claro" : "escuro";
    try {
      localStorage.setItem("tema", novo);
    } catch {
      /* armazenamento indisponível: a escolha vale só nesta página */
    }
    aplicar(novo);
  });
}
aplicar(atual());
