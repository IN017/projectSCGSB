document.addEventListener("DOMContentLoaded", async () => {
  const API_URL = "http://localhost:3000/api/private/admin";
  const sidebar = document.getElementById("sidebar");
  const dashboard = document.getElementById("dashboard");
  const closeBtn = document.getElementById("closeSidebar");
  const openBtn = document.getElementById("openSidebar");
  const logoutSidebar = document.getElementById("logoutSidebar");
  const logoutSidebar1 = document.getElementById("logoutSidebar1")
  const toastContainer = document.getElementById("toastContainer");

  // Sidebar 
  const sidebarWidth = sidebar.offsetWidth + "px";
  dashboard.style.marginLeft = "0";
  openBtn.style.display = "none";

  closeBtn.addEventListener("click", () => {
    sidebar.style.marginLeft = "-" + sidebarWidth;
    openBtn.style.display = "inline-block";
  });

  openBtn.addEventListener("click", () => {
    sidebar.style.marginLeft = "0";
    openBtn.style.display = "none";
  });

  

  //  Logout 
  logoutSidebar.addEventListener("click", () => {
    localStorage.clear();
    showToast("Sessão encerrada com sucesso.", "success");
    setTimeout(() => (window.location.href = "login.html"), 1500);
  });

  logoutSidebar1.addEventListener("click", () => {
    localStorage.clear();
    showToast("Sessão encerrada com sucesso.", "success");
    setTimeout(() => (window.location.href = "login.html"), 1500);
  });

  //  Autenticação 
  const token = localStorage.getItem("token");
  const adminData = JSON.parse(localStorage.getItem("admin"));
  const adminId = adminData.id

  if (!token || !adminData) {
    window.location.href = "login.html";
    return;
  }


async function pegaradmin(){
  try {
    const res = await fetch(`${API_URL}/${adminId}`, {
            headers: { Authorization: `Bearer ${token}` }
    });

    const adminAtual = await res.json();
    document.getElementById("adminName").textContent = `${adminAtual.nome} ${adminAtual.sobrenome}`;
} catch (err) {
  console.error(err);
  
}
}

pegaradmin();


  // Mostrar nome do admin
  document.getElementById("adminName").textContent = `${adminData.nome} ${adminData.sobrenome}`;

  // Dropdown do usuário
  const userMenuBtn = document.getElementById("userMenuBtn");
  const userDropdown = document.getElementById("userDropdown");

  userMenuBtn.addEventListener("click", (e) => {
    userDropdown.classList.toggle("hidden");
    e.stopPropagation();
  });

  window.addEventListener("click", (e) => {
    if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
      userDropdown.classList.add("hidden");
    }
  });




  // Verifica se o token ainda é válido
  try {
    const resposta = await fetch("http://localhost:3000/api/private/admin", {
      headers: { Authorization: `Bearer ${token}` },
    });
    if (resposta.status !== 200) {
      localStorage.clear();
      window.location.href = "login.html";
      return;
    }
  } catch {
    showToast("Erro ao conectar com o servidor.", "error");
  }



  // Toast notificatiocao
  function showToast(mensagem, tipo = "info") {
    const cores = {
      success: "bg-green-500",
      error: "bg-red-500",
      info: "bg-blue-500",
    };

    const toast = document.createElement("div");
    toast.className = `${cores[tipo]} text-white px-4 py-3 rounded-lg shadow-lg animate-slideInRight`;
    toast.textContent = mensagem;
    toastContainer.appendChild(toast);

    setTimeout(() => {
      toast.classList.add("animate-fadeOut");
      setTimeout(() => toast.remove(), 500);
    }, 3000);
  }


});





