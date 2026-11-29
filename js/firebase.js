// =========================================================
// Inicializa o Firebase e reexporta as funções usadas no app.
// A versão do SDK fica só aqui: para atualizar, troque SDK.
// =========================================================

import { firebaseConfig } from "./firebase-config.js";

const SDK = "https://www.gstatic.com/firebasejs/13.4.0";

const { initializeApp } = await import(`${SDK}/firebase-app.js`);
const authSdk = await import(`${SDK}/firebase-auth.js`);
const firestoreSdk = await import(`${SDK}/firebase-firestore.js`);

// true quando o firebase-config.js já foi preenchido
export const firebaseConfigurado = Object.values(firebaseConfig).every(
  (valor) => valor && !String(valor).startsWith("COLE_")
);

export let auth = null;
export let db = null;

if (firebaseConfigurado) {
  const app = initializeApp(firebaseConfig);
  auth = authSdk.getAuth(app);
  auth.languageCode = "pt"; // e-mails do Firebase (ex.: redefinir senha) em português
  db = firestoreSdk.getFirestore(app);
}

// Autenticação
export const {
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  updateProfile,
  signInWithPopup,
  GoogleAuthProvider,
  getAdditionalUserInfo,
  signOut,
} = authSdk;

// Banco de dados
export const { doc, setDoc, serverTimestamp } = firestoreSdk;
