// =========================================================
// Traduz os códigos de erro do Firebase para mensagens claras
// =========================================================

const MENSAGENS = {
  "auth/invalid-credential": "E-mail ou senha incorretos.",
  "auth/wrong-password": "E-mail ou senha incorretos.",
  "auth/user-not-found": "E-mail ou senha incorretos.",
  "auth/invalid-email": "Esse e-mail não parece válido.",
  "auth/missing-email": "Digite o seu e-mail.",
  "auth/missing-password": "Digite a sua senha.",
  "auth/email-already-in-use": "Já existe uma conta com esse e-mail. Tente entrar.",
  "auth/weak-password": "Senha fraca. Use 8+ caracteres com maiúscula, minúscula, número e caractere especial.",
  "auth/password-does-not-meet-requirements": "Senha fraca. Use 8+ caracteres com maiúscula, minúscula, número e caractere especial.",
  "auth/too-many-requests": "Muitas tentativas seguidas. Espere um pouco e tente de novo.",
  "auth/network-request-failed": "Sem conexão com a internet. Verifique e tente de novo.",
  "auth/popup-closed-by-user": "A janela do Google foi fechada antes de terminar.",
  "auth/cancelled-popup-request": "A janela do Google foi fechada antes de terminar.",
  "auth/popup-blocked": "O navegador bloqueou a janela do Google. Libere os pop-ups e tente de novo.",
  "auth/unauthorized-domain": "Este endereço não está autorizado no Firebase (Authentication → Configurações → Domínios autorizados).",
  "auth/operation-not-allowed": "Esse tipo de login não está ativado no Firebase.",
  "permission-denied": "Sem permissão para salvar os dados. Confira as regras do Firestore.",
};

export function mensagemDeErro(erro) {
  console.error(erro);
  return MENSAGENS[erro?.code] ?? "Algo deu errado. Tente novamente.";
}
