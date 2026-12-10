import getDados from './getDados.js';
import { adicionarFrase, atualizarFrase, deletarFrase, validarLogin } from './gerenciarDados.js';

// Elementos de Login e Navegação
const loginSection = document.getElementById('login-section');
const painelConteudo = document.getElementById('painel-conteudo');
const formLogin = document.getElementById('form-login');
const btnSair = document.getElementById('btn-sair');

// Elementos do Painel (Formulário, Tabela e UX)
const formFrase = document.getElementById('form-frase');
const btnSalvar = formFrase.querySelector('.btn-salvar');
const tabelaCorpo = document.getElementById('tabela-corpo');
const campoBusca = document.getElementById('campo-busca');
const spinner = document.getElementById('spinner');
const toastContainer = document.getElementById('toast-container');

// Estado da tela
let todasAsFrases = []; // Cache em memória para a busca instantânea
let idEmEdicao = null;  // Guarda o ID quando o usuário clica em "Editar"

// ========================
// 1. NOTIFICAÇÕES (TOAST)
// ========================
function mostrarToast(mensagem, tipo = 'sucesso') {
    const toast = document.createElement('div');
    toast.className = `toast ${tipo}`;
    toast.textContent = mensagem;

    toastContainer.appendChild(toast);

    setTimeout(() => toast.classList.add('visivel'), 10);

    setTimeout(() => {
        toast.classList.remove('visivel');
        setTimeout(() => toast.remove(), 300);
    }, 3500);
}

// ========================
// 2. AUTENTICAÇÃO
// ========================
function exibirPainel() {
    loginSection.style.display = 'none';
    painelConteudo.style.display = 'block';
    btnSair.style.display = 'inline-block';
    carregarTabela(); // Agora sim CHAMA a função que busca os dados
}

if (sessionStorage.getItem('authToken')) {
    exibirPainel();
}

formLogin.addEventListener('submit', async (event) => {
    event.preventDefault();
    const usuario = document.getElementById('login-usuario').value.trim();
    const senha = document.getElementById('login-senha').value;

    const token = btoa(`${usuario}:${senha}`);

    try {
        const loginValido = await validarLogin(token);

        if (loginValido) {
            sessionStorage.setItem('authToken', token);
            formLogin.reset();
            mostrarToast('Login realizado com sucesso!', 'sucesso');
            exibirPainel();
        } else {
            mostrarToast('Usuário ou senha inválidos!', 'erro');
        }
    } catch (error) {
        mostrarToast('Erro ao conectar com a API.', 'erro');
    }
});

btnSair.addEventListener('click', () => {
    sessionStorage.removeItem('authToken');
    window.location.reload();
});

// ========================
// 3. TABELA E BUSCA
// ========================
async function carregarTabela() {
    spinner.style.display = 'flex';
    tabelaCorpo.innerHTML = '';

    try {
        const dados = await getDados('/series/frases/todas');
        todasAsFrases = dados;
        renderizarTabela(todasAsFrases);
    } catch (error) {
        mostrarToast('Erro ao carregar as frases da API.', 'erro');
    } finally {
        spinner.style.display = 'none';
    }
}

function renderizarTabela(listaFrases) {
    tabelaCorpo.innerHTML = '';

    if (listaFrases.length === 0) {
        tabelaCorpo.innerHTML = '<tr><td colspan="4" style="text-align:center;">Nenhuma frase encontrada.</td></tr>';
        return;
    }

    listaFrases.forEach(frase => {
        const tr = document.createElement('tr');
        tr.innerHTML = `
            <td>${frase.id}</td>
            <td>${frase.titulo}</td>
            <td>${frase.personagem}</td>
            <td>
                <button class="btn-editar">Editar</button>
                <button class="btn-excluir">Excluir</button>
            </td>
        `;

        tr.querySelector('.btn-editar').addEventListener('click', () => preencherFormularioParaEdicao(frase));
        tr.querySelector('.btn-excluir').addEventListener('click', () => excluirFrase(frase.id));

        tabelaCorpo.appendChild(tr);
    });
}

campoBusca.addEventListener('input', (event) => {
    const termo = event.target.value.toLowerCase().trim();

    const frasesFiltradas = todasAsFrases.filter(item =>
        item.titulo.toLowerCase().includes(termo) ||
        item.personagem.toLowerCase().includes(termo) ||
        item.frase.toLowerCase().includes(termo)
    );

    renderizarTabela(frasesFiltradas);
});

// ========================
// 4. CRUD (CRIAR, EDITAR E EXCLUIR)
// ========================
formFrase.addEventListener('submit', async (event) => {
    event.preventDefault();

    const dadosFrase = {
        titulo: document.getElementById('titulo').value.trim(),
        frase: document.getElementById('frase').value.trim(),
        personagem: document.getElementById('personagem').value.trim(),
        poster: document.getElementById('poster').value.trim()
    };

    try {
        if (idEmEdicao) {
            await atualizarFrase(idEmEdicao, dadosFrase);
            mostrarToast('Frase atualizada com sucesso!', 'sucesso');
            idEmEdicao = null;
            btnSalvar.textContent = 'Salvar Frase';
        } else {
            await adicionarFrase(dadosFrase);
            mostrarToast('Frase cadastrada com sucesso!', 'sucesso');
        }

        formFrase.reset();
        carregarTabela();
    } catch (error) {
        mostrarToast('Erro ao salvar a frase. Verifique os campos.', 'erro');
    }
});

function preencherFormularioParaEdicao(frase) {
    document.getElementById('titulo').value = frase.titulo;
    document.getElementById('frase').value = frase.frase;
    document.getElementById('personagem').value = frase.personagem;
    document.getElementById('poster').value = frase.poster;

    idEmEdicao = frase.id;
    btnSalvar.textContent = 'Atualizar Frase';

    // Rola a página suavemente até o formulário
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

async function excluirFrase(id) {
    const confirmou = confirm('Tem certeza que deseja excluir esta frase?');
    if (!confirmou) return;

    try {
        await deletarFrase(id);
        mostrarToast('Frase removida com sucesso!', 'sucesso');
        carregarTabela();
    } catch (error) {
        mostrarToast('Erro ao excluir a frase.', 'erro');
    }
}