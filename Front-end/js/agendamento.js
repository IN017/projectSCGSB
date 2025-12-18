document.addEventListener("DOMContentLoaded", () => {

  // CONFIG
  const API_BASE = "http://localhost:3000";
  const AGENDAMENTO_API = `${API_BASE}/api/private/agendamento`;
  const token = localStorage.getItem("token") || "";

  // ELEMENTOS
  const servicoInfoEl = document.getElementById("servico-info");
  const horariosContainer = document.getElementById("horarios");
  const form = document.getElementById("form-agendamento");
  const dataInput = document.getElementById("data");
  const tabelaEl = document.getElementById("tabela-agendamentos");
  const modalEditar = document.getElementById("modal-editar");

  // Modal confirmação
  const confirmModal = document.getElementById("confirm-modal");
  const confirmTitle = document.getElementById("confirm-modal-title");
  const confirmBody = document.getElementById("confirm-modal-body");
  const confirmOk = document.getElementById("confirm-ok");
  const confirmCancel = document.getElementById("confirm-cancel");

  // TOAST
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "fixed bottom-6 right-6 z-50 pointer-events-none";
    document.body.appendChild(toast);
  }

  function showToast(msg, type = "success", duration = 3000) {
    toast.innerHTML = `<div class="px-4 py-3 rounded-lg shadow-lg text-white ${
      type === "error" ? "bg-red-600" : "bg-green-600"
    }">${msg}</div>`;
    toast.style.pointerEvents = "auto";
    setTimeout(() => {
      toast.innerHTML = "";
      toast.style.pointerEvents = "none";
    }, duration);
  }

  // HELPERS
  const escapeHtml = s => s ? String(s).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#039;") : "";
  const isoForDateAndTime = (dateStr,timeStr) => new Date(`${dateStr}T${timeStr}:00`).toISOString();
  const clearSelectedHourHighlight = () => document.querySelectorAll("#horarios button").forEach(b=>b.classList.remove("bg-blue-600","text-white"));

  // HORÁRIOS BASE
  const horariosBase = ["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"];
  let horaSelecionada = null;
  let servicoId = null;
  let funcionarioId = null;
  let editId = null;

  // FUNÇÕES
  function renderServicoInfo() {
    const params = new URLSearchParams(window.location.search);
    servicoId = params.get("servicoId");
    funcionarioId = params.get("funcionarioId");
  
    const nome = params.get("servico") ? decodeURIComponent(params.get("servico")) : "Serviço";
    const descricao = params.get("descricao") ? decodeURIComponent(params.get("descricao")) : "";
    const profissional = params.get("profissional") ? decodeURIComponent(params.get("profissional")) : "";
    const preco = params.get("preco") ? decodeURIComponent(params.get("preco")) : "";
  
    if (!servicoId || !funcionarioId) {
      showToast("Erro: Serviço ou profissional não definido.", "error");
      servicoInfoEl.innerHTML = "<p class='text-red-600 font-semibold'>Serviço inválido. Volte à página de cortes.</p>";
      return;
    }
  
    servicoInfoEl.innerHTML = `
      <h3 class="text-xl font-semibold text-blue-700">${escapeHtml(nome)}</h3>
      <p class="text-gray-600 text-sm mb-2">${escapeHtml(descricao)}</p>
      <div class="flex justify-between items-center text-gray-700">
        <span>${escapeHtml(profissional)}</span>
        <span class="font-bold text-blue-600 text-lg">${escapeHtml(preco)}</span>
      </div>
    `;
  }

  function renderHorarios(horariosDisponiveis = horariosBase) {
    horariosContainer.innerHTML = "";
    horariosDisponiveis.forEach(hora => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.textContent = hora;
      btn.className = "border border-gray-300 rounded-lg px-3 py-2 hover:bg-blue-600 hover:text-white transition";
      btn.addEventListener("click", () => {
        if (btn.disabled) return;
        clearSelectedHourHighlight();
        btn.classList.add("bg-blue-600", "text-white");
        horaSelecionada = hora;
      });
      horariosContainer.appendChild(btn);
    });
  }

  // Ajuste para verificar horários ocupados de TODOS os clientes
  async function obterHorariosOcupados(dataIsoDate) {
    if (!funcionarioId) return [];
    try {
      const res = await fetch(`${AGENDAMENTO_API}/funcionario/${funcionarioId}?data=${dataIsoDate}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      if (!res.ok) return [];
      const ocupados = await res.json(); // deve retornar ["08:00","09:00",...]
      return ocupados;
    } catch (err) {
      console.error("obterHorariosOcupados:", err);
      return [];
    }
  }

  async function atualizarAgenda(data) {
    if (!data) return;
    
    const hoje = new Date();
    const dataSelecionada = new Date(data + "T00:00");
  
    if (dataSelecionada < new Date(hoje.toDateString())) {
      showToast("Não é possível selecionar uma data passada.", "error");
      dataInput.value = "";
      return;
    }
  
    horaSelecionada = null;
  
    // Filtra horários possíveis para hoje (não permite horários passados)
    let horariosDisponiveis = horariosBase.filter(hora => {
      if (dataSelecionada.toDateString() !== hoje.toDateString()) return true;
      const [h,m] = hora.split(":").map(Number);
      const horaCompleta = new Date();
      horaCompleta.setHours(h,m,0,0);
      return horaCompleta > hoje;
    });
  
    renderHorarios(horariosDisponiveis);
  
    // Verifica com o back-end se cada horário está ocupado
    const promises = horariosDisponiveis.map(async hora => {
      try {
        const data_horaIso = isoForDateAndTime(data, hora);
        const res = await fetch(`${AGENDAMENTO_API}/verificar?funcionarioId=${funcionarioId}&data_hora=${data_horaIso}`, {
          headers: { Authorization: `Bearer ${token}` }
        });
        if (!res.ok) return false;
        const json = await res.json();
        return { hora, ocupado: json.ocupado };
      } catch(err) {
        console.error("Erro ao verificar horário:", err);
        return { hora, ocupado: false };
      }
    });
  
    const resultados = await Promise.all(promises);
  
    // Bloqueia os horários ocupados
    document.querySelectorAll("#horarios button").forEach(btn => {
      const r = resultados.find(r => r.hora === btn.textContent);
      if (r && r.ocupado) {
        btn.disabled = true;
        btn.classList.add("opacity-50", "cursor-not-allowed", "line-through");
      }
    });
  }

  async function submitAgendamento(ev) {
    ev.preventDefault();
    if (!token) return showToast("Precisas estar logado para agendar.", "error");
    if (!servicoId || !funcionarioId) return showToast("Erro: serviço ou profissional inválido.", "error");
    if (!dataInput.value) return showToast("Seleciona uma data.", "error");
    if (!horaSelecionada) return showToast("Seleciona um horário.", "error");

    const payload = JSON.parse(atob(token.split(".")[1]));
    const clienteId = payload?.id;
    if (!clienteId) return showToast("Erro: token inválido.", "error");

    const payloadAg = {
      clienteId: parseInt(clienteId),
      servicoId: parseInt(servicoId),
      funcionarioId: parseInt(funcionarioId),
      data_hora: isoForDateAndTime(dataInput.value, horaSelecionada),
      observacao: (form.querySelector("textarea[name='observacao']") || { value:"" }).value.trim(),
      status: "pendente"
    };

    try {
      const res = await fetch(`${AGENDAMENTO_API}/cadastrar`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(payloadAg)
      });
      if (!res.ok) throw new Error("Erro ao criar agendamento");

      showToast("Agendamento criado com sucesso!", "success");
      form.reset();
      clearSelectedHourHighlight();
      await carregarMeusAgendamentos();
    } catch(err) {
      console.error(err);
      showToast("Erro ao criar agendamento.", "error");
    }
  }

  //  Confirmação, editar e eliminar 
  function mostrarConfirmacao({ title="Confirmar", body="Deseja continuar?", okText="Confirmar", okClass="bg-red-600", onConfirm }) {
    confirmTitle.textContent = title;
    confirmBody.textContent = body;
    confirmOk.textContent = okText;
    confirmOk.className = `px-4 py-2 rounded text-white ${okClass} hover:opacity-90`;
    confirmModal.classList.remove("hidden");
    confirmModal.classList.add("flex");

    function limpar() {
      confirmOk.removeEventListener("click", handleOk);
      confirmCancel.removeEventListener("click", handleCancel);
      confirmModal.classList.remove("flex");
      confirmModal.classList.add("hidden");
    }
    function handleOk() { limpar(); if(typeof onConfirm==="function") onConfirm(); }
    function handleCancel() { limpar(); }
    confirmOk.addEventListener("click", handleOk);
    confirmCancel.addEventListener("click", handleCancel);
  }

  async function eliminarAgendamento(id) {
    mostrarConfirmacao({
      title: "Eliminar agendamento",
      body: "Tem a certeza que pretende eliminar este agendamento? Esta ação não pode ser desfeita.",
      okText: "Eliminar",
      okClass: "bg-red-600",
      onConfirm: async () => {
        try {
          const res = await fetch(`${AGENDAMENTO_API}/${id}`, { method: "DELETE", headers:{ Authorization:`Bearer ${token}` } });
          if (!res.ok) throw new Error("Erro ao eliminar");
          showToast("Agendamento eliminado!", "success");
          await carregarMeusAgendamentos();
        } catch(err) { console.error(err); showToast("Erro ao eliminar agendamento.", "error"); }
      }
    });
  }

  async function carregarMeusAgendamentos() {
    if (!token) return;
    let payload;
    try { payload = JSON.parse(atob(token.split(".")[1])); } 
    catch(err) { tabelaEl.innerHTML = `<tr><td colspan="5" class="text-center p-4 text-red-600">Erro no token.</td></tr>`; return; }
    const clienteId = payload.id;

    tabelaEl.innerHTML = `<tr><td colspan="5" class="text-center p-4 text-gray-500">Carregando...</td></tr>`;

    try {
      const res = await fetch(`${AGENDAMENTO_API}/cliente`, { headers: { Authorization:`Bearer ${token}` } });
      if (!res.ok) throw new Error("Erro ao buscar agendamentos");
      const lista = await res.json();

      if (!Array.isArray(lista) || lista.length===0) {
        tabelaEl.innerHTML = `<tr><td colspan="8" class="text-center py-4 text-gray-500">Nenhum agendamento encontrado.</td></tr>`;
        return;
      }

      let rowsHtml = "";
      lista.forEach(a => {
        const data = new Date(a.data_hora);
        const d = data.toLocaleDateString("pt-PT");
        const h = data.toLocaleTimeString("pt-PT",{hour:"2-digit",minute:"2-digit"});
        const servicoNome = (a.servico?.nome || a.servico_nome) || "--";
        const funcionarioNome = (a.funcionario?.nome || a.funcionario_nome) || "--";

        rowsHtml += `
          <tr class="border-b hover:bg-gray-50 transition">
            <td class="px-4 py-3">${escapeHtml(d)}</td>
            <td class="px-4 py-3">${escapeHtml(h)}</td>
            <td class="px-4 py-3">${escapeHtml(servicoNome)}</td>
            <td class="px-4 py-3">${escapeHtml(funcionarioNome)}</td>
            <td class="px-4 py-3 text-center">
            <div class="inline-flex gap-3">
                <button class="atualizar text-blue-600 hover:text-blue-700" data-id="${a.id}"><i class="fa fa-edit "></i></button>
                <button class="eliminar text-red-600 hover:text-red-700" data-id="${a.id}"><i class="fa fa-trash"></i></button>
              </div>
            </td>
          </tr>
        `;
      });

      tabelaEl.innerHTML = rowsHtml;

      tabelaEl.querySelectorAll(".eliminar").forEach(btn => btn.addEventListener("click", ev => eliminarAgendamento(ev.currentTarget.dataset.id)));
      tabelaEl.querySelectorAll(".atualizar").forEach(btn => btn.addEventListener("click", ev => abrirModalEditar(ev.currentTarget.dataset.id)));

    } catch(err) { console.error(err); tabelaEl.innerHTML = `<tr><td colspan="5" class="text-center p-4 text-red-600">Erro ao carregar agendamentos</td></tr>`; }
  }

  function abrirModalEditar(id) {
    editId = id;
    modalEditar.classList.remove("hidden");
  }

  document.getElementById("cancelar-edit").onclick = () => modalEditar.classList.add("hidden");

  document.getElementById("salvar-edit").onclick = async () => {
    const novaData = document.getElementById("edit-data").value;
    const novaHora = document.getElementById("edit-hora").value;

    if (!novaData || !novaHora) return showToast("Preencha data e hora!", "error");

    const MIN_HORA = "08:00";
    const MAX_HORA = "20:00";

    if (novaHora < MIN_HORA || novaHora > MAX_HORA) {
      return showToast(`Hora não permitida! Estamos aberto das ${MIN_HORA} até ${MAX_HORA}.`, "error");
    }

    try {
      const res = await fetch(`${AGENDAMENTO_API}/${editId}`, {
        method: "PUT",
        headers: { "Content-Type":"application/json", Authorization:`Bearer ${token}` },
        body: JSON.stringify({ data_hora: isoForDateAndTime(novaData,novaHora) })
      });
      if (!res.ok) throw new Error();
      showToast("Agendamento atualizado!", "success");
      modalEditar.classList.add("hidden");
      await carregarMeusAgendamentos();
    } catch(err) { 
      console.error(err); 
      showToast("Erro ao atualizar!", "error"); 
    }
  };

  // INIT
  (function init() {
    renderServicoInfo();
    const hojeStr = new Date().toISOString().split("T")[0];
    dataInput.setAttribute("min", hojeStr);
    dataInput.addEventListener("change", ()=>atualizarAgenda(dataInput.value));
    form.addEventListener("submit", submitAgendamento);

    const qDate = new URLSearchParams(window.location.search).get("date");
    if (qDate) {
      dataInput.value = qDate;
      atualizarAgenda(qDate);
    }

    renderHorarios();
    carregarMeusAgendamentos();
  })();

});