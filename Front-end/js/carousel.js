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


// ===== Carrossel dos Serviços =====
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