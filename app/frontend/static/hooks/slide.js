document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".publication-slide");
  const dots = document.querySelectorAll(".carousel-dot");
  const prevButton = document.getElementById("carousel-prev");
  const nextButton = document.getElementById("carousel-next");

  let currentSlide = 0;
  let autoplay;

  function showSlide(index) {
    currentSlide = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      if (i === currentSlide) {
        slide.classList.remove("opacity-0", "pointer-events-none");

        slide.classList.add("opacity-100");
      } else {
        slide.classList.remove("opacity-100");

        slide.classList.add("opacity-0", "pointer-events-none");
      }
    });

    dots.forEach((dot, i) => {
      if (i === currentSlide) {
        dot.classList.remove("w-5", "bg-white/40");

        dot.classList.add("w-10", "bg-white");
      } else {
        dot.classList.remove("w-10", "bg-white");

        dot.classList.add("w-5", "bg-white/40");
      }
    });
  }

  function nextSlide() {
    showSlide(currentSlide + 1);
  }

  function prevSlide() {
    showSlide(currentSlide - 1);
  }

  function startAutoplay() {
    autoplay = setInterval(nextSlide, 7000);
  }

  function resetAutoplay() {
    clearInterval(autoplay);

    startAutoplay();
  }

  nextButton.addEventListener("click", () => {
    nextSlide();

    resetAutoplay();
  });

  prevButton.addEventListener("click", () => {
    prevSlide();

    resetAutoplay();
  });

  dots.forEach((dot) => {
    dot.addEventListener("click", () => {
      showSlide(Number(dot.dataset.slideTo));

      resetAutoplay();
    });
  });

  showSlide(0);

  startAutoplay();
});
