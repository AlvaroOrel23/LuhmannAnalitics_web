function initScrollAnimations() {
  const animateElements = document.querySelectorAll(".animate-on-scroll");

  if (!animateElements.length) return;

  const observer = new IntersectionObserver(
    (entries, observer) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;

        // Quita las clases de estado inicial para revelar el elemento
        entry.target.classList.remove("opacity-0", "translate-y-5");
        observer.unobserve(entry.target);
      });
    },
    {
      threshold: 0.1,
    }
  );

  animateElements.forEach((element) => {
    observer.observe(element);
  });
}

// 1. Activa la animación en la carga inicial completa
document.addEventListener("DOMContentLoaded", initScrollAnimations);

// 2. Reactiva la animación cada vez que HTMX inyecta nuevo contenido
document.body.addEventListener("htmx:afterSwap", initScrollAnimations);