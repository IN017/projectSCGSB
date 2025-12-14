document.addEventListener("DOMContentLoaded", async () => {
  const menu = document.getElementById("menuLinks");
  const nextArrow = document.getElementById("nextArrow"); // seta opcional

  if (!menu) return;

  const token = localStorage.getItem("token");
  const clienteStorage = JSON.parse(localStorage.getItem("cliente") || "{}");

  
  // FUNÇÃO AUXILIAR: ESCAPAR HTML
  
  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#039;");
  }

  
  // FUNÇÃO AUXILIAR: MOSTRAR LOGIN
  
  function mostrarLogin() {
    menu.innerHTML = `
      <a href="login.html"
        class="hidden md:inline-block bg-blue-600 text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
        Login
      </a>
    `;
    if (nextArrow) nextArrow.classList.add("hidden");
  }

  
  // FUNÇÃO AUXILIAR: LOGOUT
  
  function logout() {
    localStorage.removeItem("token");
    localStorage.removeItem("cliente");
    window.location.href = "login.html";
  }

  
  // FUNÇÃO AUXILIAR: CONFIGURAR DROPDOWN DO USUÁRIO
  
  function configurarMenuDropdown() {
    const userMenuBtn = document.getElementById("userMenuBtn");
    const userMenu = document.getElementById("userMenu");

    userMenuBtn.addEventListener("click", (ev) => {
      ev.stopPropagation();
      userMenu.classList.toggle("hidden");
    });

    window.addEventListener("click", (e) => {
      if (!userMenuBtn.contains(e.target) && !userMenu.contains(e.target)) {
        userMenu.classList.add("hidden");
      }
    });

    document.getElementById("logoutBtn").addEventListener("click", logout);
  }

  
  // LÓGICA PRINCIPAL
  
  if (!token || !clienteStorage.id) {
    mostrarLogin();
  } else {
    const clienteId = clienteStorage.id;
    const API_URL = `http://localhost:3000/api/private/cliente/${clienteId}`;

    try {
      //  Busca DADOS REAIS do cliente pela API
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) {
        if (res.status === 401 || res.status === 403) {
          logout();
          return;
        }
        mostrarLogin();
        return;
      }

      const data = await res.json();
      const cliente = {
        nome: data.nome || "",
        sobrenome: data.sobrenome || ""
      };

      // Monta menu corretamente com nome + sobrenome
      menu.innerHTML = `
        <div class="relative">
          <button id="userMenuBtn"
            class="bg-blue-600 text-white px-4 py-2 rounded-lg font-semibold hover:bg-blue-700 transition">
            <i class="fa fa-user mr-2"></i>
            <span>${escapeHtml(cliente.nome)} ${escapeHtml(cliente.sobrenome)}</span>
            <i class="fa fa-caret-down ml-2"></i>
          </button>

          <div id="userMenu" class="hidden absolute right-0 mt-2 w-48 bg-white shadow-lg rounded-lg border">
            <a href="perfil.html" class="block px-4 py-2 text-gray-700 hover:bg-gray-100">Perfil</a>
            <button id="logoutBtn"
              class="w-full text-left px-4 py-2 text-red-600 hover:bg-red-100">Sair</button>
          </div>
        </div>
      `;

      if (nextArrow) nextArrow.classList.remove("hidden");
      configurarMenuDropdown();

    } catch (err) {
      console.error("Erro ao carregar cliente:", err);
      mostrarLogin();
    }
  }

  
// ATUALIZAR BOTÃO LOGIN DO MOBILE MENU

const mobileLoginBtn = document.querySelector("#mobileMenu a[href='../html/login.html']");
if (mobileLoginBtn) {
  if (token && clienteStorage.id) {
    // Está logado mantém botão, só muda texto e ação
    mobileLoginBtn.textContent = "Sair";
    mobileLoginBtn.href = "#"; // não navega

    // Remove classes de login e adiciona apenas cores de logout se quiser destaque
    mobileLoginBtn.classList.remove("bg-blue-600", "hover:bg-blue-700", "text-white");
    mobileLoginBtn.classList.add("bg-red-600", "hover:bg-red-700", "text-white");

    mobileLoginBtn.addEventListener("click", () => {
      localStorage.removeItem("token");
      localStorage.removeItem("cliente");
      window.location.reload(); // recarrega a página
    });
  } else {
    // Não logado mantém botão Login normal
    mobileLoginBtn.textContent = "Login";
    mobileLoginBtn.href = "../html/login.html";
    mobileLoginBtn.classList.remove("bg-red-600", "hover:bg-red-700");
    mobileLoginBtn.classList.add("bg-blue-600", "hover:bg-blue-700", "text-white");
  }
}
});