// =========================================================
// Validação de e-mail e da política de senha
// =========================================================

// E-mail: parte antes do @, domínio com pelo menos um ponto
// e terminação com 2+ letras (ex.: nome@gmail.com, nome@empresa.com.br)
const REGEX_EMAIL =
  /^[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+(?:\.[a-zA-Z0-9!#$%&'*+/=?^_`{|}~-]+)*@(?:[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?\.)+[a-zA-Z]{2,}$/;

export function emailValido(email) {
  const valor = String(email).trim();
  return valor.length <= 254 && REGEX_EMAIL.test(valor);
}

// Política de senha (a mesma lista aparece na tela de cadastro)
export const REQUISITOS_SENHA = [
  { id: "tamanho", texto: "Pelo menos 8 caracteres", teste: (s) => s.length >= 8 },
  { id: "maiuscula", texto: "Uma letra maiúscula", teste: (s) => /[A-Z]/.test(s) },
  { id: "minuscula", texto: "Uma letra minúscula", teste: (s) => /[a-z]/.test(s) },
  { id: "numero", texto: "Um número", teste: (s) => /[0-9]/.test(s) },
  { id: "especial", texto: "Um caractere especial (!@#$%&*...)", teste: (s) => /[^A-Za-z0-9\s]/.test(s) },
  { id: "espaco", texto: "Sem espaços", teste: (s) => s.length > 0 && !/\s/.test(s) },
];

// Lista de requisitos com true/false para cada um
export function verificarSenha(senha) {
  return REQUISITOS_SENHA.map((r) => ({ ...r, ok: r.teste(senha) }));
}

export function senhaForte(senha) {
  return REQUISITOS_SENHA.every((r) => r.teste(senha));
}
