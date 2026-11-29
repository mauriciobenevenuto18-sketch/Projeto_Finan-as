// =========================================================
// Tela de login: entrar, criar conta, Google e esqueci a senha
// =========================================================

import {
  auth,
  db,
  firebaseConfigurado,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  getAdditionalUserInfo,
  doc,
  setDoc,
  serverTimestamp,
} from "./firebase.js";
import { mensagemDeErro } from "./erros.js";
import { emailValido, verificarSenha, senhaForte } from "./validacao.js";

const PAGINA_APP = "app.html";

const caixaMensagem = document.getElementById("mensagem");
const formEntrar = document.getElementById("form-entrar");
const formCadastrar = document.getElementById("form-cadastrar");
const btnGoogle = document.getElementById("btn-google");
const btnEsqueci = document.getElementById("btn-esqueci");

// Evita redirecionar antes de terminar de salvar os dados do cadastro
let processando = false;

// ---------- Mensagens ----------
function mostrarMensagem(texto, tipo = "error") {
  caixaMensagem.textContent = texto;
  caixaMensagem.className = `alert alert--${tipo}`;
  caixaMensagem.hidden = false;
}

function limparMensagem() {
  caixaMensagem.hidden = true;
  document.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
}

function marcarInvalido(input, texto) {
  input.classList.add("is-invalid");
  input.focus();
  mostrarMensagem(texto);
}

function carregando(botao, ativo, textoCarregando = "Aguarde...") {
  if (ativo) {
    botao.dataset.textoOriginal = botao.innerHTML;
    botao.textContent = textoCarregando;
  } else if (botao.dataset.textoOriginal) {
    botao.innerHTML = botao.dataset.textoOriginal;
  }
  botao.disabled = ativo;
}

// ---------- Abas ----------
document.querySelectorAll(".tabs__btn").forEach((aba) => {
  aba.addEventListener("click", () => {
    const alvo = aba.dataset.tab;
    document.querySelectorAll(".tabs__btn").forEach((b) => {
      const ativa = b === aba;
      b.classList.toggle("is-active", ativa);
      b.setAttribute("aria-selected", ativa);
    });
    document.querySelectorAll("[data-panel]").forEach((painel) => {
      painel.hidden = painel.dataset.panel !== alvo;
    });
    limparMensagem();
  });
});

// ---------- Mostrar / esconder senha ----------
document.querySelectorAll("[data-toggle-senha]").forEach((botao) => {
  botao.addEventListener("click", () => {
    const input = document.getElementById(botao.dataset.toggleSenha);
    const mostrar = input.type === "password";
    input.type = mostrar ? "text" : "password";
    botao.textContent = mostrar ? "Ocultar" : "Mostrar";
    botao.setAttribute("aria-label", mostrar ? "Ocultar senha" : "Mostrar senha");
  });
});

// ---------- Requisitos da senha (atualiza enquanto digita) ----------
const inputSenhaCadastro = document.getElementById("cad-senha");
const inputConfirma = document.getElementById("cad-confirma");
const listaRequisitos = document.getElementById("requisitos-senha");
const statusConfirma = document.getElementById("confirma-status");

listaRequisitos.innerHTML = verificarSenha("")
  .map((r) => `<li data-requisito="${r.id}">${r.texto}</li>`)
  .join("");

function atualizarRequisitos() {
  verificarSenha(inputSenhaCadastro.value).forEach((r) => {
    listaRequisitos.querySelector(`[data-requisito="${r.id}"]`).classList.toggle("is-ok", r.ok);
  });
  atualizarConfirmacao();
}

function atualizarConfirmacao() {
  if (!inputConfirma.value) {
    statusConfirma.textContent = "";
    statusConfirma.className = "field__hint";
    return;
  }
  const iguais = inputConfirma.value === inputSenhaCadastro.value;
  statusConfirma.textContent = iguais ? "As senhas são iguais." : "As senhas não são iguais.";
  statusConfirma.className = `field__hint ${iguais ? "is-ok" : "is-erro"}`;
}

inputSenhaCadastro.addEventListener("input", atualizarRequisitos);
inputConfirma.addEventListener("input", atualizarConfirmacao);

