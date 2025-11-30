document.addEventListener("DOMContentLoaded", async () => {
  const sidebar = document.getElementById("sidebar");
  const dashboard = document.getElementById("dashboard");
  const closeBtn = document.getElementById("closeSidebar");
  const openBtn = document.getElementById("openSidebar");
  const logoutSidebar = document.getElementById("logoutSidebar");
  const logoutSidebar1 = document.getElementById("logoutSidebar1")
  const toastContainer = document.getElementById("toastContainer");

  // === Sidebar ===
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

  // === Logout ===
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

  // === Autenticação ===
  const token = localStorage.getItem("token");
  const adminData = JSON.parse(localStorage.getItem("admin"));

  if (!token || !adminData) {
    window.location.href = "login.html";
    return;
  }

  // Mostrar nome do admin
  document.getElementById("adminName").textContent = `${adminData.nome} ${adminData.sobrenome}`;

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

  // === Dropdown do usuário ===
  const userMenuBtn = document.getElementById("userMenuBtn");
  const userDropdown = document.getElementById("userDropdown");

  userMenuBtn.addEventListener("click", () => {
    userDropdown.classList.toggle("hidden");
  });

  window.addEventListener("click", (e) => {
    if (!userMenuBtn.contains(e.target) && !userDropdown.contains(e.target)) {
      userDropdown.classList.add("hidden");
    }
  });

  // === Toast notifications ===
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

  // === Gráfico ===
  const ctx = document.getElementById("lineChart").getContext("2d");
  new Chart(ctx, {
    type: "line",
    data: {
      labels: ["Jan", "Fev", "Mar", "Abr", "Mai", "Jun", "Jul", "Ago", "Set", "Out", "Nov", "Dez"],
      datasets: [
        {
          label: "Ganhos",
          data: [1200, 2100, 1600, 2600, 3200, 4100, 3800, 4300, 3700, 4600, 4900, 5200],
          borderColor: "#2563eb",
          backgroundColor: "rgba(37,99,235,0.1)",
          fill: true,
          tension: 0.4,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: { legend: { display: true }, tooltip: { enabled: true } },
      scales: { y: { beginAtZero: true } },
    },
  });


  async function carregarTotais() {
    const token = localStorage.getItem("token");

    try {
      // Total de clientes
      const resClientes = await fetch("http://localhost:3000/api/private/cliente/count", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      });
      const dataClientes = await resClientes.json();
      document.getElementById("totalClientes").textContent = dataClientes.count || 0;

      // Total de serviços
      const resServicos = await fetch("http://localhost:3000/api/private/servicos/count", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      });
      const dataServicos = await resServicos.json();
      document.getElementById("totalServicos").textContent = dataServicos.count || 0;

      // Total de Agendamentos
      const resAgendamentos = await fetch("http://localhost:3000/api/private/agendamento/count", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      });
      const dataAgendamentos = await resAgendamentos.json();
      document.getElementById("totalAgendamentos").textContent = dataAgendamentos.count || 0;

      // Total de Pagamento
      const resPagamentos = await fetch("http://localhost:3000/api/private/pagamento/count", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      });
      const dataPagamentos = await resPagamentos.json();
      document.getElementById("totalPagamentos").textContent = dataPagamentos.count || 0;


      // Total de Funcionario
      const resFuncionarios = await fetch("http://localhost:3000/api/private/funcionario/count", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        }
      });
      const dataFuncionarios = await resFuncionarios.json();
      document.getElementById("totalFuncionarios").textContent = dataFuncionarios.count || 0;


    } catch (error) {
      console.error("Erro ao carregar totais:", error);
    }
  }

  carregarTotais();
});



