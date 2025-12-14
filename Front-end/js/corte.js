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