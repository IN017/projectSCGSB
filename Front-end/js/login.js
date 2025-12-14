document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const toast = criarToast();
  const senhaInput = document.getElementById("loginSenha");
  const toggleSenha = document.getElementById("toggleLoginSenha");

  // Mostrar/Ocultar senha
  toggleSenha.addEventListener("click", () => {
    const icon = toggleSenha.querySelector("i");
    if (senhaInput.type === "password") {
      senhaInput.type = "text";
      icon.classList.remove("fa-eye");
      icon.classList.add("fa-eye-slash");
    } else {
      senhaInput.type = "password";
      icon.classList.remove("fa-eye-slash");
      icon.classList.add("fa-eye");
    }
  });

  // Submissão do formulário
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = form.querySelector('input[type="email"]').value;
    const senha = senhaInput.value;
    const role = document.querySelector('input[name="role"]:checked').value;

    let url, redirectPage;
    if (role === "admin") {
      url = "http://localhost:3000/api/public/admin/login";
      redirectPage = "admin.html";
    } else {
      url = "http://localhost:3000/api/public/cliente/login";
      redirectPage = "index.html";
    }

    try {
      const resposta = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, senha })
      });

      const dados = await resposta.json();
      if (!resposta.ok) throw new Error(dados.erro || "Credenciais inválidas");

      localStorage.setItem("token", dados.token);
      if (role === "admin") localStorage.setItem("admin", JSON.stringify(dados.administrador));
      else localStorage.setItem("cliente", JSON.stringify(dados.cliente));

      toast.show("Login realizado com sucesso!", "success");

      const paginaDestino = localStorage.getItem("paginaDestino") || redirectPage;
      localStorage.removeItem("paginaDestino");
      setTimeout(() => window.location.replace(paginaDestino), 1500);

    } catch (erro) {
      toast.show("" + erro.message, "error");
    }
  });

  // Função para criar toast
  function criarToast() {
    const container = document.createElement("div");
    container.id = "toastContainer";
    container.className = "fixed bottom-5 right-5 flex flex-col gap-2 z-50";
    document.body.appendChild(container);

    return {
      show(mensagem, tipo = "info") {
        const cores = { success: "bg-green-600", error: "bg-red-600", info: "bg-blue-600" };
        const toast = document.createElement("div");
        toast.className = `${cores[tipo]} text-white px-4 py-3 rounded-lg shadow-lg transform translate-y-5 opacity-0 transition-all duration-500`;
        toast.textContent = mensagem;
        container.appendChild(toast);

        setTimeout(() => toast.classList.remove("translate-y-5", "opacity-0"), 100);
        setTimeout(() => {
          toast.classList.add("translate-y-5", "opacity-0");
          setTimeout(() => toast.remove(), 500);
        }, 3000);
      }
    };
  }
});