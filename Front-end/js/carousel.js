document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".carousel-item");
  const dots = document.querySelectorAll(".dot");
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.classList.toggle("active", i === index);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === index);
    });
  }

  function nextSlide() {
    current = (current + 1) % slides.length;
    showSlide(current);
  }

  // Clique nas bolinhas
  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      current = i;
      showSlide(current);
    });
  });



  // Inicia o carrossel
  showSlide(current);
  setInterval(nextSlide, 5000);
});


//  Carrossel dos Serviços 
document.addEventListener("DOMContentLoaded", () => {
    const carousel = document.getElementById("serviceCarousel");
    const prev = document.getElementById("prevService");
    const next = document.getElementById("nextService");
  
    next.addEventListener("click", () => {
      carousel.scrollBy({ left: 300, behavior: "smooth" });
    });
  
    prev.addEventListener("click", () => {
      carousel.scrollBy({ left: -300, behavior: "smooth" });
    });
  });

  const serviceCarousel = document.getElementById('serviceCarousel');
document.getElementById('nextService').addEventListener('click', () => {
  serviceCarousel.scrollBy({ left: 320, behavior: 'smooth' });
});
document.getElementById('prevService').addEventListener('click', () => {
  serviceCarousel.scrollBy({ left: -320, behavior: 'smooth' });
});


  const slides = document.querySelectorAll('.carousel-slide');
  let current = 0;

  function showSlide(index) {
    slides.forEach((slide, i) => {
      slide.style.opacity = i === index ? '1' : '0';
    });
  }

  setInterval(() => {
    current = (current + 1) % slides.length;
    showSlide(current);
  }, 4000);

  document.addEventListener("DOMContentLoaded", async () => {
    const container = document.getElementById("serviceCarousel");
  
    try {
      const res = await fetch("http://localhost:3000/api/public/categoria/categorias-com-servicos");
      if (!res.ok) throw new Error("Erro ao carregar categorias");
  
      const categorias = await res.json();
  
      if (!Array.isArray(categorias) || categorias.length === 0) {
        container.innerHTML = `<p class="text-gray-500 text-center w-full">Nenhuma categoria disponível no momento.</p>`;
        return;
      }
  
      container.innerHTML = "";
      container.style.display = "flex";
      container.style.gap = "24px";
      container.style.overflowX = categorias.length > 3 ? "auto" : "hidden";
      container.style.padding = "1rem";
      container.style.flexWrap = "wrap";
      container.style.justifyContent = categorias.length === 1 ? "center" : "space-between";
  
      categorias.forEach(categoria => {
        const categoriaWrapper = document.createElement("div");
        const flexBasis = categorias.length <= 3 ? `calc(${100 / categorias.length}% - 16px)` : "320px";
  
        // Paleta de cores de fundo aleatórias para destaque
        const cores = [
          "from-blue-50 to-blue-100",
          "from-green-50 to-green-100",
          "from-yellow-50 to-yellow-100",
          "from-pink-50 to-pink-100",
          "from-purple-50 to-purple-100",
          "from-orange-50 to-orange-100"
        ];
        const corFundo = cores[Math.floor(Math.random() * cores.length)];
  
        categoriaWrapper.className = `
          flex-shrink-0 flex-grow
          min-w-[300px] md:min-w-[350px] lg:min-w-[400px]
          p-6 rounded-3xl shadow-xl
          hover:shadow-2xl transition transform hover:-translate-y-1
          bg-gradient-to-r ${corFundo}
          flex flex-col items-center
        `;
        categoriaWrapper.style.flexBasis = flexBasis;
  
        categoriaWrapper.innerHTML = `
          <div class="mb-6 text-center">
            <h3 class="text-3xl md:text-4xl font-extrabold text-blue-700 mb-2">
              ${categoria.nome}
            </h3>
            <p class="text-gray-600 text-lg md:text-xl">
              ${categoria.descricao || ""}
            </p>
          </div>
          <div class="flex flex-wrap justify-center gap-6 w-full">
            <!-- Cards de serviços -->
          </div>
        `;
  
        const servicosContainer = categoriaWrapper.querySelector("div.flex");
  
        if (categoria.servicos && categoria.servicos.length > 0) {
          categoria.servicos.forEach(servico => {
            const card = document.createElement("div");
  
            card.className = `
              flex-1 min-w-[280px] max-w-[320px]
              bg-white rounded-2xl shadow-md hover:shadow-xl transition transform hover:-translate-y-1
              flex flex-col overflow-hidden
            `;
  
            const imagemUrl = servico.imagem ? `http://localhost:3000/${servico.imagem}` : "";
  
            card.innerHTML = `
              <div class="w-full h-48 md:h-56 lg:h-64 overflow-hidden rounded-t-2xl">
                <img
                  src="${imagemUrl}"
                  alt="${servico.nome}"
                  class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                  onerror="this.style.display='none'"
                >
              </div>
  
              <div class="flex flex-col p-4 flex-grow">
                <h4 class="text-xl md:text-2xl font-semibold text-gray-800 mb-2 text-center">
                  ${servico.nome}
                </h4>
                <p class="text-gray-600 flex-grow mb-4 text-center">
                  ${servico.descricao || ""}
                </p>
                <div class="flex justify-between items-center mt-auto">
                  <span class="font-bold text-blue-600 text-lg md:text-xl">
                    ${servico.preco} Kz
                  </span>
                  <a href="../html/corte.html?categoriaId=${categoria.id}"
                     class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition">
                    Ver Mais
                  </a>
                </div>
              </div>
            `;
  
            servicosContainer.appendChild(card);
          });
        } else {
          servicosContainer.innerHTML = `<p class="text-gray-500 italic text-center w-full">Nenhum serviço disponível nesta categoria.</p>`;
        }
  
        container.appendChild(categoriaWrapper);
      });
  
    } catch (err) {
      console.error(err);
      container.innerHTML = `<p class="text-red-500 text-center w-full">Erro ao carregar categorias.</p>`;
    }
  });