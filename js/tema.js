// =========================================================
// Tema claro / escuro (botão sol e lua no topo de todas as páginas)
// O site sempre abre no modo claro.
// =========================================================

(() => {
  const raiz = document.documentElement;
  const metaCor = document.querySelector('meta[name="theme-color"]');
  const COR_BARRA = { light: "#f5f6fb", dark: "#0f1222" }; // cor da barra do navegador no celular

  function aplicarTema(tema) {
    const escuro = tema === "dark";
    raiz.dataset.theme = tema;
    if (metaCor) metaCor.content = COR_BARRA[tema];

    document.querySelectorAll("[data-tema-toggle]").forEach((botao) => {
      const rotulo = escuro ? "Ativar modo claro" : "Ativar modo escuro";
      botao.setAttribute("aria-pressed", String(escuro));
      botao.setAttribute("aria-label", rotulo);
      botao.title = rotulo;
    });
  }

  aplicarTema("light");

  document.addEventListener("click", (evento) => {
    if (evento.target.closest("[data-tema-toggle]")) {
      aplicarTema(raiz.dataset.theme === "dark" ? "light" : "dark");
    }
  });
})();
