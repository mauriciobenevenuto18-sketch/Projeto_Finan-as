// =========================================================
// Área logada: protege a página e mostra os dados do usuário
// =========================================================

import { auth, firebaseConfigurado, onAuthStateChanged, signOut } from "./firebase.js";

const PAGINA_LOGIN = "index.html";

if (!firebaseConfigurado) {
  window.location.replace(PAGINA_LOGIN);
} else {
  // Só mostra a página se tiver alguém logado
  onAuthStateChanged(auth, (usuario) => {
    if (!usuario) {
      window.location.replace(PAGINA_LOGIN);
      return;
    }

    const primeiroNome = (usuario.displayName || usuario.email.split("@")[0]).split(" ")[0];
    document.getElementById("nome-usuario").textContent = primeiroNome;
    document.getElementById("data-hoje").textContent = new Date().toLocaleDateString("pt-BR", {
      weekday: "long",
      day: "numeric",
      month: "long",
    });

    document.getElementById("carregando").hidden = true;
    document.getElementById("conteudo").hidden = false;
  });

  document.getElementById("btn-sair").addEventListener("click", async () => {
    await signOut(auth);
    window.location.replace(PAGINA_LOGIN);
  });
}
