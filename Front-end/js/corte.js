document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll('.carousel-slide');
  const indicatorsContainer = document.querySelector('.carousel-indicators');
  let current = 0;

  //  CARROSSEL 
  slides.forEach((_, index) => {
    const btn = document.createElement('button');
    btn.className = "w-3 h-3 mx-1 rounded-full bg-gray-400 hover:bg-blue-600 transition";
    btn.addEventListener('click', () => showSlide(index));
    indicatorsContainer.appendChild(btn);
  });
  const indicators = indicatorsContainer.querySelectorAll('button');
  if(indicators[0]) indicators[0].classList.add('bg-blue-600');

  function showSlide(index) {
    slides.forEach((slide, i) => slide.style.opacity = i === index ? '1' : '0');
    indicators.forEach(btn => btn.classList.replace('bg-blue-600', 'bg-gray-400'));
    if(indicators[index]) indicators[index].classList.replace('bg-gray-400', 'bg-blue-600');
    current = index;
  }

  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 4000);

  //  FUNÇÃO AGENDAR 
  window.agendar = function(servicoId, funcionarioId, servico, descricao, profissional, preco) {
    const params = new URLSearchParams({
      servicoId,
      funcionarioId,
      servico,
      descricao,
      profissional,
      preco
    });
    window.location.href = `agendamento.html?${params.toString()}`;
  }

  //  BOTÕES AGENDAR 
  document.querySelectorAll('.agendar-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const servicoId = btn.dataset.servicoId;
      const funcionarioId = btn.dataset.funcionarioId;
      const servico = btn.dataset.servico;
      const descricao = btn.dataset.descricao;
      const profissional = btn.dataset.profissional;
      const preco = btn.dataset.preco;

      agendar(servicoId, funcionarioId, servico, descricao, profissional, preco);
    });
  });

});

document.addEventListener("DOMContentLoaded", async () => {
  const container = document.getElementById("servicoContainer");

  const params = new URLSearchParams(window.location.search);
  const categoriaId = params.get("categoriaId");

  if (!categoriaId) {
    container.innerHTML = `<p class="text-red-500">Categoria não encontrada.</p>`;
    return;
  }

  try {
    const res = await fetch(
      "http://localhost:3000/api/public/categoria/categorias-com-servicos"
    );

    if (!res.ok) throw new Error("Erro ao buscar categorias");

    const categorias = await res.json();

    const categoria = categorias.find(
      cat => String(cat.id) === categoriaId
    );

    if (!categoria) {
      container.innerHTML = `<p class="text-red-500">Categoria não encontrada.</p>`;
      return;
    }

    // Cabeçalho da categoria
    let html = `
      <div class="mb-6 text-center">
        <h2 class="text-3xl font-bold text-blue-700">
          ${categoria.nome}
        </h2>
        <p class="text-gray-600 mt-2">
          ${categoria.descricao || ""}
        </p>
      </div>

      <div id="servicosRow" class="flex overflow-x-auto gap-6 pb-4">
    `;

    // Serviços da categoria (cards horizontais)
    categoria.servicos.forEach(servico => {
      const imagemUrl = servico.imagem
        ? `http://localhost:3000/${servico.imagem}`
        : "";

      html += `
        <div class="flex-shrink-0 w-80 bg-white rounded-xl shadow-md p-6 hover:shadow-lg transition flex flex-col">
          
          <img 
            src="${imagemUrl}" 
            alt="${servico.nome}"
            class="w-full h-48 object-cover rounded-lg mb-4"
            onerror="this.style.display='none'"
          >

          <h3 class="text-xl font-semibold text-gray-800">
            ${servico.nome}
          </h3>

          <p class="text-gray-600 mt-2 flex-grow">
            ${servico.descricao || ""}
          </p>

          <p class="text-sm text-gray-500 mt-2">
             Duração: ${servico.duracao || "Não informada"}
          </p>

          <div class="flex justify-between items-center mt-4">
            <span class="font-bold text-blue-600">
              ${servico.preco} Kz
            </span>

                    <button
          onclick='abrirModalFuncionarios({
            id: ${servico.id},
            nome: "${servico.nome}",
            categoriaId: ${categoria.id}
          })'
          class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Agendar
        </button>
                  </div>
                </div>
              `;
    });

    html += `</div>`; 
    container.innerHTML = html;

    // Optional: Smooth scroll for wheel (para desktop)
    const servicosRow = document.getElementById("servicosRow");
    servicosRow.addEventListener("wheel", (e) => {
      e.preventDefault();
      servicosRow.scrollBy({ left: e.deltaY, behavior: "smooth" });
    });

  } catch (err) {
    console.error(err);
    container.innerHTML = `<p class="text-red-500">Erro ao carregar serviços.</p>`;
  }
});


///  MODAL FUNCIONÁRIOS 

let servicoSelecionado = null;

async function abrirModalFuncionarios(servico) {
  servicoSelecionado = servico;

  const modal = document.getElementById("modalFuncionarios");
  const tabela = document.getElementById("tabelaFuncionarios");

  modal.classList.remove("hidden");
  tabela.innerHTML = `
    <tr>
      <td colspan="4" class="p-4 text-center text-gray-500">
        Carregando funcionários...
      </td>
    </tr>
  `;

  try {
    const res = await fetch(
      `http://localhost:3000/api/public/funcionario/categoria/${servico.categoriaId}`
    );

    if (!res.ok) throw new Error("Erro ao buscar funcionários");

    const funcionarios = await res.json();

    if (!funcionarios.length) {
      tabela.innerHTML = `
        <tr>
          <td colspan="4" class="p-4 text-center text-red-500">
            Nenhum profissional disponível
          </td>
        </tr>
      `;
      return;
    }

    tabela.innerHTML = "";

    funcionarios.forEach(func => {
      tabela.innerHTML += `
        <tr class="border-t hover:bg-gray-50">
          <td class="p-3">${func.nome} ${func.sobrenome || ""}</td>
          <td class="p-3">${func.email}</td>
          <td class="p-3">${func.cargo}</td>
          <td class="p-3 text-center">
            <button
              onclick='selecionarFuncionario("${encodeURIComponent(JSON.stringify(func))}", "${encodeURIComponent(JSON.stringify(servicoSelecionado))}")'
              class="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
            >
              Selecionar
            </button>
          </td>
        </tr>
      `;
    });

  } catch (err) {
    console.error(err);
    tabela.innerHTML = `
      <tr>
        <td colspan="4" class="p-4 text-center text-red-500">
          Erro ao carregar funcionários
        </td>
      </tr>
    `;
  }
}

// Função corrigida para decodificar objetos e gerar a URL corretamente
function selecionarFuncionario(funcStr, servicoStr) {
  const func = JSON.parse(decodeURIComponent(funcStr));
  const servico = JSON.parse(decodeURIComponent(servicoStr));

  const params = new URLSearchParams({
    servicoId: servico.id,
    funcionarioId: func.id,
    servico: servico.nome || "",
    descricao: servico.descricao || "",
    preco: servico.preco || "",
    profissional: `${func.nome} ${func.sobrenome || ""}`
  });

  window.location.href = `agendamento.html?${params.toString()}`;
}

// FECHAR MODAL
document.getElementById("fecharModal").addEventListener("click", () => {
  document.getElementById("modalFuncionarios").classList.add("hidden");
});