// ---------- Firebase não configurado ----------
if (!firebaseConfigurado) {
  document.getElementById("aviso-config").hidden = false;
  document.querySelectorAll("form button[type=submit], #btn-google").forEach((b) => (b.disabled = true));
} else {
  iniciar();
}

function iniciar() {
  // Já está logado? Vai direto para o app.
  onAuthStateChanged(auth, (usuario) => {
    if (usuario && !processando) window.location.replace(PAGINA_APP);
  });

  // ---------- Entrar ----------
  formEntrar.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    limparMensagem();

    const email = document.getElementById("entrar-email");
    const senha = document.getElementById("entrar-senha");

    if (!emailValido(email.value.trim().toLowerCase())) return marcarInvalido(email, "Digite um e-mail válido.");
    if (!senha.value) return marcarInvalido(senha, "Digite a sua senha.");

    const botao = formEntrar.querySelector("button[type=submit]");
    carregando(botao, true, "Entrando...");
    try {
      await signInWithEmailAndPassword(auth, email.value.trim().toLowerCase(), senha.value);
      // o onAuthStateChanged faz o redirecionamento
    } catch (erro) {
      mostrarMensagem(mensagemDeErro(erro));
      carregando(botao, false);
    }
  });

  // ---------- Criar conta ----------
  formCadastrar.addEventListener("submit", async (evento) => {
    evento.preventDefault();
    limparMensagem();

    const nome = document.getElementById("cad-nome");
    const email = document.getElementById("cad-email");
    const senha = document.getElementById("cad-senha");
    const confirma = document.getElementById("cad-confirma");

    if (nome.value.trim().length < 2) return marcarInvalido(nome, "Digite o seu nome.");
    if (!emailValido(email.value.trim().toLowerCase())) return marcarInvalido(email, "Digite um e-mail válido.");
    if (!senhaForte(senha.value)) {
      return marcarInvalido(senha, "A senha ainda não cumpre todos os requisitos da lista.");
    }
    if (senha.value !== confirma.value) return marcarInvalido(confirma, "As senhas não são iguais.");

    const botao = formCadastrar.querySelector("button[type=submit]");
    carregando(botao, true, "Criando conta...");
    processando = true;
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email.value.trim().toLowerCase(), senha.value);
      await updateProfile(user, { displayName: nome.value.trim() });
      await setDoc(doc(db, "usuarios", user.uid), {
        nome: nome.value.trim(),
        email: user.email,
        criadoEm: serverTimestamp(),
      });
      window.location.replace(PAGINA_APP);
    } catch (erro) {
      processando = false;
      mostrarMensagem(mensagemDeErro(erro));
      carregando(botao, false);
    }
  });

  // ---------- Google ----------
  btnGoogle.addEventListener("click", async () => {
    limparMensagem();
    carregando(btnGoogle, true, "Abrindo o Google...");
    processando = true;
    try {
      const resultado = await signInWithPopup(auth, new GoogleAuthProvider());
      const { user } = resultado;
      const dados = { nome: user.displayName ?? "", email: user.email };
      if (getAdditionalUserInfo(resultado)?.isNewUser) dados.criadoEm = serverTimestamp();
      await setDoc(doc(db, "usuarios", user.uid), dados, { merge: true });
      window.location.replace(PAGINA_APP);
    } catch (erro) {
      processando = false;
      mostrarMensagem(mensagemDeErro(erro));
      carregando(btnGoogle, false);
    }
  });

  // ---------- Esqueci minha senha ----------
  btnEsqueci.addEventListener("click", async () => {
    limparMensagem();
    const email = document.getElementById("entrar-email");

    if (!emailValido(email.value.trim().toLowerCase())) {
      return marcarInvalido(email, "Digite o seu e-mail acima e clique de novo em \"Esqueci minha senha\".");
    }

    carregando(btnEsqueci, true, "Enviando...");
    try {
      await sendPasswordResetEmail(auth, email.value.trim().toLowerCase());
      mostrarMensagem(
        "Se existir uma conta com esse e-mail, enviamos um link para criar uma nova senha. Confira também o spam.",
        "success"
      );
    } catch (erro) {
      mostrarMensagem(mensagemDeErro(erro));
    } finally {
      carregando(btnEsqueci, false);
    }
  });
}
