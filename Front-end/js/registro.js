document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registerForm");
  const toast = criarToast();

  // Mostrar/Ocultar senha
  const eyeButtons = form.querySelectorAll('button[type="button"]');
  const passwordInputs = form.querySelectorAll('input[type="password"]');

  eyeButtons.forEach((btn, i) => {
    btn.addEventListener("click", () => {
      const input = passwordInputs[i];
      if (input.type === "password") {
        input.type = "text";
        btn.innerHTML = '<i class="fa fa-eye-slash"></i>';
      } else {
        input.type = "password";
        btn.innerHTML = '<i class="fa fa-eye"></i>';
      }
    });
  });

  // Envio do formulário
  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const inputs = form.querySelectorAll("input");
    const nome = inputs[0].value.trim();
    const sobrenome = inputs[1].value.trim();
    const email = inputs[2].value.trim();
    const telefone = inputs[3].value.trim();
    const senha = inputs[4].value;
    const confirmarSenha = inputs[5].value;

    if (!nome || !sobrenome || !email || !senha || !confirmarSenha) {
      toast.show("Preencha todos os campos obrigatórios!", "error");
      return;
    }

    if (senha !== confirmarSenha) {
      toast.show("As senhas não coincidem!", "error");
      return;
    }

    if (!/^\d{8,15}$/.test(telefone)) {
      toast.show("Telefone inválido! Use apenas números (8-15 dígitos)", "error");
      return;
    }

    try {
      const resposta = await fetch("http://localhost:3000/api/public/cliente/cadastrar", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ nome, sobrenome, email, telefone, senha })
      });

      const dados = await resposta.json();
      if (!resposta.ok) throw new Error(dados.erro || "Erro ao criar conta");

      toast.show("Conta criada com sucesso!", "success");

      setTimeout(() => {
        window.location.href = "login.html";
      }, 2000);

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