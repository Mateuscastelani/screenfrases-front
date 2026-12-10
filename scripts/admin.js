import { adicionarFrase, atualizarFrase, deletarFrase, validarLogin } from './gerenciarDados.js';

const loginSection = document.getElementById('login-section');
const painelConteudo = document.getElementById('painel-conteudo');
const formLogin = document.getElementById('form-login');
const btnSair = document.getElementById('btn-sair');

function exibirPainel() {
    loginSection.style.display = 'none';
    painelConteudo.style.display = 'block';
    btnSair.style.display = 'inline-block';
    carregarTabela();
}

// Verifica se já está logado nesta aba
if (sessionStorage.getItem('authToken')) {
    exibirPainel();
}

// Evento de Login com validação real na API
formLogin.addEventListener('submit', async (event) => {
    event.preventDefault();
    const usuario = document.getElementById('login-usuario').value.trim();
    const senha = document.getElementById('login-senha').value;

    const token = btoa(`${usuario}:${senha}`);
    const loginValido = await validarLogin(token);

    if (loginValido) {
        sessionStorage.setItem('authToken', token);
        formLogin.reset();
        exibirPainel();
    } else {
        alert('Usuário ou senha inválidos!');
    }
});

// Evento de Logout
btnSair.addEventListener('click', () => {
    sessionStorage.removeItem('authToken');
    window.location.reload();
});

