//SCRIPT DO CARROSSE
    const slides = document.querySelectorAll('.carousel-slide');
    const indicatorsContainer = document.querySelector('.carousel-indicators');
    let current = 0;

    // Criar os botões indicadores
    slides.forEach((_, index) => {
      const btn = document.createElement('button');
      btn.addEventListener('click', () => showSlide(index));
      indicatorsContainer.appendChild(btn);
    });
    const indicators = indicatorsContainer.querySelectorAll('button');
    indicators[0].classList.add('active');

    function showSlide(index) {
      slides.forEach((slide, i) => {
        slide.style.opacity = i === index ? '1' : '0';
      });
      indicators.forEach(btn => btn.classList.remove('active'));
      indicators[index].classList.add('active');
      current = index;
    }

    document.getElementById('next').addEventListener('click', () => {
      current = (current + 1) % slides.length;
      showSlide(current);
    });

    document.getElementById('prev').addEventListener('click', () => {
      current = (current - 1 + slides.length) % slides.length;
      showSlide(current);
    });

    setInterval(() => {
      current = (current + 1) % slides.length;
      showSlide(current);
    }, 4000);


