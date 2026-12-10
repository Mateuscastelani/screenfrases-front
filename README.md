### 2. `README.md` atualizado do Front-end (HTML, CSS e JavaScript)

```markdown
# 🎬 ScreenFrases (Front-end)

Interface web responsiva para o **ScreenFrases**, permitindo sortear citações icônicas de filmes e séries e gerenciar todo o catálogo através de um **Painel Administrativo autenticado**, integrado à API REST em Spring Boot.

🔗 **Acesse o projeto no ar:** [ScreenFrases na Vercel](https://screenfrases-front-diyzya8te-mateuscastelanis-projects.vercel.app)  
🔗 **Repositório do Back-end:** [ScreenFrases API](https://github.com/Mateuscastelani/desafio-frases-aleatorias)  
🔗 **Documentação da API (Swagger):** [Swagger UI](https://screenfrases-api.onrender.com/swagger-ui.html)

---

## 📸 Preview da Aplicação

### Página Inicial (Sorteio de Frases)
![Tela Inicial](./assets/home.png)

### Painel Administrativo (Login, Busca e CRUD)
![Painel Admin](./assets/admin.png)

---

## ✨ Funcionalidades

* **Sorteio Dinâmico:** Consome a API via `fetch` para exibir frases aleatórias com poster, título e personagem.
* **Fallback de Imagem:** Tratamento automático (`onerror`) caso o link de um poster esteja quebrado.
* **Painel Administrativo (`admin.html`):**
  * **Autenticação:** Tela de login com validação real na API (`/auth/validar`), persistência de sessão via `sessionStorage` e botão de logout.
  * **Busca em Tempo Real:** Filtro instantâneo em memória por título, personagem ou texto da frase.
  * **CRUD Completo:** Cadastro (`POST`), edição direta no formulário (`PUT`) e exclusão lógica com confirmação (`DELETE`).
  * **Feedback Visual (UX):** Spinner de carregamento durante requisições à API e notificações **toast** (sucesso/erro) no lugar de alertas nativos.
* **Design Responsivo:** Layout adaptado para desktop e dispositivos móveis.

---

## 🛠️ Tecnologias Utilizadas

* **HTML5** semântico
* **CSS3** (Flexbox, Grid, animações `@keyframes` e Media Queries)
* **JavaScript (ES6+ Modules)** com `async/await`, `Fetch API` e `sessionStorage`
* **Vercel** (hospedagem e deploy contínuo)

---

## 🚀 Como executar localmente

1. Clone o repositório:
   ```bash
   git clone [https://github.com/Mateuscastelani/screenfrases-front.git](https://github.com/Mateuscastelani/screenfrases-frontD.git)

2. Abra a pasta no VS Code.

3. Inicie com a extensão Live Server (clique em Go Live no index.html).

👨‍💻 Autor
Desenvolvido por Mateus Castelani.