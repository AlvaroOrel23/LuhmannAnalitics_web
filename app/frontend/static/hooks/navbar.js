// Transparencia del Navbar al hacer scroll
const navbar = document.getElementById("navbar");

if (navbar) {
  window.addEventListener("scroll", () => {
    if (window.scrollY > 20) {
      navbar.classList.add("bg-white/70", "shadow-md");
      navbar.classList.remove("bg-white/95", "shadow-sm");
    } else {
      navbar.classList.remove("bg-white/70", "shadow-md");
      navbar.classList.add("bg-white/95", "shadow-sm");
    }
  });
}

// Menú móvil
const menuBtn = document.getElementById("menu-btn");
const menuLista = document.getElementById("menu-lista");
const menuIcon = document.getElementById("menu-icon");

if (menuBtn && menuLista && menuIcon) {
  menuBtn.addEventListener("click", () => {
    const isOpen = !menuLista.classList.contains("hidden");

    menuLista.classList.toggle("hidden");

    menuBtn.setAttribute("aria-expanded", String(!isOpen));
    menuBtn.setAttribute(
      "aria-label",
      !isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación",
    );

    menuIcon.innerHTML = !isOpen
      ? '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M6 6l12 12M18 6L6 18" />'
      : '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 6h16M4 12h16M4 18h16" />';
  });

  menuLista.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 768) {
        menuLista.classList.add("hidden");
        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Abrir menú de navegación");

        menuIcon.innerHTML =
          '<path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.8" d="M4 6h16M4 12h16M4 18h16" />';
      }
    });
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth >= 768) {
      menuLista.classList.remove("hidden");
    } else if (menuBtn.getAttribute("aria-expanded") !== "true") {
      menuLista.classList.add("hidden");
    }
  });
}

// Subrayado de pestaña activa
function actualizarPestanaActiva() {
  const currentPath = window.location.pathname;
  const navLinks = document.querySelectorAll(".enlace-nav");

  navLinks.forEach((link) => {
    const targetUrl = link.getAttribute("hx-get") || link.getAttribute("href");

    // Si la ruta actual coincide con la URL del enlace
    if (targetUrl && currentPath.endsWith(targetUrl) && targetUrl !== "#") {
      link.classList.add("border-luhmann-azul", "font-semibold");
      link.classList.remove("border-transparent");
    } else {
      link.classList.remove("border-luhmann-azul", "font-semibold");
      link.classList.add("border-transparent");
    }
  });
}

// Comprobar pestaña activa al cargar la página
window.addEventListener("DOMContentLoaded", actualizarPestanaActiva);

// Actualizar subrayado cuando HTMX cambie la URL en el historial o el usuario use atrás/adelante
window.addEventListener("htmx:pushedIntoHistory", actualizarPestanaActiva);
window.addEventListener("popstate", actualizarPestanaActiva);

// También actualizar inmediatamente al hacer clic
document.querySelectorAll(".enlace-nav").forEach((link) => {
  link.addEventListener("click", () => {
    document.querySelectorAll(".enlace-nav").forEach((l) => {
      l.classList.remove("border-luhmann-azul", "font-semibold");
      l.classList.add("border-transparent");
    });
    link.classList.add("border-luhmann-azul", "font-semibold");
    link.classList.remove("border-transparent");
  });
});
