/**
 * Menu da navegação em telas estreitas (design D8). Enquanto aberto, marca
 * `data-camada-aberta` no <html> para que o Esc só feche o menu (design D9).
 */
const botao = document.querySelector<HTMLButtonElement>("[data-menu-botao]");
const lista = document.querySelector<HTMLElement>("[data-menu-lista]");
const estreita = matchMedia("(max-width: 39.99rem)");

if (botao && lista) {
  const raiz = document.documentElement;
  const aberto = () => botao.getAttribute("aria-expanded") === "true";
  const fechar = (devolverFoco: boolean) => {
    botao.setAttribute("aria-expanded", "false");
    lista.classList.remove("aberta");
    delete raiz.dataset["camadaAberta"];
    if (devolverFoco) botao.focus();
  };
  const abrir = () => {
    botao.setAttribute("aria-expanded", "true");
    lista.classList.add("aberta");
    raiz.dataset["camadaAberta"] = "menu";
    lista.querySelector("a")?.focus();
  };
  const sincronizar = () => {
    botao.hidden = !estreita.matches;
    if (!estreita.matches && aberto()) fechar(false);
  };
  sincronizar();
  estreita.addEventListener("change", sincronizar);
  botao.addEventListener("click", () => (aberto() ? fechar(true) : abrir()));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && aberto()) {
      e.preventDefault();
      fechar(true);
    }
  });
  document.addEventListener("click", (e) => {
    if (aberto() && !botao.contains(e.target as Node) && !lista.contains(e.target as Node)) fechar(false);
  });
}