// SEÇÃO DE CLIENTE 
(async function () {
  const API_URL = "http://localhost:3000/api/private/cliente";
  const PUBLIC_URL = "http://localhost:3000/api/public/cliente/cadastrar";
  const token = localStorage.getItem("token");

  const clientesTableBody = document.getElementById("clientesTableBody");
  const addClienteBtn = document.getElementById("addClienteBtn");
  const clienteModal = document.getElementById("clienteModal");
  const modalTitle = document.getElementById("modalTitle");
  const clienteForm = document.getElementById("clienteForm");
  const cancelModal = document.getElementById("cancelModal");
  const saveClienteBtn = document.getElementById("saveClienteBtn");
  const searchCliente = document.getElementById("searchCliente");

  const clienteId = document.getElementById("clienteId");
  const clienteNome = document.getElementById("clienteNome");
  const clienteSobrenome = document.getElementById("clienteSobrenome");
  const clienteEmail = document.getElementById("clienteEmail");
  const clienteSenha = document.getElementById("clienteSenha");
  const clienteTelefone = document.getElementById("clienteTelefone");

  const confirmModal = document.getElementById("confirmModal");
  const cancelDelete = document.getElementById("cancelDelete");
  const confirmDelete = document.getElementById("confirmDelete");
  let idToDelete = null;

  document.addEventListener("DOMContentLoaded", () => {
    const clienteModal = document.getElementById("clienteModal");
    const clienteForm = document.getElementById("clienteForm");
    const cancelModal = document.getElementById("cancelModal");
    const clienteSenha = document.getElementById("clienteSenha");


    const toggleSenha = document.getElementById("toggleSenha");
    const eyeIcon = document.getElementById("eyeIcon");

    // Alternar senha
    toggleSenha.addEventListener("click", () => {
      if (clienteSenha.type === "password") {
        clienteSenha.type = "text";
        // mudar SVG para olho fechado (exemplo simples)
        eyeIcon.innerHTML = `
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.542-7
               a10.05 10.05 0 012.438-3.868m3.141-2.451A9.956 9.956 0 0112 5c4.478 0 8.268 2.943 9.542 7
               a9.955 9.955 0 01-1.546 2.774M15 12a3 3 0 11-6 0 3 3 0 016 0z
               M3 3l18 18" />`;
      } else {
        clienteSenha.type = "password";
        // voltar para olho aberto
        eyeIcon.innerHTML = `
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
            d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />`;
      }
    });

    // Fechar modal
    cancelModal.addEventListener("click", () => {
      clienteModal.classList.add("hidden");
      clienteForm.reset();
      clienteSenha.type = "password";
    });

  });

  //  Garantir que o link de clientes funcione mesmo se mudar de nome no menu
  const clientesLink =
    document.getElementById("menuClientes") ||
    document.querySelector('[data-section="clientes"]') ||
    Array.from(document.querySelectorAll("nav a")).find(a =>
      a.textContent.trim().toLowerCase().includes("cliente")
    );

  if (clientesLink) {
    clientesLink.addEventListener("click", (e) => {
      e.preventDefault();
      document.querySelectorAll("#dashboard > div").forEach(div => div.classList.add("hidden"));
      document.getElementById("clientesContainer").classList.remove("hidden");
      carregarClientes();
    });
  }

  // Carregar clientes da API
  async function carregarClientes() {
    clientesTableBody.innerHTML = `
    <tr><td colspan="8" class="text-center py-4 text-gray-600">Carregando...</td></tr>
  `;

    try {
      const res = await fetch(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error("Erro ao buscar clientes");

      const data = await res.json();
      clientesTableBody.innerHTML = "";

      if (!Array.isArray(data) || data.length === 0) {
        clientesTableBody.innerHTML = `
        <tr><td colspan="8" class="text-center py-4 text-gray-500">Nenhum cliente encontrado.</td></tr>
      `;
        return;
      }

      data.forEach((c) => {
        const tr = document.createElement("tr");
        tr.className = "hover:bg-gray-50 transition";


        tr.innerHTML = `
  <td class="px-4 py-2 w-1/8 text-center">${c.nome}</td>
  <td class="px-4 py-2 w-1/8 text-center">${c.sobrenome}</td>
  <td class="px-4 py-2 w-1/8 text-center">${c.email}</td>
  <td class="px-4 py-2 w-1/8 text-center">${c.telefone}</td>
  

  <td class="px-4 py-2 w-1/8 text-center">
    <div class="inline-flex gap-2 justify-center items-center">
      <button class="text-blue-600 hover:text-blue-700"
        onclick="abrirModalCliente(${c.id}, true)"><i class="fa fa-edit"></i></button>
      <button class="text-red-600 hover:text-red-700"
        onclick="abrirConfirmarExclusao(${c.id})"><i class="fa fa-trash"></i></button>
    </div>
  </td>
`;
        clientesTableBody.appendChild(tr);
      });
    } catch (error) {

      clientesTableBody.innerHTML = `
      <tr><td colspan="8" class="text-center py-4 text-red-600">Erro ao carregar clientes.</td></tr>
    `;

      showToast("Erro ao carregar clientes", "error");
    }
  }

  if (addClienteBtn) {
    addClienteBtn.addEventListener("click", () => abrirModalCliente(null, false));
  };



  // Abrir modal de cliente
  window.abrirModalCliente = async (id = null, editar = false) => {
    clienteForm.reset();
    clienteModal.classList.remove("hidden");
    modalTitle.textContent = editar ? "Editar Cliente" : "Adicionar Cliente";

    if (editar) {
      const res = await fetch(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const c = await res.json();
      clienteId.value = c.id;
      clienteNome.value = c.nome;
      clienteSobrenome.value = c.sobrenome;
      clienteEmail.value = c.email;
      clienteTelefone.value = c.telefones?.[0]?.numero || "";
    } else {
      clienteId.value = "";
    }
  };

  cancelModal.addEventListener("click", () => clienteModal.classList.add("hidden"));


  // Salvar cliente
  clienteForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const id = clienteId.value;

    const payload = {
      nome: clienteNome.value,
      sobrenome: clienteSobrenome.value,
      email: clienteEmail.value,
      senha: clienteSenha.value,
      telefone: clienteTelefone.value,
    };

    if (!id || clienteSenha.value) payload.senha = clienteSenha.value;

    const url = id ? `${API_URL}/${id}` : PUBLIC_URL;
    const method = id ? "PUT" : "POST";

    saveClienteBtn.textContent = "Salvando...";
    saveClienteBtn.disabled = true;

    const mensagem = document.getElementById("clienteFormMessage");

    // Função para limpar a mensagem
    function limparMensagemCliente() {
      mensagem.textContent = "";
      mensagem.classList.add("hidden");
    }

    // limpa mensagem antes de tudo
    limparMensagemCliente();

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      // Pegamos o texto cru primeiro (evita erro se não for JSON)
      const raw = await res.text();
      let data;
      try {
        data = raw ? JSON.parse(raw) : null;
      } catch (parseErr) {
        data = { rawText: raw };
      }

      console.log("[CLIENTE] resposta status:", res.status, "body:", data);

      if (!res.ok) {
        const serverMsg = (data && (data.erro || data.error || data.message)) || data?.rawText || null;

        if (serverMsg) {
          const lower = String(serverMsg).toLowerCase();
          if (lower.includes("e-mail") || lower.includes("email")) {
            mensagem.textContent = "Este e-mail já está associado a outro cliente. Por favor, use outro e-mail.";
          } else if (lower.includes("telefone") || lower.includes("número") || lower.includes("numero_telefone")) {
            mensagem.textContent = "Este telefone já está associado a outro cliente. Por favor, use outro telefone.";
          } else {
            mensagem.textContent = String(serverMsg) || "Erro ao salvar cliente. Por favor, verifique os dados e tente novamente.";
          }
        } else {
          mensagem.textContent = `Erro ao salvar cliente (status ${res.status}).`;
        }

        mensagem.classList.remove("hidden");
        return;
      }

      // Sucesso
      clienteModal.classList.add("hidden");
      limparMensagemCliente();
      carregarClientes();

    } catch (err) {
      console.error("[CLIENTE] erro fetch:", err);
      mensagem.textContent = "Erro de conexão ao salvar cliente. Verifique o servidor e tente novamente.";
      mensagem.classList.remove("hidden");
    } finally {
      saveClienteBtn.textContent = "Salvar";
      saveClienteBtn.disabled = false;
    }
  });

  // Botão Cancelar
  const cancelModalBtn = document.getElementById("cancelModal");
  cancelModalBtn.addEventListener("click", () => {
    clienteModal.classList.add("hidden");

    // limpa mensagem de erro
    const mensagem = document.getElementById("clienteFormMessage");
    mensagem.textContent = "";
    mensagem.classList.add("hidden");

    // opcional: limpa os campos do formulário
    clienteForm.reset();
  });


  // Confirmar exclusão
  window.abrirConfirmarExclusao = (id) => {
    idToDelete = id;
    confirmModal.classList.remove("hidden");
  };
  cancelDelete.addEventListener("click", () => confirmModal.classList.add("hidden"));
  confirmDelete.addEventListener("click", async () => {
    try {
      await fetch(`${API_URL}/${idToDelete}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      confirmModal.classList.add("hidden");
      carregarClientes();
    } catch {
      alert("Erro ao deletar cliente");
    }
  });


  if (searchCliente) {
    searchCliente.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const linhas = clientesTableBody.querySelectorAll("tr");

      let encontrou = false;

      
      const mensagem = clientesTableBody.querySelector(".nenhum-encontrado");
      if (mensagem) mensagem.remove();

      linhas.forEach(tr => {
        const nomeTd = tr.querySelector("td"); 
        if (!nomeTd) return;

        const nome = nomeTd.innerText.toLowerCase().trim();

        if (q === "" || nome.startsWith(q)) {
          tr.style.display = "";
          encontrou = true;
        } else {
          tr.style.display = "none";
        }
      });

      // Se não encontrou nenhum nome, mostra mensagem sem destruir a tabela
      if (!encontrou && q !== "") {
        const row = document.createElement("tr");
        row.classList.add("nenhum-encontrado");

        row.innerHTML = `
          <td colspan="8" class="text-center py-4 text-gray-500">
            Nenhum cliente encontrado.
          </td>
        `;

        clientesTableBody.appendChild(row);
      }
    });
  }


})();



//  SEÇÃO DE FUNCIONÁRIOS 
(async function () {
  const API_FUNC = "http://localhost:3000/api/private/funcionario";
  const PUBLIC_FUNC = "http://localhost:3000/api/private/funcionario/cadastrar";
  const token = localStorage.getItem("token");

  // Elementos
  const funcionariosTableBody = document.getElementById("funcionariosTableBody");
  const addFuncionarioBtn = document.getElementById("addFuncionarioBtn");
  const funcionarioModal = document.getElementById("funcionarioModal");
  const funcModalTitle = document.getElementById("funcModalTitle");
  const funcionarioForm = document.getElementById("funcionarioForm");
  const cancelFuncionarioModal = document.getElementById("cancelFuncionarioModal");
  const saveFuncionarioBtn = document.getElementById("saveFuncionarioBtn");
  const searchFuncionario = document.getElementById("searchFuncionario");
  const funcionarioCategoria = document.getElementById("FuncionarioCategoria")

  const funcionarioId = document.getElementById("funcionarioId");
  const funcNome = document.getElementById("funcNome");
  const funcSobrenome = document.getElementById("funcSobrenome");
  const funcEmail = document.getElementById("funcEmail");
  const funcCargo = document.getElementById("funcCargo");
  const funcSalario = document.getElementById("funcSalario");

  const admin = JSON.parse(localStorage.getItem("admin"))
  const administradorId = admin?.id;

  function showToast(msg, type = "info") {
    console.log(`[${type}] ${msg}`);
  }

  // Carregar categorias no select
  async function carregarCategorias() {
    if (!funcionarioCategoria) return;
    try {
      const res = await fetch("http://localhost:3000/api/private/categoria", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Erro ao carregar categorias");
      const categorias = await res.json();
      funcionarioCategoria.innerHTML = `<option value="">Selecione a categoria</option>`;
      categorias.forEach(c => {
        const option = document.createElement("option");
        option.value = c.id;
        option.textContent = c.nome;
        funcionarioCategoria.appendChild(option);
      });
    } catch (err) {
      console.error("Erro carregarCategorias:", err);
    }
  }

 // ABRIR MODAL
addFuncionarioBtn.addEventListener("click", async () => {
  await carregarCategorias(); 
  abrirModalFuncionario(null, false);
});

  // FUNÇÃO PARA ABRIR MODAL
  window.abrirModalFuncionario = async (id = null, editar = false) => {
    await carregarCategorias(); 
    funcionarioForm.reset();
    funcionarioModal.classList.remove("hidden");
    funcModalTitle.textContent = editar ? "Editar Funcionário" : "Adicionar Funcionário";

    if (editar) {
      try {
        const res = await fetch(`${API_FUNC}/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const json = await res.json();
        const f = json.dados;

        funcionarioId.value = f.id;
        funcNome.value = f.nome;
        funcSobrenome.value = f.sobrenome;
        funcEmail.value = f.email;
        funcCargo.value = f.cargo;
        funcSalario.value = f.salario;
        funcionarioCategoria.value = f.categoriaId

      } catch {
        showToast("Erro ao carregar funcionário.", "error");
      }
    } else {
      funcionarioId.value = "";
    }
  };

  // FECHAR MODAL
  cancelFuncionarioModal.addEventListener("click", () => {
    funcionarioModal.classList.add("hidden");
    funcionarioForm.reset();
  });

  window.addEventListener("click", (e) => {
    if (e.target === funcionarioModal) {
      funcionarioModal.classList.add("hidden");
      funcionarioForm.reset();
    }
  });

  // CARREGAR FUNCIONÁRIOS
  async function carregarFuncionarios() {
    funcionariosTableBody.innerHTML = `
      <tr><td colspan="6" class="text-center py-4 text-gray-600">Carregando...</td></tr>
    `;

    try {
      const res = await fetch(API_FUNC, {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Erro ao buscar funcionários");

      const json = await res.json();
      const funcionarios = json.dados;
      
      // Mostra os dados da tabela por ordem Alfabetica
      funcionarios.sort((a, b) =>
      a.nome.localeCompare(b.nome, "pt", {sensitivity:"base"}))

      funcionariosTableBody.innerHTML = "";

      if (!Array.isArray(funcionarios) || funcionarios.length === 0) {
        funcionariosTableBody.innerHTML = `
          <tr><td colspan="6" class="text-center py-4 text-gray-500">Nenhum funcionário encontrado.</td></tr>
        `;
        return;
      }

      funcionarios.forEach(f => {
        const tr = document.createElement("tr");
        tr.className = "hover:bg-gray-50 transition";

        tr.innerHTML = `
          <td class="px-4 py-3">${f.nome}</td>
          <td class="px-4 py-3">${f.sobrenome}</td>
          <td class="px-4 py-3">${f.email}</td>
          <td class="px-4 py-3">${f.categoria?.nome || "-"}</td>
          <td class="px-4 py-3">${f.cargo}</td>
          <td class="px-4 py-3">${f.salario} KZ</td>
          <td class="px-4 py-3 flex gap-3">
            <button class="text-blue-600 hover:text-blue-700" onclick="abrirModalFuncionario('${f.id}', true)">
              <i class="fa fa-edit"></i>
            </button>
            <button class="text-red-600 hover:text-red-700" onclick="apagarFuncionario('${f.id}')">
              <i class="fa fa-trash"></i>
            </button>
          </td>
        `;
        funcionariosTableBody.appendChild(tr);
      });

    } catch (error) {
      console.error(error);
      funcionariosTableBody.innerHTML = `
        <tr><td colspan="6" class="text-center py-4 text-red-600">Erro ao carregar funcionários.</td></tr>
      `;
      showToast("Erro ao carregar funcionários", "error");
    }
  }

  carregarFuncionarios();

  // PESQUISA
  if (searchFuncionario) {
    searchFuncionario.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const linhas = funcionariosTableBody.querySelectorAll("tr");

      let encontrou = false;

      // Remove mensagem antiga de "nenhum encontrado"
      const mensagem = funcionariosTableBody.querySelector(".nenhum-encontrado");
      if (mensagem) mensagem.remove();

      linhas.forEach(tr => {
        const nomeTd = tr.querySelector("td"); // primeira coluna (Nome)
        if (!nomeTd) return;

        const nome = nomeTd.innerText.toLowerCase().trim();

        if (q === "" || nome.startsWith(q)) {
          tr.style.display = "";
          encontrou = true;
        } else {
          tr.style.display = "none";
        }
      });

      // Se não encontrou nenhum funcionário, mostra mensagem
      if (!encontrou && q !== "") {
        const row = document.createElement("tr");
        row.classList.add("nenhum-encontrado");

        row.innerHTML = `
          <td colspan="6" class="text-center py-4 text-gray-500">
            Nenhum funcionário encontrado.
          </td>
        `;

        funcionariosTableBody.appendChild(row);
      }
    });
  }

  // MODAL DE CONFIRMAÇÃO DE EXCLUSÃO DE FUNCIONÁRIO
  const confirmFuncionarioModal = document.getElementById("confirmFuncionarioModal");
  const cancelDeleteFuncionario = document.getElementById("cancelDeleteFuncionario");
  const confirmDeleteFuncionario = document.getElementById("confirmDeleteFuncionario");

  let funcionarioParaExcluir = null;

  // Substituir a função antiga de apagar
  window.apagarFuncionario = (id) => {
    funcionarioParaExcluir = id;
    confirmFuncionarioModal.classList.remove("hidden");
  };

  // Cancelar exclusão
  cancelDeleteFuncionario.addEventListener("click", () => {
    funcionarioParaExcluir = null;
    confirmFuncionarioModal.classList.add("hidden");
  });

  // Confirmar exclusão
  confirmDeleteFuncionario.addEventListener("click", async () => {
    if (!funcionarioParaExcluir) return;

    try {
      const res = await fetch(`${API_FUNC}/${funcionarioParaExcluir}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error("Erro ao deletar funcionário");

      showToast("Funcionário eliminado.", "success");
      carregarFuncionarios();

    } catch {
      showToast("Erro ao deletar funcionário.", "error");
    } finally {
      funcionarioParaExcluir = null;
      confirmFuncionarioModal.classList.add("hidden");
    }
  });

  // SALVAR FUNCIONÁRIO
  funcionarioForm.addEventListener("submit", async (e) => {
    e.preventDefault();



    const id = funcionarioId.value;
    const payload = {
      nome: funcNome.value,
      sobrenome: funcSobrenome.value,
      email: funcEmail.value,
      cargo: funcCargo.value,
      salario: funcSalario.value,
      categoriaId: funcionarioCategoria.value,
      administradorId
    };

    if (!id) payload.senha = "123";

    const url = id ? `${API_FUNC}/${id}` : PUBLIC_FUNC;
    const method = id ? "PUT" : "POST";

    saveFuncionarioBtn.textContent = "Salvando...";
    saveFuncionarioBtn.disabled = true;

    try {
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const raw = await res.text();
      let data;
      try { data = raw ? JSON.parse(raw) : null; }
      catch { data = { rawText: raw }; }

      if (!res.ok) {
        const serverMsg = data?.erro || data?.error || data?.mensagem || data?.rawText;
        showToast(serverMsg || `Erro ao salvar funcionário (status ${res.status})`, "error");
        return;
      }

      // Sucesso
      funcionarioModal.classList.add("hidden");
      funcionarioForm.reset();
      carregarFuncionarios();
      showToast(id ? "Funcionário atualizado." : "Funcionário registrado.", "success");

    } catch (err) {
      console.error(err);
      showToast("Erro de conexão ao salvar funcionário", "error");
    } finally {
      saveFuncionarioBtn.textContent = "Salvar";
      saveFuncionarioBtn.disabled = false;
    }
  });

})();


// SERVIÇOS  
document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token") || "";
  if (!token) return console.warn("Token não encontrado — seção de serviços não carregada.");

  const servicosLink = document.querySelector('a[href="menuServicos"]');
  const servicosContainer = document.getElementById("servicosContainer");
  const servicosTableBody = document.getElementById("servicosTableBody");

  const addServicoBtn = document.getElementById("addServicoBtn");
  const servicoModal = document.getElementById("servicoModal");
  const servicoModalTitle = document.getElementById("servicoModalTitle");
  const cancelServicoModal = document.getElementById("cancelServicoModal");
  const servicoForm = document.getElementById("servicoForm");

  const servicoId = document.getElementById("servicoId");
  const servicoNome = document.getElementById("servicoNome");
  const servicoDescricao = document.getElementById("servicoDescricao");
  const servicoPreco = document.getElementById("servicoPreco");
  const servicoDuracao = document.getElementById("servicoDuracao");
  const servicoCategoria = document.getElementById("servicoCategoria");
  const servicoImagem = document.getElementById("servicoImagem");
  const previewImagem = document.getElementById("previewImagem");
  const searchServico = document.getElementById("searchServico");

  const admin = JSON.parse(localStorage.getItem("admin"));
  const administradorId = admin?.id;

  const servicoErro = document.getElementById("servicoErro");

  if (!servicosLink || !servicosContainer || !servicosTableBody || !servicoForm) return;

  // Abrir página de serviços
  servicosLink.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll("#dashboard > div").forEach(div => div.classList.add("hidden"));
    servicosContainer.classList.remove("hidden");
    carregarServicos();
  });

  // Carregar serviços da API
  async function carregarServicos() {
    servicosTableBody.innerHTML = `
      <tr><td colspan="7" class="text-center py-4 text-gray-600">Carregando...</td></tr>
    `;
    try {
      const res = await fetch("http://localhost:3000/api/private/servicos", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Erro ao carregar serviços");
      const servicos = await res.json();
      servicosTableBody.innerHTML = "";

      if (!Array.isArray(servicos) || servicos.length === 0) {
        servicosTableBody.innerHTML = `
          <tr><td colspan="7" class="text-center py-4 text-gray-500">Nenhum serviço encontrado.</td></tr>`;
        return;
      }

      servicos.forEach(servico => {
        const tr = document.createElement("tr");
        tr.className = "hover:bg-gray-50 transition";
        tr.innerHTML = `
          <td class="px-4 py-3">${servico.nome}</td>
          <td class="px-4 py-3">${servico.categoria?.nome || "-"}</td>
          <td class="px-4 py-3">${servico.descricao || "-"}</td>
          <td class="px-4 py-3">${servico.preco}</td>
          <td class="px-4 py-3">${servico.duracao} min</td>
          <td class="px-4 py-3">
            ${servico.imagem ? `<img src="http://localhost:3000/${servico.imagem}" class="w-16 h-16 object-cover rounded" />` : "-"}
          </td>
          <td class="px-4 py-3 text-center acoes-col">
            <div class="inline-flex gap-3">
              <button class="text-blue-600 hover:text-blue-700"
                onclick="abrirModalServico(${servico.id}, true)"><i class="fa fa-edit"></i></button>
              <button class="text-red-600 hover:text-red-700"
                onclick="abrirConfirmarExclusaoServico(${servico.id})"><i class="fa fa-trash"></i></button>
            </div>
          </td>
        `;
        servicosTableBody.appendChild(tr);
      });
    } catch (error) {
      console.error("Erro carregarServicos:", error);
      servicosTableBody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-red-600">Erro ao carregar serviços.</td></tr>`;
      if (typeof showToast === "function") showToast("Erro ao carregar serviços", "error");
    }
  }

  // Carregar categorias no select
  async function carregarCategorias() {
    if (!servicoCategoria) return;
    try {
      const res = await fetch("http://localhost:3000/api/private/categoria", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Erro ao carregar categorias");
      const categorias = await res.json();
      servicoCategoria.innerHTML = `<option value="">Selecione a categoria</option>`;
      categorias.forEach(c => {
        const option = document.createElement("option");
        option.value = c.id;
        option.textContent = c.nome;
        servicoCategoria.appendChild(option);
      });
    } catch (err) {
      console.error("Erro carregarCategorias:", err);
    }
  }

  // Preview de imagem
  servicoImagem?.addEventListener("change", (e) => {
    const file = e.target.files[0];
    if (!file) {
      previewImagem.src = "";
      previewImagem.classList.add("hidden");
      return;
    }
    const reader = new FileReader();
    reader.onload = evt => {
      previewImagem.src = evt.target.result;
      previewImagem.classList.remove("hidden");
    };
    reader.readAsDataURL(file);
  });

  // Abrir modal
  window.abrirModalServico = async function(id = null, isEdit = false) {
    servicoForm.reset();
    servicoErro.classList.add("hidden");
    servicoErro.textContent = "";
    previewImagem.src = "";
    previewImagem.classList.add("hidden");
    servicoModal.classList.remove("hidden");

    await carregarCategorias();

    if (isEdit && id != null) {
      servicoModalTitle.textContent = "Editar Serviço";
      try {
        const res = await fetch(`http://localhost:3000/api/private/servicos/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Erro ao obter serviço");
        const s = await res.json();
        servicoId.value = s.id;
        servicoNome.value = s.nome;
        servicoDescricao.value = s.descricao;
        servicoPreco.value = s.preco;
        servicoDuracao.value = s.duracao;
        servicoCategoria.value = s.categoriaId || "";
        if (s.imagem) {
          previewImagem.src = `http://localhost:3000/${s.imagem}`;
          previewImagem.classList.remove("hidden");
        }
      } catch (err) {
        console.error("abrirModalServico:", err);
        if (typeof showToast === "function") showToast("Erro ao carregar serviço", "error");
      }
    } else {
      servicoModalTitle.textContent = "Adicionar Serviço";
      servicoId.value = "";
    }
  };

  addServicoBtn?.addEventListener("click", () => abrirModalServico(null, false));
  cancelServicoModal?.addEventListener("click", () => servicoModal.classList.add("hidden"));

  // Salvar serviço
  servicoForm.addEventListener("submit", async e => {
    e.preventDefault();
  
    const preco = parseFloat(servicoPreco.value);
    const duracao = parseInt(servicoDuracao.value);
  
    if (!servicoNome.value.trim() || isNaN(preco) || preco <= 0 || isNaN(duracao) || duracao <= 0) {
      servicoErro.textContent = "Preencha todos os campos corretamente!";
      servicoErro.classList.remove("hidden");
      return;
    }
  
    const formData = new FormData();
  
    formData.append("nome", servicoNome.value.trim());
    formData.append("descricao", servicoDescricao.value.trim());
    formData.append("preco", preco);
    formData.append("duracao", duracao);
    formData.append("categoriaId", servicoCategoria.value);
  
    if (servicoImagem.files[0]) {
      formData.append("imagem", servicoImagem.files[0]); 
    }
  
    const id = servicoId.value;
    await salvarServico(formData, id);
  });

  async function salvarServico(formData, id) {
    try {
      const url = id
        ? `http://localhost:3000/api/private/servicos/${id}`
        : `http://localhost:3000/api/private/servicos`;
  
      const method = id ? "PUT" : "POST";
  
      const res = await fetch(url, {
        method,
        headers: {
          Authorization: `Bearer ${token}`, // ⚠️ NÃO colocar Content-Type
        },
        body: formData, // ✅ multipart/form-data
      });
  
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        servicoErro.textContent = data?.erro || "Erro ao salvar serviço";
        servicoErro.classList.remove("hidden");
        return;
      }
  
      if (typeof showToast === "function") {
        showToast(id ? "Serviço atualizado" : "Serviço criado", "success");
      }
  
      servicoModal.classList.add("hidden");
      await carregarServicos();
  
    } catch (err) {
      console.error(err);
      servicoErro.textContent = "Erro ao comunicar com o servidor";
      servicoErro.classList.remove("hidden");
    }
  }
  // Modal de confirmação para deletar serviço  
  const confirmServicoModal = document.getElementById("confirmServicoModal");
  const cancelDeleteServicoEl = document.getElementById("cancelDeleteServico");
  const confirmDeleteServicoEl = document.getElementById("confirmDeleteServico");
  let idToDelete = null;

  window.abrirConfirmarExclusaoServico = function(id) {
    idToDelete = id;
    confirmServicoModal?.classList.remove("hidden");
  };

  cancelDeleteServicoEl?.addEventListener("click", () => {
    confirmServicoModal.classList.add("hidden");
    idToDelete = null;
  });

  confirmDeleteServicoEl?.addEventListener("click", async () => {
    if (!idToDelete) return;
    try {
      const res = await fetch(`http://localhost:3000/api/private/servicos/${idToDelete}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.erro || "Erro ao deletar serviço");
      }
      if (typeof showToast === "function") showToast("Serviço deletado com sucesso", "success");
      confirmServicoModal.classList.add("hidden");
      idToDelete = null;
      await carregarServicos();
    } catch (err) {
      console.error("Erro deletarServico:", err);
      if (typeof showToast === "function") showToast("Erro ao deletar serviço", "error");
    }
  });

  // Filtro de Serviços na tabela  
  searchServico?.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase().trim();
    const linhas = servicosTableBody.querySelectorAll("tr");
    let encontrou = false;

    const mensagem = servicosTableBody.querySelector(".nenhum-encontrado");
    if (mensagem) mensagem.remove();

    linhas.forEach(tr => {
      const nomeTd = tr.querySelector("td");
      if (!nomeTd) return;
      const nome = nomeTd.innerText.toLowerCase().trim();
      if (q === "" || nome.startsWith(q)) {
        tr.style.display = "";
        encontrou = true;
      } else {
        tr.style.display = "none";
      }
    });

    if (!encontrou && q !== "") {
      const row = document.createElement("tr");
      row.classList.add("nenhum-encontrado");
      row.innerHTML = `<td colspan="7" class="text-center py-4 text-gray-500">Nenhum serviço encontrado.</td>`;
      servicosTableBody.appendChild(row);
    }
  });
});

// CATEGORIA
document.addEventListener("DOMContentLoaded", () => {
  const token = localStorage.getItem("token") || "";
  if (!token) return console.warn("Token não encontrado — seção de categorias não carregada.");

  // Elementos
  const categoriasLink = document.querySelector('a[href="menuCategorias"]');
  const categoriasContainer = document.getElementById("categoriasContainer");
  const categoriasTableBody = document.getElementById("CategoriaTableBody");

  const addCategoriaBtn = document.getElementById("addCategoriaBtn");
  const categoriaModal = document.getElementById("categoriaModal");
  const categoriaModalTitle = document.getElementById("categoriaModalTitle");
  const categoriaForm = document.getElementById("categoriaForm");
  const cancelCategoriaModal = document.getElementById("cancelCategoriaModal");

  const categoriaId = document.getElementById("categoriaId");
  const categoriaNome = document.getElementById("categoriaNome");
  const categoriaDescricao = document.getElementById("categoriaDescricao");
  const categoriaOrdem = document.getElementById("categoriaOrdem");
  const categoriaErro = document.getElementById("categoriaErro");

  const searchCategoria = document.getElementById("searchCategoria");

  const confirmCategoriaModal = document.getElementById("confirmCategoriaModal");
  const cancelDeleteCategoriaEl = document.getElementById("cancelDeleteCategoria");
  const confirmDeleteCategoriaEl = document.getElementById("confirmDeleteCategoria");

  let categorias = [];
  let categoriaToDelete = null;

  //  FUNÇÕES AUXILIARES 
  const showModal = (modal) => modal.classList.remove("hidden");
  const hideModal = (modal) => modal.classList.add("hidden");
  const showError = (message) => {
    categoriaErro.textContent = message;
    categoriaErro.classList.remove("hidden");
  };
  const hideError = () => categoriaErro.classList.add("hidden");

  //  CARREGAR CATEGORIAS 
  async function carregarCategorias() {
    categoriasTableBody.innerHTML = `
      <tr><td colspan="4" class="text-center py-4 text-gray-600">Carregando...</td></tr>
    `;

    try {
      const res = await fetch("http://localhost:3000/api/private/categoria", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Erro ao carregar categorias");
      categorias = await res.json();

      if (!Array.isArray(categorias) || categorias.length === 0) {
        categoriasTableBody.innerHTML = `
          <tr><td colspan="4" class="text-center py-4 text-gray-500">Nenhuma categoria encontrada.</td></tr>
        `;
        return;
      }

      renderCategorias(categorias);
    } catch (err) {
      console.error("Erro carregarCategorias:", err);
      categoriasTableBody.innerHTML = `
        <tr><td colspan="4" class="text-center py-4 text-red-600">Erro ao carregar categorias.</td></tr>
      `;
      if (typeof showToast === "function") showToast("Erro ao carregar categorias", "error");
    }
  }

  //  RENDER CATEGORIAS 
  function renderCategorias(data) {
    categoriasTableBody.innerHTML = "";

    data.forEach(cat => {
      const tr = document.createElement("tr");
      tr.className = "hover:bg-gray-50 transition";
      tr.dataset.id = cat.id; 

      tr.innerHTML = `
        <td class="px-4 py-3">${cat.nome}</td>
        <td class="px-4 py-3">${cat.descricao || "-"}</td>
        <td class="px-4 py-3">${cat.ordem || "-"}</td>
        <td class="px-4 py-3 text-center space-x-2">
          <button class="text-blue-600 hover:text-blue-700"
            onclick="abrirModalCategoria(${cat.id}, true)"> <i class="fa fa-edit"></i> </button>
          <button class="text-red-600 hover:text-red-700"
            onclick="abrirConfirmarExclusaoCategoria(${cat.id})"><i class="fa fa-trash"></i></button>
        </td>
      `;
      categoriasTableBody.appendChild(tr);
    });
  }

  //  ABRIR MODAL 
  window.abrirModalCategoria = async function(id = null, isEdit = false) {
    categoriaForm.reset();
    hideError();
    showModal(categoriaModal);

    if (isEdit && id != null) {
      categoriaModalTitle.textContent = "Editar Categoria";
      try {
        const res = await fetch(`http://localhost:3000/api/private/categoria/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Erro ao obter categoria");
        const cat = await res.json();
        categoriaId.value = cat.id;
        categoriaNome.value = cat.nome;
        categoriaDescricao.value = cat.descricao;
        categoriaOrdem.value = cat.ordem;
      } catch (err) {
        console.error("abrirModalCategoria:", err);
        if (typeof showToast === "function") showToast("Erro ao carregar categoria", "error");
      }
    } else {
      categoriaModalTitle.textContent = "Adicionar Categoria";
      categoriaId.value = "";
    }
  };

  if (addCategoriaBtn) addCategoriaBtn.addEventListener("click", () => abrirModalCategoria(null, false));
  if (cancelCategoriaModal) cancelCategoriaModal.addEventListener("click", () => hideModal(categoriaModal));

  //  SALVAR CATEGORIA 
  categoriaForm.addEventListener("submit", async (e) => {
    e.preventDefault();
  
    const id = categoriaId.value.trim();
    const nome = categoriaNome.value.trim().toLowerCase();
    const descricao = categoriaDescricao.value.trim().toLowerCase();
    const ordem = parseInt(categoriaOrdem.value);
  
    if (!nome || !descricao || isNaN(ordem) || ordem <= 0) {
      categoriaErro.textContent = "Preencha todos os campos corretamente!";
      categoriaErro.classList.remove("hidden");
      return;
    }
  
    // Validação na tabela atual
    const linhas = CategoriaTableBody.querySelectorAll("tr");
    let nomeDuplicado = false;
    let ordemDuplicada = false;
    let completoDuplicado = false;
  
    linhas.forEach(tr => {
      const tds = tr.querySelectorAll("td");
      if (tds.length < 3) return;
  
      const nomeTd = tds[0].innerText.trim().toLowerCase();
      const descricaoTd = tds[1].innerText.trim().toLowerCase();
      const ordemTd = parseInt(tds[2].innerText.trim());
  
      const trId = tr.dataset.id;
      if (id && trId == id) return; // Ignora própria linha se editando
  
      if (nome === nomeTd && descricao === descricaoTd && ordem === ordemTd) completoDuplicado = true;
      if (nome === nomeTd) nomeDuplicado = true;
      if (ordem === ordemTd) ordemDuplicada = true;
    });
  
    if (completoDuplicado) {
      categoriaErro.textContent = "Já existe uma categoria com essas informações!";
      categoriaErro.classList.remove("hidden");
      return;
    }
    
    if (nomeDuplicado) {
      categoriaErro.textContent = "Já existe uma categoria com esse nome!";
      categoriaErro.classList.remove("hidden");
      return;
    }
    // Payload para envio
    const payload = { nome, descricao, ordem };
  
    try {
      const url = id ? `http://localhost:3000/api/private/categoria/${id}` : `http://localhost:3000/api/private/categoria`;
      const method = id ? "PUT" : "POST";
  
      const res = await fetch(url, {
        method,
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payload)
      });
  
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        const msg = data?.erro || data?.message || "Erro ao salvar categoria";
        categoriaErro.textContent = msg;
        categoriaErro.classList.remove("hidden");
        return;
      }
  
      if (typeof showToast === "function") showToast(id ? "Categoria atualizada" : "Categoria criada", "success");
      categoriaModal.classList.add("hidden");
      await carregarCategorias(); // Atualiza tabela
  
    } catch (err) {
      console.error("Erro salvarCategoria:", err);
      categoriaErro.textContent = "Erro ao comunicar com o servidor";
      categoriaErro.classList.remove("hidden");
    }
  });

  //  MODAL DE CONFIRMAÇÃO DE EXCLUSÃO 
  window.abrirConfirmarExclusaoCategoria = function(id) {
    categoriaToDelete = id;
    showModal(confirmCategoriaModal);
  };

  if (cancelDeleteCategoriaEl) cancelDeleteCategoriaEl.addEventListener("click", () => {
    hideModal(confirmCategoriaModal);
    categoriaToDelete = null;
  });

  if (confirmDeleteCategoriaEl) confirmDeleteCategoriaEl.addEventListener("click", async () => {
    if (!categoriaToDelete) return;
    try {
      const res = await fetch(`http://localhost:3000/api/private/categoria/${categoriaToDelete}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data?.erro || "Erro ao deletar categoria");
      }
      if (typeof showToast === "function") showToast("Categoria deletada com sucesso", "success");
      hideModal(confirmCategoriaModal);
      categoriaToDelete = null;
      await carregarCategorias();
    } catch (err) {
      console.error("Erro deletarCategoria:", err);
      if (typeof showToast === "function") showToast("Erro ao deletar categoria", "error");
    }
  });

  //  PESQUISA 
  if (searchCategoria) {
    searchCategoria.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const linhas = CategoriaTableBody.querySelectorAll("tr");
  
      let encontrou = false;
  
      // Remove todas as mensagens antigas de "nenhuma categoria encontrada"
      CategoriaTableBody.querySelectorAll(".nenhum-encontrado").forEach(el => el.remove());
  
      linhas.forEach(tr => {
        const nomeTd = tr.querySelector("td"); // primeira coluna (nome)
        if (!nomeTd) return;
  
        const nome = nomeTd.innerText.toLowerCase().trim();
  
        if (q === "" || nome.startsWith(q)) {
          tr.style.display = "";
          encontrou = true;
        } else {
          tr.style.display = "none";
        }
      });
  
      // Se não encontrou nenhum nome, mostra mensagem
      if (!encontrou && q !== "") {
        const row = document.createElement("tr");
        row.classList.add("nenhum-encontrado");
        row.innerHTML = `
          <td colspan="4" class="text-center py-4 text-gray-500">
            Nenhuma categoria encontrada.
          </td>
        `;
        CategoriaTableBody.appendChild(row);
      }
    });
  }
  

  //  ABRIR SEÇÃO DE CATEGORIAS 
  if (categoriasLink) {
    categoriasLink.addEventListener("click", e => {
      e.preventDefault();
      document.querySelectorAll("#dashboard > div").forEach(div => div.classList.add("hidden"));
      categoriasContainer.classList.remove("hidden");
      carregarCategorias();
    });
  }

});





// SEÇÃO DE AGENDAMENTOS
(function () {
  const agendamentosLink =
    document.getElementById("menuAgendamentos") ||
    Array.from(document.querySelectorAll("nav a")).find(a =>
      a.textContent.trim().toLowerCase().includes("agendamento")
    );

  const agendamentosContainer = document.getElementById("agendamentosContainer");
  const agendamentosTableBody = document.getElementById("agendamentosTableBody");

  const agendamentoModal = document.getElementById("agendamentoModal");
  const agendamentoModalTitle = document.getElementById("agendamentoModalTitle");
  const cancelAgendamentoModal = document.getElementById("cancelAgendamentoModal");
  const agendamentoForm = document.getElementById("agendamentoForm");

  const agendamentoId = document.getElementById("agendamentoId");
  const clienteAgendamento = document.getElementById("clienteAgendamento");
  const servicoAgendamento = document.getElementById("servicoAgendamento");
  const dataPagamentos = document.getElementById("dataPagamentos");
  const horaAgendamento = document.getElementById("horaAgendamento");
  const statusAgendamento = document.getElementById("statusAgendamento");
  const observacoesAgendamento = document.getElementById("observacoesAgendamento");
  const sobrenomeAgendamento = document.getElementById("sobrenomeAgendamento");
  const emailAgendamento = document.getElementById("emailAgendamento");
  const funcionarioAgendamento = document.getElementById("funcionarioAgendamento");

  const searchAgendamento = document.getElementById("searchAgendamento");
  const filterStatusAgendamento = document.getElementById("filterStatusAgendamento");

  const confirmAgendamentoModal = document.getElementById("confirmAgendamentoModal");
  const cancelDeleteAgendamento = document.getElementById("cancelDeleteAgendamento");
  const confirmDeleteAgendamento = document.getElementById("confirmDeleteAgendamento");
  let agendamentoIdParaDeletar = null;

  const isClienteSelect = clienteAgendamento && clienteAgendamento.tagName === "SELECT";
  const isServicoSelect = servicoAgendamento && servicoAgendamento.tagName === "SELECT";

  const token = localStorage.getItem("token");

 

    let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "fixed bottom-6 right-6 z-50 pointer-events-none";
    document.body.appendChild(toast);
  }

// Função moderna de Toast
function showToast(message, type = "info") {
  const toastContainer = document.getElementById("toast");
  if (!toastContainer) return;

  // Criar elemento do toast
  const el = document.createElement("div");
  el.className = `
    flex items-center gap-3 mb-3 px-4 py-3 rounded-lg shadow-lg animate-fade-in
    text-white text-sm pointer-events-auto transition-all
  `;

  // Cor conforme tipo
  let bg = "bg-blue-600";
  if (type === "success") bg = "bg-green-600";
  if (type === "error") bg = "bg-red-600";
  if (type === "warning") bg = "bg-yellow-500";

  el.classList.add(bg);

  el.innerHTML = `
    <i class="fa fa-info-circle"></i>
    <span>${message}</span>
  `;

  toastContainer.appendChild(el);

  
  setTimeout(() => {
    el.classList.add("opacity-0", "translate-x-5");
    setTimeout(() => el.remove(), 500);
  }, 4000);
}

  

  if (!agendamentosContainer || !agendamentosTableBody || !agendamentoForm || !token) {
    console.warn("Agendamentos: elementos obrigatórios não encontrados ou token ausente.");
    return;
  }

  function disableForm(flag = true) {
    Array.from(agendamentoForm.elements).forEach(el => el.disabled = flag);
  }

  function setSavingState(button, saving = true) {
    if (!button) return;
    button.disabled = saving;
    button.textContent = saving ? "Aguarde..." : "Salvar";
  }

  async function popularClientesEservicos(isEdit = false) {
    try {
      if (isClienteSelect) {
        const resC = await fetch("http://localhost:3000/api/private/cliente", {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (resC.ok) {
          const clientes = await resC.json();
          clienteAgendamento.innerHTML = `<option value="">-- selecione cliente --</option>` +
            clientes.map(c => `<option value="${c.id}">${c.nome} ${c.sobrenome}</option>`).join("");
        }
      }
      if (isServicoSelect) {
        let resS = await fetch("http://localhost:3000/api/private/servico", {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => fetch("http://localhost:3000/api/private/servicos", {
          headers: { Authorization: `Bearer ${token}` }
        }).catch(() => null));

        if (resS && resS.ok) {
          const servicos = await resS.json();
          servicoAgendamento.innerHTML = `<option value="">-- selecione serviço --</option>` +
            servicos.map(s => `<option value="${s.id}">${s.nome} — ${s.preco ?? ''}</option>`).join("");
        }
      }

      if (funcionarioAgendamento && !isEdit) funcionarioAgendamento.value = "";

    } catch (err) {
      console.warn("popularClientesEservicos:", err);
    }
  }

  async function carregarAgendamentos() {
    try {
      agendamentosTableBody.innerHTML = `<tr><td colspan="9" class="text-center py-4 text-gray-600">Carregando...</td></tr>`;
      const res = await fetch("http://localhost:3000/api/private/agendamento", {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.erro || `Erro ${res.status} ao obter agendamentos`);
      }
      const dados = await res.json();
      (dados || []).sort((a, b) => {
        //Nome do cliente (A–Z)
        const nomeA = (
          a.cliente?.nome ||
          a.clienteNome ||
          ""
        ).toLowerCase();
      
        const nomeB = (
          b.cliente?.nome ||
          b.clienteNome ||
          ""
        ).toLowerCase();
      
        if (nomeA < nomeB) return -1;
        if (nomeA > nomeB) return 1;
      
        // Data + Hora
        const dataHoraA = new Date(a.data_hora || `${a.data}T${a.hora || "00:00"}`);
        const dataHoraB = new Date(b.data_hora || `${b.data}T${b.hora || "00:00"}`);
      
        return dataHoraA - dataHoraB;
      });

      agendamentosTableBody.innerHTML = "";

      (dados || []).forEach(item => {
        const clienteTxt = item.cliente?.nome || item.clienteNome || "—";
        const servicoTxt = item.servico?.nome || item.servicoNome || "—";
        let dataIso = item.data_hora || item.data || null;
        let horaTxt = item.hora || "—";
        let dataTxt = "—";
        const clienteEmail = item.cliente?.email || item.clienteEmail || "—";
        const funcionarioNome = item.funcionario?.nome
          ? `${item.funcionario.nome} ${item.funcionario.sobrenome || ""}`.trim()
          : item.funcionarioNome || "—";
        const clienteNomeCompleto = item.cliente?.nome
          ? `${item.cliente.nome} ${item.cliente.sobrenome || ""}`.trim()
          : clienteTxt;

        if (dataIso) {
          const d = new Date(dataIso);
          if (!isNaN(d)) {
            dataTxt = d.toLocaleDateString();
            horaTxt = d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
          } else {
            dataTxt = item.data || "—";
            horaTxt = item.hora || "—";
          }
        }

        const emptyRow = document.createElement("tr");
        emptyRow.id = "agendamentoEmptyRow";
        emptyRow.className = "hidden";
        emptyRow.innerHTML = `
        <td colspan="9" class="text-center py-4 text-gray-500">
            Nenhum agendamento encontrado. </td>`;
        agendamentosTableBody.appendChild(emptyRow);  

        const statusTxt = item.status ? String(item.status).charAt(0).toUpperCase() + String(item.status).slice(1) : "—";

        // Cores do status
        let statusColor = "text-gray-700";
        switch ((item.status || "").toLowerCase()) {
          case "pendente": statusColor = "text-yellow-600 font-bold"; break;
          case "concluido": statusColor = "text-green-600 font-bold"; break;
          case "cancelado": statusColor = "text-red-600 font-bold"; break;
        }

        const obsTxt = item.observacao || item.observacoes || item.observacoesAgendamento || "—";

        const tr = document.createElement("tr");
        tr.className = "border-b hover:bg-gray-100";
        tr.innerHTML = `
          <td class="px-4 py-2">${clienteNomeCompleto}</td>
          <td class="px-4 py-2">${clienteEmail}</td>
          <td class="px-4 py-2">${funcionarioNome}</td>
          <td class="px-4 py-2">${servicoTxt}</td>
          <td class="px-4 py-2">${dataTxt}</td>
          <td class="px-4 py-2">${horaTxt}</td>
          <td class="px-4 py-2 ${statusColor}">${statusTxt}</td>
          <td class="px-4 py-2">${obsTxt}</td>
          <td class="px-4 py-2 text-center">
            <div class="inline-flex gap-3">
              <button class="text-blue-600 hover:text-blue-700" onclick="abrirModalAgendamento(${item.id}, true)">
                <i class="fa fa-edit"></i>
              </button>
              <button class="text-red-600 hover:text-red-700" onclick="deletarAgendamento(${item.id})">
                <i class="fa fa-trash"></i>
              </button>
            </div>
          </td>
        `;
        agendamentosTableBody.appendChild(tr);
      });

      

      if ((dados || []).length === 0) {
        agendamentosTableBody.innerHTML = `<tr><td colspan="9" class="text-center py-4 text-gray-500">Nenhum agendamento encontrado.</td></tr>`;
      }
    } catch (err) {
      console.error("carregarAgendamentos:", err);
      agendamentosTableBody.innerHTML = `<tr><td colspan="9" class="px-4 py-2">Erro ao carregar agendamentos.</td></tr>`;
      if (typeof showToast === "function") showToast("Erro ao carregar agendamentos", "error");
    }
  }

  async function abrirModalAgendamento(id = null, isEdit = false) {
    if (!agendamentoModal) return;
    agendamentoModal.classList.remove("hidden");
    await popularClientesEservicos(isEdit);

    if (isEdit && id != null) {
      agendamentoModalTitle.textContent = "Editar Agendamento";
      try {
        const res = await fetch(`http://localhost:3000/api/private/agendamento/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Não foi possível obter agendamento");
        const a = await res.json();

        agendamentoId.value = a.id ?? "";
        if (isClienteSelect) clienteAgendamento.value = a.clienteId ?? a.cliente?.id ?? "";
        else clienteAgendamento.value = a.cliente?.nome || a.clienteNome || "";

        if (isServicoSelect) servicoAgendamento.value = a.servicoId ?? a.servico?.id ?? "";
        else servicoAgendamento.value = a.servico?.nome || a.servicoNome || "";

        if (funcionarioAgendamento) {
          funcionarioAgendamento.value = a.funcionario?.nome
            ? `${a.funcionario.nome} ${a.funcionario.sobrenome || ""}`.trim()
            : a.funcionarioNome || "";
        }

        dataPagamentos.value = a.data_hora ? new Date(a.data_hora).toISOString().split("T")[0] : a.data || "";
        horaAgendamento.value = a.data_hora ? new Date(a.data_hora).toTimeString().slice(0, 5) : a.hora || "";

        if (statusAgendamento) statusAgendamento.value = a.status ? String(a.status).charAt(0).toUpperCase() + String(a.status).slice(1) : "";
        if (observacoesAgendamento) observacoesAgendamento.value = a.observacao || a.observacoes || "";

        if (sobrenomeAgendamento) sobrenomeAgendamento.value = a.cliente?.sobrenome || "";
        if (emailAgendamento) emailAgendamento.value = a.cliente?.email || "";

      } catch (err) {
        console.error("abrirModalAgendamento:", err);
        if (typeof showToast === "function") showToast("Erro ao carregar dados do agendamento", "error");
        agendamentoModal.classList.add("hidden");
      }
    } else {
      agendamentoModalTitle.textContent = "Adicionar Agendamento";
      agendamentoForm.reset();
      agendamentoId.value = "";
      if (statusAgendamento) statusAgendamento.value = "Pendente";
      if (funcionarioAgendamento) funcionarioAgendamento.value = "";
    }
  }
  window.abrirModalAgendamento = abrirModalAgendamento;

  if (cancelAgendamentoModal) {
    cancelAgendamentoModal.addEventListener("click", () => {
      if (agendamentoModal) agendamentoModal.classList.add("hidden");
    });
  }

  window.deletarAgendamento = function (id) {
    if (!confirmAgendamentoModal) return;
    agendamentoIdParaDeletar = id;
    confirmAgendamentoModal.classList.remove("hidden");
  };

  if (cancelDeleteAgendamento) {
    cancelDeleteAgendamento.addEventListener("click", () => {
      agendamentoIdParaDeletar = null;
      if (confirmAgendamentoModal) confirmAgendamentoModal.classList.add("hidden");
    });
  }

  if (confirmDeleteAgendamento) {
    confirmDeleteAgendamento.addEventListener("click", async () => {
      if (!agendamentoIdParaDeletar) return;
      if (confirmAgendamentoModal) confirmAgendamentoModal.classList.add("hidden");
      try {
        const res = await fetch(`http://localhost:3000/api/private/agendamento/${agendamentoIdParaDeletar}`, {
          method: "DELETE",
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Erro ao deletar agendamento");
        carregarAgendamentos();
      } catch (err) { console.error(err); }
      finally { agendamentoIdParaDeletar = null; }
    });
  }

  if (agendamentosLink) {
    agendamentosLink.addEventListener("click", (e) => {
      e?.preventDefault();
      document.querySelectorAll("#dashboard > div").forEach(div => div.classList.add("hidden"));
      agendamentosContainer.classList.remove("hidden");
      carregarAgendamentos();
      popularClientesEservicos(false).catch(() => { });
    });
  }

  // BUSCA / FILTRO
  if (searchAgendamento) {
    searchAgendamento.addEventListener("input", () => {
      carregarAgendamentos().then(() => {
        const q = searchAgendamento.value.toLowerCase().trim();
        if (!q) return;
        const rows = Array.from(agendamentosTableBody.querySelectorAll("tr"));
        let visibleCount = 0;
        rows.forEach(tr => {
          const match = tr.innerText.toLowerCase().includes(q);
          tr.style.display = match ? "" : "none";
          if (match) visibleCount++;
        });
        if (visibleCount === 0) {
          agendamentosTableBody.innerHTML = `<tr><td colspan="9" class="text-center py-4 text-gray-500">Nenhum agendamento encontrado.</td></tr>`;
        }
      });
    });
  }

  if (filterStatusAgendamento) {
    filterStatusAgendamento.addEventListener("change", () => {
      const status = filterStatusAgendamento.value.toLowerCase();
  
      const rows = Array.from(
        agendamentosTableBody.querySelectorAll("tr")
      ).filter(tr => tr.id !== "agendamentoEmptyRow");
  
      let visibleCount = 0;
  
      rows.forEach(tr => {
        const statusCell = tr.children[6]?.innerText.toLowerCase() || "";
  
        if (!status || statusCell.includes(status)) {
          tr.classList.remove("hidden");
          visibleCount++;
        } else {
          tr.classList.add("hidden");
        }
      });
  
      const emptyRow = document.getElementById("agendamentoEmptyRow");
  
      if (emptyRow) {
        if (visibleCount === 0) {
          emptyRow.classList.remove("hidden");
        } else {
          emptyRow.classList.add("hidden");
        }
      }
    });
  }

  // FORMULÁRIO SUBMIT
  if (agendamentoForm) {
    agendamentoForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const clienteValue = (isClienteSelect ? clienteAgendamento.value : clienteAgendamento.value?.trim()) || "";
      const servicoValue = (isServicoSelect ? servicoAgendamento.value : servicoAgendamento.value?.trim()) || "";
      const dataVal = dataPagamentos.value;
      const horaVal = horaAgendamento.value;
      const statusVal = statusAgendamento?.value;
      const obsVal = observacoesAgendamento?.value?.trim();
      const sobrenomeVal = sobrenomeAgendamento?.value?.trim() || "";
      const emailVal = emailAgendamento?.value?.trim() || "";
      const funcionarioVal = funcionarioAgendamento?.value;

      if (!clienteValue) return  showToast("Informe o cliente.", "error") 
      if (!servicoValue) return  showToast("Informe o serviço.", "error") 
      if (!dataVal) return  showToast("Informe a data.", "error")  
      if (!horaVal) return  showToast("Informe a hora.", "error") 

        //  Validação de horário permitido 
      const MIN_HORA = "08:00";
      const MAX_HORA = "20:00";

      if (horaVal < MIN_HORA || horaVal > MAX_HORA) {
        return showToast(`Hora inválida! Escolha um horário entre ${MIN_HORA} e ${MAX_HORA}.`, "error")
          
      }
        
      const payload = {};
      if (isClienteSelect) payload.clienteId = parseInt(clienteValue);
      else { payload.clienteNome = clienteValue; payload.clienteSobrenome = sobrenomeVal; payload.clienteEmail = emailVal; }
      if (isServicoSelect) payload.servicoId = parseInt(servicoValue);
      else payload.servicoNome = servicoValue;
      if (funcionarioVal) payload.funcionarioNome = funcionarioVal.trim();

      const combined = new Date(`${dataVal}T${horaVal}`);
      if (!isNaN(combined)) payload.data_hora = combined.toISOString();
      else { payload.data = dataVal; payload.hora = horaVal; }

      if (statusVal) payload.status = String(statusVal).toLowerCase();
      if (obsVal) payload.observacao = obsVal;

      const saveBtn = agendamentoForm.querySelector('button[type="submit"]');
      try {
        disableForm(true);
        setSavingState(saveBtn, true);

        const id = agendamentoId.value;
        const url = id ? `http://localhost:3000/api/private/agendamento/${id}` : "http://localhost:3000/api/private/agendamento/cadastrar";
        const method = id ? "PUT" : "POST";

        const res = await fetch(url, {
          method,
          headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
          body: JSON.stringify(payload)
        });

        const resJson = await res.json().catch(() => ({}));
        if (!res.ok) throw new Error(resJson.erro || resJson.message || `Erro ${res.status}`);

        if (typeof showToast === "function") showToast(id ? "Agendamento atualizado com sucesso" : "Agendamento criado com sucesso", "success");
        if (agendamentoModal) agendamentoModal.classList.add("hidden");
        carregarAgendamentos();

      } catch (err) {
        console.error("salvarAgendamento:", err);
        if (typeof showToast === "function") showToast("Erro ao salvar agendamento", "error");
      } finally {
        disableForm(false);
        setSavingState(saveBtn, false);
      }
    });
  }

})();


