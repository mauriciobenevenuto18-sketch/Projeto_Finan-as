<p align="center">
  <img src="assets/logo.svg" alt="Logo do Day&Money" width="80">
</p>

<h1 align="center">Day&Money</h1>

<p align="center">
  Aplicação web de finanças pessoais para o dia a dia e planejamento de gastos futuros.
</p>

<p align="center">
  <img src="https://img.shields.io/badge/status-em%20desenvolvimento-6c5ce7" alt="Status">
  <img src="https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white" alt="HTML5">
  <img src="https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white" alt="CSS3">
  <img src="https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black" alt="JavaScript">
  <img src="https://img.shields.io/badge/Firebase-FFCA28?logo=firebase&logoColor=black" alt="Firebase">
</p>

---

## 📌 Sobre

O **Day&Money** ajuda a organizar as finanças do dia a dia e a se preparar para os gastos que ainda vão chegar. Registre receitas e despesas, acompanhe o saldo do mês, cadastre contas a vencer, parcelas e despesas recorrentes e veja a previsão do saldo nos próximos meses. Inclui gráficos por categoria, limites de gastos e metas de economia.

Cada pessoa tem a própria conta, e os dados ficam protegidos: ninguém consegue ver as finanças de outro usuário.

## ✨ Funcionalidades

- [x] Cadastro e login com e-mail e senha
- [x] Validação de e-mail e senha forte (8+ caracteres, maiúscula, minúscula, número e caractere especial)
- [x] Login com Google
- [x] Recuperação de senha por e-mail
- [x] Página protegida: só entra quem está logado
- [x] Botão de tema claro/escuro (sol e lua) em todas as páginas
- [ ] Registrar, editar e excluir receitas e despesas
- [ ] Saldo e resumo do mês, com filtro por mês e categoria
- [ ] Instalação como app no celular (PWA)
- [ ] Contas a vencer, parcelas e despesas recorrentes
- [ ] Previsão do saldo nos próximos meses
- [ ] Gráficos por categoria e evolução mensal
- [ ] Metas de economia e limites de gastos por categoria
- [ ] Exportar dados para CSV
- [ ] Modo demonstração com dados fictícios

## 🛠️ Tecnologias

- **HTML5, CSS3 e JavaScript** (ES Modules, sem framework)
- **Firebase Authentication**: login com e-mail/senha e Google
- **Cloud Firestore**: banco de dados na nuvem
- **Firebase Hosting**: hospedagem
- **Chart.js**: gráficos (em breve)

## 📁 Estrutura

```
├── index.html            # Login e cadastro
├── app.html              # Área logada
├── assets/
│   └── logo.svg
├── css/
│   ├── style.css         # Variáveis, tema e componentes
│   ├── auth.css          # Tela de login
│   └── app.css           # Área logada
├── js/
│   ├── firebase-config.js  # Chaves do projeto Firebase
│   ├── firebase.js         # Inicialização do Firebase
│   ├── erros.js            # Mensagens de erro em português
│   ├── validacao.js        # Validação de e-mail e política de senha
│   ├── tema.js             # Botão de tema claro/escuro
│   ├── login.js            # Entrar, criar conta, Google, esqueci a senha
│   └── app.js              # Proteção da área logada
└── firestore.rules       # Regras de segurança do banco
```

## 🔒 Segurança e privacidade

- Os dados de cada usuário ficam em `usuarios/{id-do-usuário}` no Firestore.
- As regras em [`firestore.rules`](firestore.rules) só deixam cada pessoa ler e gravar os próprios dados.
- As chaves em `firebase-config.js` são públicas por natureza (identificam o projeto). Quem protege os dados são as regras do banco.

## 🚀 Como rodar localmente

1. Clone o repositório:
   ```bash
   git clone https://github.com/mauriciobenevenuto18-sketch/Projeto_Finan-as.git
   ```
2. Coloque as chaves do seu projeto Firebase em `js/firebase-config.js`.
3. No Firebase, ative **Authentication** (e-mail/senha e Google) e crie o **Firestore**. Depois, publique as regras de `firestore.rules`.
4. Abra com um servidor local, por exemplo a extensão **Live Server** do VS Code, acessando por `http://localhost:5500`.
   > Abrir o `index.html` direto com dois cliques não funciona, porque o navegador bloqueia módulos JavaScript fora de um servidor.

## 👨‍💻 Autor

**Mauricio Benevenuto Camargos Leroy**
Estudante de Sistemas de Informação na PUC Minas

[LinkedIn](https://linkedin.com/in/SEU-PERFIL) · [GitHub](https://github.com/mauriciobenevenuto18-sketch)
