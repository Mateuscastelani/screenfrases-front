// URL base da sua API no Render
const baseURL = 'https://screenfrases-api.onrender.com';

function getAuthHeaders() {
    const token = sessionStorage.getItem('authToken');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Basic ${token}`
    };
}

function verificarResposta(response) {
    if (response.status === 401) {
        sessionStorage.removeItem('authToken');
        alert('Usuário ou senha inválidos. Faça login novamente.');
        window.location.reload();
        throw new Error('Não autorizado (401)');
    }
    if (!response.ok) {
        throw new Error(`Erro na requisição: ${response.status}`);
    }
    return response;
}

export async function adicionarFrase(dados) {
    const response = await fetch(`${baseURL}/series/frases`, {
        method: 'POST',
        headers: getAuthHeaders(),
        body: JSON.stringify(dados)
    });
    verificarResposta(response);
    return response.json();
}

export async function atualizarFrase(id, dados) {
    const response = await fetch(`${baseURL}/series/frases/${id}`, {
        method: 'PUT',
        headers: getAuthHeaders(),
        body: JSON.stringify(dados)
    });
    verificarResposta(response);
    return response.json();
}

export async function deletarFrase(id) {
    const response = await fetch(`${baseURL}/series/frases/${id}`, {
        method: 'DELETE',
        headers: getAuthHeaders()
    });
    verificarResposta(response);
}

export async function validarLogin(token) {
    const response = await fetch(`${baseURL}/auth/validar`, {
        method: 'GET',
        headers: {
            'Authorization': `Basic ${token}`
        }
    });
    return response.ok; // Retorna true se for 200 OK, false se for 401
}