// === SEÇÃO DE CLIENTE ===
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

  // --- Garantir que o link de clientes funcione mesmo se mudar de nome no menu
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

  // --- Carregar clientes da API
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
        const ino = "corte de cabelo "

        tr.innerHTML = `
  <td class="px-4 py-2 w-1/8 text-center">${c.nome}</td>
  <td class="px-4 py-2 w-1/8 text-center">${c.sobrenome}</td>
  <td class="px-4 py-2 w-1/8 text-center">${c.email}</td>
  <td class="px-4 py-2 w-1/8 text-center">${c.telefone}</td>
  <td class="px-4 py-2 w-1/8 text-center">${c.servicos?.length || ino}</td>
  <td class="px-4 py-2 w-1/8 text-center">${c.agendamentos?.length || ino}</td>
  <td class="px-4 py-2 w-1/8 text-center">${c.pagamentos?.length || ino}</td>
  <td class="px-4 py-2 w-1/8 text-center">
    <div class="inline-flex gap-2 justify-center items-center">
      <button class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition shadow-sm"
        onclick="abrirModalCliente(${c.id}, true)">Atualizar</button>
      <button class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition shadow-sm"
        onclick="abrirConfirmarExclusao(${c.id})">Eliminar</button>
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



  // --- Abrir modal de cliente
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


  // --- Salvar cliente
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

  // --- Botão Cancelar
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


  // --- Confirmar exclusão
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

  /*if (searchCliente) {
    searchCliente.addEventListener("input", (e) => {
      // recarrega a tabela e filtra no front (pêssego: para grandes volumes faz filtro no backend)
      carregarClientes().then(() => {
        const q = e.target.value.toLowerCase();
        if (!q) return ; // nada a filtrar
        Array.from(clientesTableBody.querySelectorAll("#clientesTableBody tr")).forEach(tr => {
          const text = tr.innerText.toLowerCase();
          tr.style.display = text.includes(q) ? "" : clientesTableBody.innerHTML = `<tr><td colspan="8" class="text-center py-4 text-gray-500">Nenhum cliente encontrado.</td></tr>`;
        });
      });
    });
  }
  
 
  searchCliente.addEventListener("input", (e) => {
    const q = e.target.value.toLowerCase();
    document.querySelectorAll("#clientesTableBody tr").forEach((tr) => {
      tr.style.display = tr.textContent.toLowerCase().includes(q) ? "" : "none";
    });
  });*/

  if (searchCliente) {
    searchCliente.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const linhas = clientesTableBody.querySelectorAll("tr");

      let encontrou = false;

      // Remove mensagem antiga de "nenhum encontrado"
      const mensagem = clientesTableBody.querySelector(".nenhum-encontrado");
      if (mensagem) mensagem.remove();

      linhas.forEach(tr => {
        const nomeTd = tr.querySelector("td"); // primeira coluna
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
  const searchServico = document.getElementById("searchServico");

  const servicoErro = document.getElementById("servicoErro");

  if (!servicosLink || !servicosContainer || !servicosTableBody || !servicoForm) return;

  // Abrir página de serviços
  servicosLink.addEventListener("click", (e) => {
    e.preventDefault();
    document.querySelectorAll("#dashboard > div").forEach(div => div.classList.add("hidden"));
    servicosContainer.classList.remove("hidden");
    carregarServicos();
  });

  // --- Carregar serviços da API
  async function carregarServicos() {
    servicosTableBody.innerHTML = `
      <tr><td colspan="8" class="text-center py-4 text-gray-600">Carregando...</td></tr>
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
          <tr><td colspan="8" class="text-center py-4 text-gray-500">
            Nenhum serviço encontrado.
          </td></tr>`;
        return;
      }

      servicos.forEach(servico => {
        const tr = document.createElement("tr");
        tr.className = "hover:bg-gray-50 transition";
        tr.innerHTML = `
          <td class="px-4 py-2">${servico.nome}</td>
          <td class="px-4 py-2">${servico.descricao || "-"}</td>
          <td class="px-4 py-2">${servico.preco}</td>
          <td class="px-4 py-2">${servico.duracao} min</td>
          <td class="px-4 py-2 text-center acoes-col">
            <div class="inline-flex gap-2">
              <button class="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                onclick="abrirModalServico(${servico.id}, true)">Atualizar</button>
              <button class="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                onclick="abrirConfirmarExclusaoServico(${servico.id})">Eliminar</button>
            </div>
          </td>
        `;
        servicosTableBody.appendChild(tr);
      });

    } catch (error) {
      console.error("Erro carregarServicos:", error);
      servicosTableBody.innerHTML = `
        <tr><td colspan="8" class="text-center py-4 text-red-600">Erro ao carregar serviços.</td></tr>
      `;
      if (typeof showToast === "function") showToast("Erro ao carregar serviços", "error");
    }
  }

  // --- Abrir modal
  window.abrirModalServico = async function (id = null, isEdit = false) {
    servicoForm.reset();
    servicoErro.classList.add("hidden");
    servicoErro.textContent = "";
    servicoModal.classList.remove("hidden");

    if (isEdit && id != null) {
      servicoModalTitle.textContent = "Editar Serviço";
      try {
        const res = await fetch(`http://localhost:3000/api/private/servicos/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Erro ao obter serviço");
        const s = await res.json();
        servicoId.value = s.id;
        servicoNome.value = s.nome;
        servicoDescricao.value = s.descricao;
        servicoPreco.value = s.preco;
        servicoDuracao.value = s.duracao;
      } catch (err) {
        console.error("abrirModalServico:", err);
        if (typeof showToast === "function") showToast("Erro ao carregar serviço", "error");
      }
    } else {
      servicoModalTitle.textContent = "Adicionar Serviço";
      servicoId.value = "";
    }
  };

  if (addServicoBtn) addServicoBtn.addEventListener("click", () => abrirModalServico(null, false));
  if (cancelServicoModal) cancelServicoModal.addEventListener("click", () => servicoModal.classList.add("hidden"));

  // --- Salvar serviço
  servicoForm.addEventListener("submit", async e => {
    e.preventDefault();
    const id = servicoId.value;
    const preco = parseFloat(servicoPreco.value);
    const duracao = parseInt(servicoDuracao.value);

    if (!servicoNome.value.trim() || isNaN(preco) || preco <= 0 || isNaN(duracao) || duracao <= 0) {
      servicoErro.textContent = "Preencha todos os campos corretamente!";
      servicoErro.classList.remove("hidden");
      return;
    }

    const payload = {
      nome: servicoNome.value.trim(),
      descricao: servicoDescricao.value.trim(),
      preco,
      duracao
    };

    try {
      const url = id ? `http://localhost:3000/api/private/servicos/${id}` : `http://localhost:3000/api/private/servicos`;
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
        const msg = data?.erro || data?.message || "Erro ao salvar serviço";
        servicoErro.textContent = msg;
        servicoErro.classList.remove("hidden");
        return;
      }

      if (typeof showToast === "function") showToast(id ? "Serviço atualizado" : "Serviço criado", "success");
      servicoModal.classList.add("hidden");
      await carregarServicos(); // atualiza imediatamente

    } catch (err) {
      console.error("Erro salvarServico:", err);
      servicoErro.textContent = "Erro ao comunicar com o servidor";
      servicoErro.classList.remove("hidden");
    }

  });

  // --- Modal de confirmação para deletar serviço ---
  // usamos os ids do HTML: confirmServicoModal, cancelDeleteServico, confirmDeleteServico
  const confirmServicoModal = document.getElementById("confirmServicoModal");
  const cancelDeleteServicoEl = document.getElementById("cancelDeleteServico");
  const confirmDeleteServicoEl = document.getElementById("confirmDeleteServico");

  let idToDelete = null;

  // Abrir modal de confirmação
  window.abrirConfirmarExclusaoServico = function (id) {
    idToDelete = id;
    if (confirmServicoModal) confirmServicoModal.classList.remove("hidden");
  };

  // Cancelar exclusão
  if (cancelDeleteServicoEl) cancelDeleteServicoEl.addEventListener("click", () => {
    confirmServicoModal.classList.add("hidden");
    idToDelete = null;
  });

  // Confirmar exclusão
  if (confirmDeleteServicoEl) confirmDeleteServicoEl.addEventListener("click", async () => {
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

      await carregarServicos(); // atualiza imediatamente
    } catch (err) {
      console.error("Erro deletarServico:", err);
      if (typeof showToast === "function") showToast("Erro ao deletar serviço", "error");
    }
  });

  // Filtro de Serviços na tabela  
  if (searchServico) {
    searchServico.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const linhas = servicosTableBody.querySelectorAll("tr");

      let encontrou = false;

      // Remove mensagem antiga de "nenhum encontrado"
      const mensagem = servicosTableBody.querySelector(".nenhum-encontrado");
      if (mensagem) mensagem.remove();

      linhas.forEach(tr => {
        const nomeTd = tr.querySelector("td"); // primeira coluna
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
            Nenhum serviço encontrado.
          </td>
        `;

        servicosTableBody.appendChild(row);
      }
    });
  }



});

/* pagamentos.js - módulo organizado */
(function () {
  // Elementos
  const pagamentosLink = document.getElementById("menuPagamentos");
  const pagamentosContainer = document.getElementById("pagamentosContainer");
  const pagamentosTableBody = document.getElementById("pagamentosTableBody");

  const addPagamentoBtn = document.getElementById("addPagamentoBtn");
  const pagamentoModal = document.getElementById("pagamentoModal");
  const pagamentoModalTitle = document.getElementById("pagamentoModalTitle");
  const cancelPagamentoModal = document.getElementById("cancelPagamentoModal");
  const pagamentoForm = document.getElementById("pagamentoForm");
  const savePagamentoBtn = document.getElementById("savePagamentoBtn");

  const pagamentoId = document.getElementById("pagamentoId");
  const clienteNome = document.getElementById("clienteNome");
  const servicoNome = document.getElementById("servicoNome");
  const valorPagamento = document.getElementById("valorPagamento");
  const dataPagamento = document.getElementById("dataPagamento");
  const formaPagamento = document.getElementById("formaPagamento");
  const statusPagamento = document.getElementById("statusPagamento");

  const searchPagamento = document.getElementById("searchPagamento");
  const confirmPagamentoModal = document.getElementById("confirmPagamentoModal");
  const cancelDeletePagamentoEl = document.getElementById("cancelDeletePagamento");
  const confirmDeletePagamentoEl = document.getElementById("confirmDeletePagamento");

  let idToDelete = null;
  const token = localStorage.getItem("token");
  if (!token) {
    // não faz nada se não houver token
    console.warn("Token não encontrado — pagamentos não serão carregados.");
    return;
  }

  // Abrir a página de pagamentos no menu
  if (pagamentosLink) {
    pagamentosLink.addEventListener("click", (e) => {
      e?.preventDefault();
      document.querySelectorAll("#dashboard > div").forEach(div => div.classList.add("hidden"));
      pagamentosContainer.classList.remove("hidden");
      carregarPagamentos();
    });
  }

  /* ---------- Helpers ---------- */

  function abrirModal() {
    pagamentoForm.reset();
    pagamentoModal.classList.remove("hidden");
    // foco no campo cliente
    setTimeout(() => clienteNome?.focus(), 150);
  }

  function fecharModal() {
    pagamentoModal.classList.add("hidden");
  }

  function abrirConfirmModal() {
    confirmPagamentoModal.classList.remove("hidden");
  }

  function fecharConfirmModal() {
    confirmPagamentoModal.classList.add("hidden");
    idToDelete = null;
  }

  // limpa linha de "no-results" se existir
  function removerNoResults(tbody) {
    tbody.querySelectorAll(".no-results").forEach(el => el.remove());
  }

  /* ---------- Carregar Pagamentos ---------- */

  async function carregarPagamentos() {
    pagamentosTableBody.innerHTML = `<tr><td colspan="7" class="text-center py-4 text-gray-600">Carregando...</td></tr>`;

    try {
      const res = await fetch("http://localhost:3000/api/private/pagamento", {
        headers: { Authorization: `Bearer ${token}` }
      });

      if (!res.ok) {
        // tenta ler mensagem do servidor (se existir)
        let msg = `Erro ${res.status}`;
        try { const d = await res.json(); if (d?.erro) msg = d.erro; } catch {}
        throw new Error(msg);
      }

      const pagamentos = await res.json();
      pagamentosTableBody.innerHTML = "";

      // se vazio, mostrar mensagem consistente
      if (!Array.isArray(pagamentos) || pagamentos.length === 0) {
        pagamentosTableBody.innerHTML = `
          <tr class="no-results">
            <td colspan="7" class="text-center py-4 text-gray-500">Nenhum pagamento encontrado.</td>
          </tr>`;
        return;
      }

      pagamentos.forEach(p => {
        const dataText = p.data_pagamento ? new Date(p.data_pagamento).toLocaleDateString() : "—";
        const clienteTxt = p.clienteNome || p.clienteId || "—";
        const servicoTxt = p.servicoNome || "—";

        const tr = document.createElement("tr");
        tr.className = "hover:bg-gray-50 transition";

        tr.innerHTML = `
          <td class="px-4 py-2 whitespace-nowrap text-center">${escapeHtml(clienteTxt)}</td>
          <td class="px-4 py-2 whitespace-nowrap text-center">${escapeHtml(servicoTxt)}</td>
          <td class="px-4 py-2 whitespace-nowrap text-center">${p.valor ?? "—"}</td>
          <td class="px-4 py-2 whitespace-nowrap text-center">${dataText}</td>
          <td class="px-4 py-2 whitespace-nowrap text-center">${p.forma_pagamento || "—"}</td>
          <td class="px-4 py-2 whitespace-nowrap text-center">${p.status || "—"}</td>
          <td class="px-4 py-2 text-center">
            <div class="inline-flex gap-2 justify-center items-center">
              <button type="button" class="px-3 py-1 bg-green-600 text-white rounded-lg hover:bg-green-700"
                onclick="abrirModalPagamento(${p.id}, true)">Editar</button>
              <button type="button" class="px-3 py-1 bg-red-600 text-white rounded-lg hover:bg-red-700"
                onclick="abrirConfirmarExclusaoPagamento(${p.id})">Eliminar</button>
            </div>
          </td>
        `;
        pagamentosTableBody.appendChild(tr);
      });

    } catch (err) {
      console.error("carregarPagamentos:", err);
      pagamentosTableBody.innerHTML = `
        <tr class="no-results">
          <td colspan="7" class="text-center py-4 text-red-600">Erro ao carregar pagamentos.</td>
        </tr>`;
    }
  }

  /* ---------- Abrir / Preencher Modal (novo ou editar) ---------- */

  window.abrirModalPagamento = async function (id = null, isEdit = false) {
    pagamentoForm.reset();
    pagamentoModalTitle.textContent = isEdit ? "Editar Pagamento" : "Adicionar Pagamento";
    abrirModal();

    if (isEdit && id != null) {
      try {
        const res = await fetch(`http://localhost:3000/api/private/pagamento/${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) throw new Error("Não foi possível obter o pagamento");
        const p = await res.json();
        pagamentoId.value = p.id ?? "";
        clienteNome.value = p.clienteNome || "";
        servicoNome.value = p.servicoNome || "";
        valorPagamento.value = p.valor ?? "";
        dataPagamento.value = p.data_pagamento ? p.data_pagamento.split("T")[0] : "";
        formaPagamento.value = p.forma_pagamento || "dinheiro";
        statusPagamento.value = p.status || "Pendente";
      } catch (err) {
        console.error("abrirModalPagamento:", err);
        // Mantém modal aberto, mas sem dados
      }
    } else {
      pagamentoId.value = "";
    }
  };

  /* ---------- Fechar modal (cancel) ---------- */
  cancelPagamentoModal.addEventListener("click", fecharModal);
  // fechar também com ESC
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
      fecharModal();
      fecharConfirmModal();
    }
  });

  addPagamentoBtn.addEventListener("click", () => abrirModalPagamento(null, false));

  /* ---------- Salvar Pagamento (POST ou PUT) ---------- */
  pagamentoForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    // simples validação
    if (!clienteNome.value.trim() || !servicoNome.value.trim() || !valorPagamento.value) {
      alert("Preencha Cliente, Serviço e Valor.");
      return;
    }

    savePagamentoBtn.disabled = true;
    savePagamentoBtn.textContent = "Salvando...";

    const id = pagamentoId.value;
    const payload = {
      clienteNome: clienteNome.value.trim(),
      servicoNome: servicoNome.value.trim(),
      valor: parseFloat(valorPagamento.value) || 0,
      data_pagamento: dataPagamento.value || null,
      forma_pagamento: formaPagamento.value,
      status: statusPagamento.value.trim() || "Pendente"
    };

    try {
      const url = id ? `http://localhost:3000/api/private/pagamento/${id}` : "http://localhost:3000/api/private/pagamento";
      const method = id ? "PUT" : "POST";
      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(payload)
      });

      if (!res.ok) {
        // tenta ler erro do servidor
        const data = await res.json().catch(() => ({}));
        const msg = data?.erro || data?.message || `Erro ${res.status}`;
        throw new Error(msg);
      }

      fecharModal();
      carregarPagamentos();
    } catch (err) {
      console.error("salvarPagamento:", err);
      alert("Erro ao salvar pagamento: " + (err.message || ""));
    } finally {
      savePagamentoBtn.disabled = false;
      savePagamentoBtn.textContent = "Salvar";
    }
  });

  /* ---------- Exclusão com modal de confirmação ---------- */

  window.abrirConfirmarExclusaoPagamento = function (id) {
    idToDelete = id;
    abrirConfirmModal();
  };

  cancelDeletePagamentoEl.addEventListener("click", fecharConfirmModal);

  confirmDeletePagamentoEl.addEventListener("click", async () => {
    if (!idToDelete) return;
    try {
      const res = await fetch(`http://localhost:3000/api/private/pagamento/${idToDelete}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Erro ao deletar");
      fecharConfirmModal();
      carregarPagamentos();
    } catch (err) {
      console.error("deletarPagamento:", err);
      alert("Erro ao deletar pagamento.");
    }
  });

  /* ---------- Filtro de pesquisa (cliente, serviço, forma) ---------- */
  
  if (searchPagamento) {
    searchPagamento.addEventListener("input", (e) => {
      const q = e.target.value.toLowerCase().trim();
      const linhas = pagamentosTableBody.querySelectorAll("tr");

      let encontrou = false;

      // Remove mensagem antiga de "nenhum encontrado"
      const mensagem = pagamentosTableBody.querySelector(".nenhum-encontrado");
      if (mensagem) mensagem.remove();

      linhas.forEach(tr => {
        const nomeTd = tr.querySelector("td"); // primeira coluna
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
            Nenhum pagamento encontrado.
          </td>
        `;

        pagamentosTableBody.appendChild(row);
      }
    });
  }


  /* ---------- Pequeno utilitário para evitar XSS (escape de texto simples) ---------- */
  function escapeHtml(text) {
    if (text == null) return "";
    return String(text)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  // inicial (se quiser carregar automaticamente quando o script for executado):
  // carregarPagamentos();

})();

