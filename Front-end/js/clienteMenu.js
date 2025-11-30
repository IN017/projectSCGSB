// clienteMenu.js — versão robusta e segura
document.addEventListener("DOMContentLoaded", async () => {
    try {
      const menu = document.getElementById("menuLinks");
  
      // Se o elemento não existir, sai silenciosamente (não quebra página)
      if (!menu) return;
  
      const token = localStorage.getItem("token");
  
      // Se não está logado → mostrar Login
      if (!token) {
        menu.innerHTML = `
          <a href="login.html"
            class="hidden md:inline-block bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
            Login
          </a>
        `;
        return;
      }
  
      // Lê cliente do storage (pode ser null)
      let cliente = null;
      try {
        const raw = localStorage.getItem("cliente");
        if (raw) cliente = JSON.parse(raw);
      } catch (e) {
        // se parsing falhar, apenas ignora — vamos buscar à API
        cliente = null;
      }
  
      // Se não existe cliente no storage (ou está incompleto), busca na API
      if (!cliente || !cliente.nome) {
        try {
          const res = await fetch("http://localhost:3000/api/private/cliente", {
            headers: { Authorization: `Bearer ${token}` }
          });
  
          if (!res.ok) {
            // Se a API responder 401/403 -> token inválido -> faz logout
            if (res.status === 401 || res.status === 403) {
              localStorage.removeItem("token");
              localStorage.removeItem("cliente");
              // redireciona para login (opcional) ou recarrega para atualizar menu
              return window.location.href = "login.html";
            }
            // Se outro erro, não apaga token: apenas mostra Login (silencioso)
            menu.innerHTML = `
              <a href="login.html"
                class="hidden md:inline-block bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
                Login
              </a>
            `;
            return;
          }
  
          const data = await res.json();
          // garante que cliente é um objecto com nome/sobrenome
          cliente = {
            nome: data.nome || data.name || "",
            sobrenome: data.sobrenome || data.surname || ""
          };
          localStorage.setItem("cliente", JSON.stringify(cliente));
        } catch (err) {
          // Falha de rede ou outro tipo — não apagar token, apenas exibir login
          console.warn("Erro ao buscar dados do cliente (rede/API). Não vamos apagar token.", err);
          menu.innerHTML = `
            <a href="login.html"
              class="hidden md:inline-block bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
              Login
            </a>
          `;
          return;
        }
      }
  
      // Com cliente válido, monta o menu com nome e dropdown
      menu.innerHTML = `
        <div class="relative">
          <button id="userMenuBtn"
            class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
            <i class="fa fa-user mr-2"></i>
            <span id="menuUserName">${escapeHtml(cliente.nome)} ${escapeHtml(cliente.sobrenome)}</span>
            <i class="fa fa-caret-down ml-2"></i>
          </button>
  
          <div id="userMenu" class="hidden absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg border">
            <a href="perfil.html" class="block px-4 py-2 text-gray-700 hover:bg-gray-100">Perfil</a>
            <button id="logoutBtn" class="w-full text-left px-4 py-2 text-red-600 hover:bg-red-100">Sair</button>
          </div>
        </div>
      `;
  
      const userMenuBtn = document.getElementById("userMenuBtn");
      const userMenu = document.getElementById("userMenu");
      // toggle dropdown
      userMenuBtn.addEventListener("click", (ev) => {
        ev.stopPropagation();
        userMenu.classList.toggle("hidden");
      });
      // fechar ao clicar fora
      window.addEventListener("click", (e) => {
        if (!userMenuBtn.contains(e.target) && !userMenu.contains(e.target)) {
          userMenu.classList.add("hidden");
        }
      });
      // logout
      document.getElementById("logoutBtn").addEventListener("click", () => {
        localStorage.removeItem("token");
        localStorage.removeItem("cliente");
        window.location.href = "login.html";
      });
  
    } catch (fatal) {
      // fallback seguro: não quebrar a página
      console.error("clienteMenu.js falhou:", fatal);
    }
  
    // pequena função pra escapar texto antes de injetar no DOM
    function escapeHtml(str) {
      if (!str) return "";
      return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
    }
  });