// ../js/agendamento.js
document.addEventListener("DOMContentLoaded", () => {

  // ---------- CONFIG ----------
  const API_BASE = "http://localhost:3000";
  const AGENDAMENTO_API = `${API_BASE}/api/private/agendamento`;
  const token = localStorage.getItem("token") || "";

  // ---------- ELEMENTOS DA UI ----------
  const servicoInfoEl = document.getElementById("servico-info");
  const horariosContainer = document.getElementById("horarios");
  const form = document.getElementById("form-agendamento");
  const agendaDiv = document.getElementById("agenda-profissional");
  const dataSpan = document.getElementById("data-selecionada");
  const dataInput = document.getElementById("data");

  // ---------- TOAST ----------
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.className = "fixed bottom-6 right-6 z-50 pointer-events-none";
    document.body.appendChild(toast);
  }

  function showToast(msg, type = "success", duration = 3000) {
    toast.innerHTML = `<div class="px-4 py-3 rounded-lg shadow-lg text-white ${type === "error" ? "bg-red-600" : "bg-green-600"}">${msg}</div>`;
    toast.style.pointerEvents = "auto";
    setTimeout(() => {
      toast.innerHTML = "";
      toast.style.pointerEvents = "none";
    }, duration);
  }

  function escapeHtml(s) {
    if (!s) return "";
    return String(s)
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function isoForDateAndTime(dateStr, timeStr) {
    return new Date(`${dateStr}T${timeStr}:00`).toISOString();
  }

  function formatDatePt(dateStr) {
    if (!dateStr) return "--/--/----";
    return dateStr.split("-").reverse().join("/");
  }

  function clearSelectedHourHighlight() {
    document.querySelectorAll("#horarios button").forEach(b => b.classList.remove("bg-blue-600", "text-white"));
  }

  // ---------- HORÁRIOS BASE ----------
  const horariosBase = ["08:00","09:00","10:00","11:00","12:00","13:00","14:00","15:00","16:00","17:00","18:00","19:00","20:00"];

  let horaSelecionada = null;
  let servicoId = null;
  let funcionarioId = null;

  // ---------- FUNÇÕES ----------

  function renderServicoInfo() {
    const params = new URLSearchParams(window.location.search);
    servicoId = params.get("servicoId");
    funcionarioId = params.get("funcionarioId");
    const nome = params.get("servico") || "Serviço";
    const descricao = params.get("descricao") || "";
    const profissional = params.get("profissional") || "";
    const preco = params.get("preco") || "";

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

  async function obterHorariosOcupados(dataIsoDate) {
    try {
      const res = await fetch(AGENDAMENTO_API, {
        headers: token ? { Authorization: `Bearer ${token}` } : {}
      });
      if (!res.ok) return [];
      const lista = await res.json();

      return lista
        .filter(a => {
          if (!a.data_hora) return false;
          const d = new Date(a.data_hora);
          const yyyy = d.getFullYear();
          const mm = String(d.getMonth() + 1).padStart(2, "0");
          const dd = String(d.getDate()).padStart(2, "0");
          const dateKey = `${yyyy}-${mm}-${dd}`;
          if (dateKey !== dataIsoDate) return false;

          if (funcionarioId && String(a.funcionarioId) !== String(funcionarioId)) return false;

          return true;
        })
        .map(a => {
          const d = new Date(a.data_hora);
          return `${String(d.getHours()).padStart(2,"0")}:${String(d.getMinutes()).padStart(2,"0")}`;
        });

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

    dataSpan.textContent = formatDatePt(data);
    horaSelecionada = null;

    let horariosDisponiveis = horariosBase.filter(hora => {
      if (dataSelecionada.toDateString() !== hoje.toDateString()) return true;
      const [h, m] = hora.split(":").map(x => parseInt(x, 10));
      const horaCompleta = new Date();
      horaCompleta.setHours(h, m, 0, 0);
      return horaCompleta > hoje;
    });

    renderHorarios(horariosDisponiveis);

    const ocupados = await obterHorariosOcupados(data);
    document.querySelectorAll("#horarios button").forEach(btn => {
      if (ocupados.includes(btn.textContent)) {
        btn.disabled = true;
        btn.classList.add("opacity-50", "cursor-not-allowed", "line-through");
      }
    });

    agendaDiv.innerHTML = ocupados.length === 0 ? "Nenhum horário ocupado nesta data" : ocupados.map(h => `<p>${h}</p>`).join("");
  }

  async function submitAgendamento(ev) {
    ev.preventDefault();
    if (!token) return showToast("Precisas estar logado para agendar.", "error");

    const dateVal = dataInput.value;
    if (!dateVal) return showToast("Seleciona uma data.", "error");
    if (!horaSelecionada) return showToast("Seleciona um horário.", "error");

    const payload = JSON.parse(atob(token.split(".")[1]));
    const clienteId = payload?.id; // Confirma que o campo do token é "id"
    if (!clienteId) return showToast("Erro: token inválido.", "error");
    if (!servicoId) return showToast("Erro: Serviço não definido.", "error");
    if (!funcionarioId) return showToast("Erro: Profissional não definido.", "error");

    const payloadAg = {
      clienteId: parseInt(clienteId),
      servicoId: parseInt(servicoId),
      funcionarioId: parseInt(funcionarioId),
      data_hora: isoForDateAndTime(dateVal, horaSelecionada),
      observacao: (form.querySelector("textarea[name='observacao']") || { value: "" }).value.trim(),
      status: "pendente"
    };

    try {
      const res = await fetch(`${AGENDAMENTO_API}/cadastrar`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(payloadAg)
      });

      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.erro || err.message || `Erro ${res.status}`);
      }

      await res.json();

      const btnHora = Array.from(document.querySelectorAll("#horarios button"))
        .find(b => b.textContent === horaSelecionada);
      if (btnHora) {
        btnHora.disabled = true;
        btnHora.classList.add("opacity-50", "cursor-not-allowed", "line-through");
      }

      agendaDiv.innerHTML += `<p>${horaSelecionada}</p>`;
      showToast("Agendamento criado com sucesso!", "success");

    } catch (err) {
      console.error("Erro ao criar agendamento:", err);
      showToast("Erro ao criar agendamento. Verifica a consola.", "error");
    }
  }

  // ---------- INIT ----------
  (function init() {
    renderServicoInfo();

    const hoje = new Date();
    const hojeStr = hoje.toISOString().split("T")[0];
    dataInput.setAttribute("min", hojeStr);

    dataInput.addEventListener("change", () => atualizarAgenda(dataInput.value));
    form.addEventListener("submit", submitAgendamento);

    const qDate = new URLSearchParams(window.location.search).get("date");
    if (qDate) {
      dataInput.value = qDate;
      atualizarAgenda(qDate);
    }

    renderHorarios();
  })();

});