// === SEÇÃO DE AGENDAMENTOS (CORRIGIDO) ===
(function () {
  // --- SELECTORES (IDs conforme o HTML que enviaste) ---
  const agendamentosLink =
    document.getElementById("menuAgendamentos") ||
    Array.from(document.querySelectorAll("nav a")).find(a =>
      a.textContent.trim().toLowerCase().includes("agendamento")
    );

  const agendamentosContainer = document.getElementById("agendamentosContainer");
  const agendamentosTableBody = document.getElementById("agendamentosTableBody");

  const addAgendamentoBtn = document.getElementById("addAgendamentoBtn");
  const agendamentoModal = document.getElementById("agendamentoModal");
  const agendamentoModalTitle = document.getElementById("agendamentoModalTitle");
  const cancelAgendamentoModal = document.getElementById("cancelAgendamentoModal");
  const agendamentoForm = document.getElementById("agendamentoForm");

  const agendamentoId = document.getElementById("agendamentoId");
  // IDs corrigidos para bater com teu HTML
  const clienteAgendamento = document.getElementById("clienteAgendamento");
  const servicoAgendamento = document.getElementById("servicoAgendamento");
  const dataPagamentos = document.getElementById("dataPagamentos");
  const horaAgendamento = document.getElementById("horaAgendamento");
  const statusAgendamento = document.getElementById("statusAgendamento");
  const observacoesAgendamento = document.getElementById("observacoesAgendamento");

  // filtro / busca (existem no teu HTML)
  const searchAgendamento = document.getElementById("searchAgendamento");
  const filterStatusAgendamento = document.getElementById("filterStatusAgendamento");

  // detectar se cliente/servico são <select>
  const isClienteSelect = clienteAgendamento && clienteAgendamento.tagName === "SELECT";
  const isServicoSelect = servicoAgendamento && servicoAgendamento.tagName === "SELECT";

  // --- valida presença dos elementos essenciais ---
  if (!agendamentosContainer || !agendamentosTableBody || !agendamentoForm) {
    console.warn("Agendamentos: elementos HTML obrigatórios não encontrados. Verifica IDs no HTML.");
    return;
  }

  const token = localStorage.getItem("token");
  if (!token) {
    console.warn("Agendamentos: token não encontrado. O módulo irá inativar-se.");
    return;
  }

  // --- helpers ---
  function disableForm(flag = true) {
    Array.from(agendamentoForm.elements).forEach(el => el.disabled = flag);
  }
  function setSavingState(button, saving = true) {
    if (!button) return;
    button.disabled = saving;
    button.textContent = saving ? "Aguarde..." : "Salvar";
  }

  // --- abrir aba ---
  if (agendamentosLink) {
    agendamentosLink.addEventListener("click", (e) => {
      e?.preventDefault();
      document.querySelectorAll("#dashboard > div").forEach(div => div.classList.add("hidden"));
      agendamentosContainer.classList.remove("hidden");
      carregarAgendamentos();
      if (isClienteSelect || isServicoSelect) popularClientesEservicos().catch(() => { });
    });
  }

  // --- carregar agendamentos ---
  async function carregarAgendamentos() {
    try {
      agendamentosTableBody.innerHTML = `<tr><td class="px-4 py-2" colspan="7">Carregando...</td></tr>`;
      const res = await fetch("http://localhost:3000/api/private/agendamento", {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.erro || `Erro ${res.status} ao obter agendamentos`);
      }
      const dados = await res.json();
      agendamentosTableBody.innerHTML = "";

      (dados || []).forEach(item => {
        const clienteTxt = item.cliente?.nome || item.clienteNome || "—";
        const servicoTxt = item.servico?.nome || item.servicoNome || "—";

        // normalizar data/hora
        let dataIso = item.data_hora || item.data || null;
        let horaTxt = item.hora || "—";
        let dataTxt = "—";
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

        const statusTxt = item.status ? (String(item.status).charAt(0).toUpperCase() + String(item.status).slice(1)) : "—";
        const obsTxt = item.observacao || item.observacoes || item.observacoesAgendamento || "—";

        const tr = document.createElement("tr");
        tr.className = "border-b hover:bg-gray-100";
        tr.innerHTML = `
          <td class="px-4 py-2">${clienteTxt}</td>
          <td class="px-4 py-2">${servicoTxt}</td>
          <td class="px-4 py-2">${dataTxt}</td>
          <td class="px-4 py-2">${horaTxt}</td>
          <td class="px-4 py-2">${statusTxt}</td>
          <td class="px-4 py-2">${obsTxt}</td>
          <td class="px-4 py-2 text-center space-x-2">
            <button class="bg-green-500 text-white px-2 py-1 rounded hover:bg-green-600" onclick="abrirModalAgendamento(${item.id}, true)">Editar</button>
            <button class="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600" onclick="deletarAgendamento(${item.id})">Deletar</button>
          </td>
        `;
        agendamentosTableBody.appendChild(tr);
      });

      if ((dados || []).length === 0) {
        agendamentosTableBody.innerHTML = `<tr><td colspan="8" class="text-center py-4 text-gray-500">Nenhum agendamento encontrado.</td></tr>`;
      }
    } catch (err) {
      console.error("carregarAgendamentos:", err);
      agendamentosTableBody.innerHTML = `<tr><td class="px-4 py-2" colspan="7">Erro ao carregar agendamentos.</td></tr>`;
      if (typeof showToast === "function") showToast("Erro ao carregar agendamentos", "error");
    }
  }

  // --- popular selects (quando forem <select>) ---
  async function popularClientesEservicos() {
    try {
      if (isClienteSelect) {
        const resC = await fetch("http://localhost:3000/api/private/cliente", { headers: { Authorization: `Bearer ${token}` } });
        if (resC.ok) {
          const clientes = await resC.json();
          clienteAgendamento.innerHTML = `<option value="">-- selecione cliente --</option>` + clientes.map(c => `<option value="${c.id}">${c.nome} ${c.sobrenome}</option>`).join("");
        }
      }
      if (isServicoSelect) {
        // tenta duas variações de rota
        let resS = await fetch("http://localhost:3000/api/private/servico", { headers: { Authorization: `Bearer ${token}` } })
          .catch(() => fetch("http://localhost:3000/api/private/servicos", { headers: { Authorization: `Bearer ${token}` } }).catch(() => null));
        if (resS && resS.ok) {
          const servicos = await resS.json();
          servicoAgendamento.innerHTML = `<option value="">-- selecione serviço --</option>` + servicos.map(s => `<option value="${s.id}">${s.nome} — ${s.preco ?? ''}</option>`).join("");
        }
      }
    } catch (err) {
      console.warn("popularClientesEservicos:", err);
    }
  }

  // --- abrir modal (novo ou editar) ---
  addAgendamentoBtn.addEventListener("click", () => abrirModalAgendamento(null, false));

  async function abrirModalAgendamento(id = null, isEdit = false) {
    if (!agendamentoModal) return;
    agendamentoModal.classList.remove("hidden");
    if (isClienteSelect || isServicoSelect) await popularClientesEservicos();

    if (isEdit && id != null) {
      agendamentoModalTitle.textContent = "Editar Agendamento";
      try {
        const res = await fetch(`http://localhost:3000/api/private/agendamento/${id}`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        if (!res.ok) throw new Error("Não foi possível obter agendamento");
        const a = await res.json();

        agendamentoId.value = a.id ?? "";

        if (isClienteSelect) clienteAgendamento.value = a.clienteId ?? a.cliente?.id ?? "";
        else clienteAgendamento.value = a.cliente?.nome || a.clienteNome || "";

        if (isServicoSelect) servicoAgendamento.value = a.servicoId ?? a.servico?.id ?? "";
        else servicoAgendamento.value = a.servico?.nome || a.servicoNome || "";

        // data_hora preferencialmente
        if (a.data_hora) {
          const dt = new Date(a.data_hora);
          if (!isNaN(dt)) {
            dataPagamentos.value = dt.toISOString().split("T")[0];
            horaAgendamento.value = dt.toTimeString().slice(0, 5);
          } else {
            dataPagamentos.value = a.data || "";
            horaAgendamento.value = a.hora || "";
          }
        } else {
          dataPagamentos.value = a.data || "";
          horaAgendamento.value = a.hora || "";
        }

        // status e observacoes
        if (statusAgendamento) statusAgendamento.value = a.status ? String(a.status).charAt(0).toUpperCase() + String(a.status).slice(1) : "";
        if (observacoesAgendamento) observacoesAgendamento.value = a.observacao || a.observacoes || "";
      } catch (err) {
        console.error("abrirModalAgendamento:", err);
        if (typeof showToast === "function") showToast("Erro ao carregar dados do agendamento", "error");
        agendamentoModal.classList.add("hidden");
      }
    } else {
      agendamentoModalTitle.textContent = "Adicionar Agendamento";
      agendamentoForm.reset();
      agendamentoId.value = "";
      // garantir valores default
      if (statusAgendamento) statusAgendamento.value = "Pendente";
    }
  }
  window.abrirModalAgendamento = abrirModalAgendamento;

  // cancelar modal
  if (cancelAgendamentoModal) cancelAgendamentoModal.addEventListener("click", () => agendamentoModal.classList.add("hidden"));

  // --- submissão (criar / atualizar) ---
  agendamentoForm.addEventListener("submit", async (e) => {
    e.preventDefault();

    const clienteValue = (isClienteSelect ? clienteAgendamento.value : clienteAgendamento.value && clienteAgendamento.value.trim()) || "";
    const servicoValue = (isServicoSelect ? servicoAgendamento.value : servicoAgendamento.value && servicoAgendamento.value.trim()) || "";
    const dataVal = dataPagamentos.value;
    const horaVal = horaAgendamento.value;
    const statusVal = statusAgendamento ? statusAgendamento.value : "";
    const obsVal = observacoesAgendamento ? observacoesAgendamento.value.trim() : "";

    if (!clienteValue) return (typeof showToast === "function") ? showToast("Informe o cliente.", "error") : alert("Informe o cliente.");
    if (!servicoValue) return (typeof showToast === "function") ? showToast("Informe o serviço.", "error") : alert("Informe o serviço.");
    if (!dataVal) return (typeof showToast === "function") ? showToast("Informe a data.", "error") : alert("Informe a data.");
    if (!horaVal) return (typeof showToast === "function") ? showToast("Informe a hora.", "error") : alert("Informe a hora.");

    const payload = {};
    if (isClienteSelect) payload.clienteId = parseInt(clienteValue);
    else payload.clienteNome = clienteValue.trim();

    if (isServicoSelect) payload.servicoId = parseInt(servicoValue);
    else payload.servicoNome = servicoValue.trim();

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
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const resJson = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(resJson.erro || resJson.message || `Erro ${res.status}`);

      if (typeof showToast === "function") showToast(id ? "Agendamento atualizado com sucesso" : "Agendamento criado com sucesso", "success");
      agendamentoModal.classList.add("hidden");
      carregarAgendamentos();
    } catch (err) {
      console.error("salvarAgendamento:", err);
      if (typeof showToast === "function") showToast("Erro ao salvar agendamento", "error");
    } finally {
      disableForm(false);
      setSavingState(saveBtn, false);
    }
  });

  // --- deletar ---
  async function deletarAgendamento(id) {
    if (!confirm("Deseja realmente deletar este agendamento?")) return;
    try {
      const res = await fetch(`http://localhost:3000/api/private/agendamento/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) {
        const e = await res.json().catch(() => ({}));
        throw new Error(e.erro || `Erro ${res.status}`);
      }
      if (typeof showToast === "function") showToast("Agendamento deletado com sucesso", "success");
      carregarAgendamentos();
    } catch (err) {
      console.error("deletarAgendamento:", err);
      if (typeof showToast === "function") showToast("Erro ao deletar agendamento", "error");
    }
  }
  window.deletarAgendamento = deletarAgendamento;

  // --- busca e filtro (client-side leve) ---
  if (searchAgendamento) {
    searchAgendamento.addEventListener("input", () => {
      // recarrega a tabela e filtra no front (pêssego: para grandes volumes faz filtro no backend)
      carregarAgendamentos().then(() => {
        const q = searchAgendamento.value.toLowerCase().trim();
        if (!q) return; // nada a filtrar
        Array.from(agendamentosTableBody.querySelectorAll("tr")).forEach(tr => {
          const text = tr.innerText.toLowerCase();
          tr.style.display = text.includes(q) ? "" : agendamentosTableBody.innerHTML = `<tr><td colspan="8" class="text-center py-4 text-gray-500">Nenhum agendamento encontrado.</td></tr>`;
        });
      });
    });
  }

  if (filterStatusAgendamento) {
    filterStatusAgendamento.addEventListener("change", () => {
      const status = filterStatusAgendamento.value.toLowerCase();
      Array.from(agendamentosTableBody.querySelectorAll("tr")).forEach(tr => {
        if (!status) { tr.style.display = ""; return; }
        const statusCell = tr.children[4] ? tr.children[4].innerText.toLowerCase() : "";
        tr.style.display = statusCell.includes(status) ? "" : "none";
      });
    });
  }

})();