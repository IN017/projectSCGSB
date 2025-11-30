document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  const toast = criarToast();
  const senhaInput = document.getElementById("loginSenha");
  const toggleSenha = document.getElementById("toggleLoginSenha");
  const roleSelect = document.getElementById("roleSelect");

  toggleSenha.addEventListener("click", () => {
    const eyeIcon = document.getElementById("eyeIcon");
    if (senhaInput.type === "password") {
      senhaInput.type = "text";
      eyeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7
           a10.05 10.05 0 012.438-3.868m3.141-2.451A9.956 9.956 0 0112 5c4.478 0 8.268 2.943 9.542 7
           a9.955 9.955 0 01-1.546 2.774M15 12a3 3 0 11-6 0 3 3 0 016 0z
           M3 3l18 18" />`;
    } else {
      senhaInput.type = "password";
      eyeIcon.innerHTML = `<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />`;
    }
  });

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const email = form.querySelector('input[type="email"]').value;  
    const senha = senhaInput.value;  
    const role = roleSelect.value;  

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

      // Armazena token e dados  
      localStorage.setItem("token", dados.token);  
      if (role === "admin") {  
        localStorage.setItem("admin", JSON.stringify(dados.administrador));  
      } else {  
        localStorage.setItem("cliente", JSON.stringify(dados.cliente));  
      }  

      toast.show("Login realizado com sucesso!", "success");

      // REDIRECIONAMENTO PARA A PÁGINA DESEJADA
      const paginaDestino = localStorage.getItem("paginaDestino") || redirectPage;
      localStorage.removeItem("paginaDestino");

      setTimeout(() => window.location.replace(paginaDestino), 1500);

    } catch (erro) {  
      toast.show("" + erro.message, "error");  
    }
  });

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