document.addEventListener("DOMContentLoaded", () => {
    const btnMenu = document.getElementById("openMenu");
    const mobileMenu = document.getElementById("mobileMenu");
    const icon = btnMenu.querySelector("i");

    const toggleMenu = () => {
      if (mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.remove("hidden");
        mobileMenu.classList.add("show");
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-times");
      } else {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("show");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    };

    btnMenu.addEventListener("click", toggleMenu);

    // Fechar clicando fora do menu
    mobileMenu.addEventListener("click", (e) => {
      if (e.target === mobileMenu) {
        mobileMenu.classList.add("hidden");
        mobileMenu.classList.remove("show");
        icon.classList.remove("fa-times");
        icon.classList.add("fa-bars");
      }
    });
  });